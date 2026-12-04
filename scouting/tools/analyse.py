import json,glob,math,sys,os
T,W=sys.argv[1],sys.argv[2]
nodes={};ways={};rels=[]
for f in glob.glob(W+'/tiles/*.json'):
    d=json.load(open(f))
    for e in d['elements']:
        if e['type']=='node': nodes[e['id']]=(e['lat'],e['lon'])
        elif e['type']=='way': ways[e['id']]=e
        elif e['type']=='relation': rels.append(e)
def xy(lat,lon,lat0): return (lon*111320*math.cos(math.radians(lat0)),lat*110540)
def segdist(p,a,b):
    ax,ay=a;bx,by=b;px,py=p;dx,dy=bx-ax,by-ay
    L=dx*dx+dy*dy; t=0 if L==0 else max(0,min(1,((px-ax)*dx+(py-ay)*dy)/L))
    return math.hypot(px-ax-t*dx,py-ay-t*dy)
def pip(pt,poly):
    x,y=pt;c=False
    for i in range(len(poly)):
        x1,y1=poly[i];x2,y2=poly[i-1]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
# Forest areas for shade: (outer rings, inner rings) with bounding boxes. A point is shaded when it lies inside an
# outer ring and inside no inner ring (inner rings are clearings, meadows and lakes inside the wood).
def isforest(t): return t.get('landuse')=='forest' or t.get('natural')=='wood'
def rings(wl):
    segs=[list(w['nodes']) for w in wl]; out=[]
    while segs:
        r=segs.pop(0); changed=True
        while r[0]!=r[-1] and changed:
            changed=False
            for i,sg in enumerate(segs):
                if sg[0]==r[-1]: r+=sg[1:]
                elif sg[-1]==r[-1]: r+=sg[::-1][1:]
                elif sg[-1]==r[0]: r=sg+r[1:]
                elif sg[0]==r[0]: r=sg[::-1]+r[1:]
                else: continue
                segs.pop(i); changed=True; break
        if r[0]==r[-1]: out.append(r)   # an unclosed ring would shade the wrong side: skip it
    return out
# Tiles cut big forest relations at their edges: the relation arrives without some member ways, its rings do not
# close and the whole wood is lost. Fetch each such relation whole from the OSM API once and cache it in
# tiles/zz-forest-rels-auto.json (later runs on the same work folder reuse it). ORMA_SHADE_OFFLINE=1 skips the fetch.
def fetch_full(rid):
    url=f'https://api.openstreetmap.org/api/0.6/relation/{rid}/full.json'
    ua='ORMA/1.0 (github lorenzib/ORMA; shade check)'
    try:
        import urllib.request
        with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':ua}),timeout=60) as r: return json.load(r)['elements']
    except Exception:
        import subprocess   # some Macs have no CA bundle for Python's urllib; curl works there
        try: return json.loads(subprocess.run(['curl','-sf','--max-time','60','-A',ua,url],capture_output=True,text=True).stdout)['elements']
        except Exception: return None
def wanted(r): return [m['ref'] for m in r['members'] if m['type']=='way' and m.get('role') in ('outer','','inner')]
cut=[r['id'] for r in rels if isforest(r.get('tags',{})) and any(w not in ways for w in wanted(r))]
fetched=[];failed=[]
if cut and os.environ.get('ORMA_SHADE_OFFLINE')!='1':
    import time
    cache=W+'/tiles/zz-forest-rels-auto.json'
    try: kept=json.load(open(cache))['elements']
    except Exception: kept=[]
    for rid in cut[:300]:
        els=fetch_full(rid); time.sleep(0.2)
        if els is None: failed.append(rid); continue
        fetched.append(rid); kept+=els
        for e in els:
            if e['type']=='node': nodes[e['id']]=(e['lat'],e['lon'])
            elif e['type']=='way': ways[e['id']]=e
            elif e['type']=='relation': rels=[x for x in rels if x['id']!=e['id']]+[e]
    if fetched: json.dump({'elements':kept},open(cache,'w'))
areas=[]
def poly_of(ids): return [nodes[n] for n in ids if n in nodes]
for w in ways.values():
    t=w.get('tags',{})
    if isforest(t) and len(w['nodes'])>3 and w['nodes'][0]==w['nodes'][-1]: areas.append(([poly_of(w['nodes'])],[]))
missing_rel=0
for r in rels:
    if isforest(r.get('tags',{})):
        if any(w not in ways for w in wanted(r)): missing_rel+=1
        outer=[ways[m['ref']] for m in r['members'] if m['type']=='way' and m.get('role') in ('outer','') and m['ref'] in ways]
        inner=[ways[m['ref']] for m in r['members'] if m['type']=='way' and m.get('role')=='inner' and m['ref'] in ways]
        o=[poly_of(rg) for rg in rings(outer)]; i=[poly_of(rg) for rg in rings(inner)]
        o=[p for p in o if len(p)>3]
        if o: areas.append((o,[p for p in i if len(p)>3]))
print('forest areas',len(areas),'cut relations fetched',len(fetched),'failed',len(failed),'still missing ways',missing_rel)
def bbox(poly): xs=[p[0] for p in poly]; ys=[p[1] for p in poly]; return (min(xs),max(xs),min(ys),max(ys))
def inbox(pt,b): return b[0]<=pt[0]<=b[1] and b[2]<=pt[1]<=b[3]
res={}
for f in sorted(glob.glob(T+'/builds/*.feature.json')):
    ft=json.load(open(f)); tid=ft['properties']['trail_id']
    line=[(c[1],c[0]) for c in ft['geometry']['coordinates']]; lat0=line[0][0]
    P=[xy(a,b,lat0) for a,b in line]
    # resample every 10 m
    pts=[P[0]]; acc=0
    for i in range(1,len(P)):
        a,b=P[i-1],P[i]; L=math.dist(a,b); s=10-acc
        while s<=L: pts.append((a[0]+(b[0]-a[0])*s/L,a[1]+(b[1]-a[1])*s/L)); s+=10
        acc=(acc+L)%10
    used=[ways[w] for w in set(ft['properties']['osm_ways']) if w in ways]
    segs=[]
    for w in used:
        q=[xy(*nodes[n],lat0) for n in w['nodes'] if n in nodes]
        hw=w.get('tags',{}).get('highway','?'); nm=w.get('tags',{}).get('name') or w.get('tags',{}).get('ref') or ''
        for i in range(1,len(q)): segs.append((q[i-1],q[i],hw,nm))
    tally={};names={}
    for p in pts:
        best=min(segs,key=lambda s:segdist(p,s[0],s[1]))
        k=best[2]; tally[k]=tally.get(k,0)+10
        if k in('primary','secondary','tertiary','unclassified','residential','service'): names[(k,best[3])]=names.get((k,best[3]),0)+10
    # main roads within 6 m (any way in tiles, not only used)
    main=[w for w in ways.values() if w.get('tags',{}).get('highway') in ('primary','secondary','tertiary','trunk','primary_link','secondary_link','tertiary_link')]
    msegs=[]
    for w in main:
        q=[xy(*nodes[n],lat0) for n in w['nodes'] if n in nodes]
        for i in range(1,len(q)): msegs.append((q[i-1],q[i],w['tags']['highway'],w['tags'].get('ref') or w['tags'].get('name','')))
    near6={}
    for p in pts:
        for s in msegs:
            if segdist(p,s[0],s[1])<=6: near6[(s[2],s[3])]=near6.get((s[2],s[3]),0)+10; break
    fa=[]
    for outs,ins in areas:
        o=[[xy(a,b,lat0) for a,b in poly] for poly in outs]; i=[[xy(a,b,lat0) for a,b in poly] for poly in ins]
        fa.append(([(q,bbox(q)) for q in o],[(q,bbox(q)) for q in i]))
    def shaded(p):
        for outs,ins in fa:
            if any(inbox(p,b) and pip(p,q) for q,b in outs) and not any(inbox(p,b) and pip(p,q) for q,b in ins): return True
        return False
    inf=sum(1 for p in pts if shaded(p))
    res[tid]=dict(km=round(len(pts)*10/1000,2),highway=tally,road_names={f'{k[0]}:{k[1]}':v for k,v in names.items()},main_within_6m={f'{k[0]}:{k[1]}':v for k,v in near6.items()},shade=round(inf/len(pts),2),start=line[0])
    print(tid,res[tid]['km'],'main6m',res[tid]['main_within_6m'],'shade',res[tid]['shade']); print('   ',tally); print('   ',res[tid]['road_names'])
json.dump(res,open(T+'/analysis/roads_shade.json','w'),indent=1,ensure_ascii=False)

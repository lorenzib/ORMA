(function(global){
  'use strict';

  // Script-written wording goes through i18n.js; the English sentence is its own key.
  function tx(text, vars){
    var i18n = typeof window !== 'undefined' && window.DoloPawsI18n;
    if (i18n && typeof i18n.phrase === 'function') return i18n.phrase(text, vars);
    return vars ? String(text).replace(/\{(\w+)\}/g, function(m, k){ return k in vars ? vars[k] : m; }) : text;
  }
  // A number as the reader writes it (6,7 km in Italian); English is unchanged.
  function num(value){ var i18n = typeof window!=='undefined' && window.DoloPawsI18n; return i18n && typeof i18n.num==='function' ? i18n.num(value) : value; }

  // Shareable Trail Tale cards. Journal data remains local: this module only
  // draws a user-selected entry and hands the resulting PNG to the device.
  var FORMATS = {
    post: { width:1080, height:1350, label:'Post 4:5' },
    story: { width:1080, height:1920, label:'Story 9:16' },
    square: { width:1080, height:1080, label:'Square 1:1' }
  };
  var SOCIAL_PLATFORMS = {
    instagram: { format:'story', filename:'orma-trail-tale-instagram-story.png' },
    facebook: { format:'post', filename:'orma-trail-tale-facebook.png' }
  };
  var INK = '#2E4034', CREAM = '#F5F2E8', SOFT = '#6B7A6E',
      TERRA = '#C4652F', SAGE = '#E7ECE3', LINE = '#E3DFD2';
  var TALE_LABELS = {
    paws: { happy:'Happy paws', tender:'A little tender', check:'Check them tonight' },
    energy: { zoomies:'Still had zoomies', justRight:'Just right', nap:'Ready for a nap' },
    moment: { water:'The water stop', view:'The big view', sniffs:'Forest sniffing', rifugio:'Rifugio rest', mud:'Mud mission' }
  };

  // The shown wording of a Trail Tale choice: the journal's own keys, with the
  // English above as the fallback. TALE_LABELS itself stays English data.
  var TALE_KEYS = {
    paws: { happy:'pawsHappy', tender:'pawsTender', check:'pawsCheck' },
    energy: { zoomies:'energyZoomies', justRight:'energyRight', nap:'energyNap' },
    moment: { water:'momentWater', view:'momentView', sniffs:'momentSniffs', rifugio:'momentRifugio', mud:'momentMud' }
  };
  function taleLabel(group, value){
    var fallback = TALE_LABELS[group] && TALE_LABELS[group][value];
    if(!fallback) return '';
    var key = TALE_KEYS[group] && TALE_KEYS[group][value];
    var translate = typeof window !== 'undefined' && window.t;
    if(key && typeof translate === 'function'){
      var shown = translate('journal.tale.' + key);
      if(shown && shown !== 'journal.tale.' + key) return shown;
    }
    return fallback;
  }

  function validRoute(route){
    return (route || []).filter(function(p){
      return Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]);
    });
  }

  // A walk is one or more tracked stretches. Where the phone stopped reporting
  // there is a break between them, and the drawing has to leave it empty: a
  // line joining two stretches claims ground the walk never covered. Every
  // stretch is fitted in the same frame so the gaps stay where they happened.
  function validSegments(segments){
    if(!Array.isArray(segments)) return [];
    if(segments.length && Array.isArray(segments[0]) && !Array.isArray(segments[0][0])){
      return [validRoute(segments)];   // a flat route from an older entry
    }
    return segments.map(validRoute).filter(function(part){ return part.length > 0; });
  }

  function projectSegments(segments, w, h, pad){
    var parts = validSegments(segments);
    var pts = parts.reduce(function(all, part){ return all.concat(part); }, []);
    if(pts.length < 2) return [];
    var latMid = pts.reduce(function(s, p){ return s + p[0]; }, 0) / pts.length;
    var kx = Math.cos(latMid * Math.PI / 180);
    var xs = pts.map(function(p){ return p[1] * kx; });
    var ys = pts.map(function(p){ return p[0]; });
    var minX = Math.min.apply(null, xs), maxX = Math.max.apply(null, xs);
    var minY = Math.min.apply(null, ys), maxY = Math.max.apply(null, ys);
    var spanX = Math.max(maxX - minX, 1e-9), spanY = Math.max(maxY - minY, 1e-9);
    var scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanY);
    var offX = (w - spanX * scale) / 2, offY = (h - spanY * scale) / 2;
    return parts.map(function(part){
      return part.map(function(p){
        return [offX + (p[1] * kx - minX) * scale, h - (offY + (p[0] - minY) * scale)];
      });
    });
  }

  function projectRoute(route, w, h, pad){
    var drawn = projectSegments([validRoute(route)], w, h, pad);
    return drawn.length ? drawn[0] : [];
  }

  function metresBetween(a, b){
    var rad = Math.PI / 180, earth = 6371000;
    var lat1 = a[0] * rad, lat2 = b[0] * rad;
    var dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return earth * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }

  function pathLength(pts){
    var total = 0;
    for(var i = 1; i < pts.length; i++) total += metresBetween(pts[i - 1], pts[i]);
    return total;
  }

  // The point `target` metres along the path, with the index of the segment
  // it falls in.
  function pointAlong(pts, target){
    var covered = 0;
    for(var index = 1; index < pts.length; index++){
      var span = metresBetween(pts[index - 1], pts[index]);
      if(covered + span >= target){
        var ratio = span ? (target - covered) / span : 0;
        return { index:index - 1, point:[
          pts[index - 1][0] + (pts[index][0] - pts[index - 1][0]) * ratio,
          pts[index - 1][1] + (pts[index][1] - pts[index - 1][1]) * ratio
        ] };
      }
      covered += span;
    }
    return { index:pts.length - 2, point:pts[pts.length - 1].slice() };
  }

  function trimFront(pts, mask){
    if(pts.length < 2 || pathLength(pts) <= mask) return [];
    var cut = pointAlong(pts, mask);
    return [cut.point].concat(pts.slice(cut.index + 1).map(function(p){ return p.slice(); }));
  }

  function trimBack(pts, mask){
    if(pts.length < 2) return [];
    var total = pathLength(pts);
    if(total <= mask) return [];
    var cut = pointAlong(pts, total - mask);
    return pts.slice(0, cut.index + 1).map(function(p){ return p.slice(); }).concat([cut.point]);
  }

  // Conceals roughly `distanceM` from both ends without mutating the route.
  function maskRouteEnds(route, distanceM){
    var pts = validRoute(route).map(function(p){ return [p[0], p[1]]; });
    var mask = Number.isFinite(distanceM) ? Math.max(distanceM, 0) : 200;
    if(pts.length < 2 || mask === 0) return pts;
    if(pathLength(pts) <= mask * 2) return [];
    return trimBack(trimFront(pts, mask), mask);
  }

  // Conceals the start and the end of the whole walk: the first stretch loses
  // its beginning, the last loses its end, and the stretches between are left
  // as they are.
  function maskTrackEnds(segments, distanceM){
    var parts = validSegments(segments);
    var mask = Number.isFinite(distanceM) ? Math.max(distanceM, 0) : 200;
    if(!parts.length) return [];
    if(parts.length === 1) return [maskRouteEnds(parts[0], mask)].filter(function(part){ return part.length > 1; });
    var masked = parts.map(function(part, index){
      if(index === 0) return trimFront(part, mask);
      if(index === parts.length - 1) return trimBack(part, mask);
      return part;
    });
    return masked.filter(function(part){ return part.length > 1; });
  }

  function routeForShare(entry, options){
    options = options || {};
    if(options.hideRoute) return [];
    var segments = validSegments(entry.segments && entry.segments.length ? entry.segments : [entry.route]);
    return options.hideEnds === false ? segments : maskTrackEnds(segments, 200);
  }

  function formatSize(format){
    var item = FORMATS[format] || FORMATS.post;
    return { width:item.width, height:item.height };
  }

  function fmtDuration(minutes){
    var m = Number(minutes) || 0;
    if(m < 60) return m + ' min';
    return Math.floor(m / 60) + 'h ' + String(m % 60).padStart(2, '0');
  }

  function taleSentence(entry, dogName){
    var energy = taleLabel('energy', (entry.tale || {}).energy);
    if(!energy) return '';
    return dogName
      ? tx('{name}’s verdict: {verdict}.', { name: dogName, verdict: energy.toLowerCase() })
      : tx('Trail verdict: {verdict}.', { verdict: energy.toLowerCase() });
  }

  function shareText(entry, dogName, tags, profileUrl){
    var bits = [];
    var distance = entry.dist || '?', duration = fmtDuration(entry.dur);
    bits.push(dogName
      ? tx('{name}’s Trail Tale, {km} km in {duration}', { name: dogName, km: distance, duration: duration })
      : tx('Our Trail Tale, {km} km in {duration}', { km: distance, duration: duration }));
    if(entry.trail && entry.trail !== 'Recorded walk') bits.push(entry.trail);
    var verdict = taleSentence(entry, dogName);
    var tagLine = (tags || []).filter(Boolean).map(function(tag){ return '@' + String(tag).replace(/^@/, '').replace(/\s+/g, ''); }).join(' ');
    return bits.join(' · ') + '. ' + (verdict ? verdict + ' ' : '') + (tagLine ? tagLine + ' ' : '') + tx('Made with ORMA · app-orma.com') + (profileUrl ? ' · ' + tx('Follow our trails: {url}', { url: profileUrl }) : '');
  }

  function roundRect(ctx, x, y, w, h, r){
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function strokePath(ctx, pts){
    ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke();
  }

  function dot(ctx, p, color){
    ctx.beginPath(); ctx.arc(p[0], p[1], 14, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
  }

  function drawRouteOn(ctx, route, x, y, w, h, styleOverPhoto){
    var parts = projectSegments(route, w, h, Math.min(64, w * .08))
      .filter(function(part){ return part.length > 1; });
    if(!parts.length) return false;
    var first = parts[0][0];
    var lastPart = parts[parts.length - 1];
    var last = lastPart[lastPart.length - 1];
    ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if(styleOverPhoto){
      ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.lineWidth = 15;
      parts.forEach(function(part){ strokePath(ctx, part); });
    }
    ctx.strokeStyle = TERRA; ctx.lineWidth = 8;
    parts.forEach(function(part){ strokePath(ctx, part); });
    dot(ctx, first, '#66997A'); dot(ctx, last, TERRA); ctx.restore();
    return true;
  }

  function drawCoverPhoto(ctx, img, x, y, w, h){
    var scale = Math.max(w / img.width, h / img.height);
    ctx.drawImage(img, x + (w - img.width * scale) / 2, y + (h - img.height * scale) / 2, img.width * scale, img.height * scale);
  }

  function wrapLines(ctx, text, maxWidth, maxLines){
    var words = String(text || '').split(/\s+/), lines = [], line = '';
    words.forEach(function(word){
      var probe = line ? line + ' ' + word : word;
      if(ctx.measureText(probe).width > maxWidth && line){ lines.push(line); line = word; } else line = probe;
    });
    if(line) lines.push(line);
    return lines.slice(0, maxLines || lines.length);
  }

  function drawVisual(ctx, options, x, y, w, h){
    var photo = options.photoImage, visual = options.visual || (photo ? 'split' : 'map');
    if(!photo && visual !== 'map') visual = 'map';
    roundRect(ctx, x, y, w, h, 30); ctx.save(); ctx.clip();
    if(visual === 'photo'){
      drawCoverPhoto(ctx, photo, x, y, w, h);
    } else if(visual === 'split'){
      var split = Math.round(h * .56);
      drawCoverPhoto(ctx, photo, x, y, w, split);
      ctx.fillStyle = SAGE; ctx.fillRect(x, y + split, w, h - split);
      drawRouteOn(ctx, options.route, x, y + split, w, h - split, false);
    } else {
      ctx.fillStyle = SAGE; ctx.fillRect(x, y, w, h);
      drawRouteOn(ctx, options.route, x, y, w, h, false);
    }
    ctx.restore();
    if(visual === 'map' && !validSegments(options.route).some(function(part){ return part.length > 1; })){
      ctx.fillStyle = SOFT; ctx.font = '600 42px Inter, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(tx('A good walk leaves a mark'), x + w / 2, y + h / 2); ctx.textAlign = 'left';
    }
  }

  // The ORMA paws, drawn in white where a dog has no photo.
  function drawPaws(ctx, cx, cy, scale){
    var icons = typeof window !== 'undefined' && window.ORMAIcons;
    var found = icons && /<path d="([^"]+)" stroke=/.exec(icons.print('paws'));
    if(!found || typeof Path2D !== 'function') return;
    ctx.save();
    ctx.translate(cx - 12 * scale, cy - 12 * scale); ctx.scale(scale, scale);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke(new Path2D(found[1]));
    ctx.restore();
  }

  function drawDogVoice(ctx, dogImage, dogName, voice, x, y, maxWidth){
    var size = 118, bubbleX = x + size + 24, bubbleW = Math.min(maxWidth - size - 24, 590), bubbleH = 92;
    ctx.save();
    ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2); ctx.clip();
    if(dogImage) drawCoverPhoto(ctx, dogImage, x, y, size, size);
    else { ctx.fillStyle = INK; ctx.fillRect(x, y, size, size); drawPaws(ctx, x + size / 2, y + size / 2, 3); }
    ctx.restore();
    ctx.lineWidth = 7; ctx.strokeStyle = CREAM; ctx.beginPath(); ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2); ctx.stroke();
    roundRect(ctx, bubbleX, y + 5, bubbleW, bubbleH, 28); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(bubbleX + 6, y + 63); ctx.lineTo(bubbleX - 18, y + 78); ctx.lineTo(bubbleX + 12, y + 80); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.font = '800 30px "Bricolage Grotesque", sans-serif';
    var message = String(voice || tx('Woof, what a walk!')).trim().slice(0, 56);
    ctx.fillText(message, bubbleX + 25, y + 62);
    if(dogName){ ctx.fillStyle = SOFT; ctx.font = '700 18px Inter, sans-serif'; ctx.fillText(dogName, bubbleX + 25, y + bubbleH + 29); }
  }

  function renderWalkCard(entry, options){
    options = options || {};
    var size = formatSize(options.format), W = size.width, H = size.height;
    var canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d'), route = options.route || routeForShare(entry, options);
    var compact = H <= 1080, story = H >= 1800;

    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = INK; ctx.font = '700 44px "Bricolage Grotesque", sans-serif'; ctx.fillText('ORMA', 70, 100);
    ctx.font = '700 24px Inter, sans-serif'; ctx.fillStyle = TERRA; ctx.fillText(tx('TRAIL TALE'), 70, 140);
    ctx.font = '600 28px Inter, sans-serif'; ctx.fillStyle = SOFT; ctx.textAlign = 'right';
    ctx.fillText(new Date(entry.date).toLocaleDateString((typeof ormaDateLocale === 'function' ? ormaDateLocale() : 'en-GB'), { day:'numeric', month:'long', year:'numeric' }), W - 70, 104); ctx.textAlign = 'left';

    var titleY = compact ? 215 : 225;
    ctx.fillStyle = INK; ctx.font = '700 ' + (compact ? 56 : 66) + 'px "Bricolage Grotesque", sans-serif';
    var lines = wrapLines(ctx, entry.trail || 'A walk', W - 140, 2);
    lines.forEach(function(line, i){ ctx.fillText(line, 70, titleY + i * (compact ? 64 : 78)); });
    var visualY = titleY + lines.length * (compact ? 64 : 78) + 24;
    var footerSpace = compact ? 250 : (story ? 440 : 340);
    var visualH = Math.max(compact ? 450 : 560, H - visualY - footerSpace);
    drawVisual(ctx, { photoImage:options.photoImage, visual:options.visual, route:route }, 70, visualY, W - 140, visualH);

    if(options.dogName){
      drawDogVoice(ctx, options.dogPhotoImage, options.dogName, options.dogVoice, 96, visualY + visualH - 148, W - 192);
    }
    if(options.tags && options.tags.length){
      ctx.fillStyle = '#fff'; ctx.font = '800 20px Inter, sans-serif';
      ctx.shadowColor = 'rgba(20,35,25,.7)'; ctx.shadowBlur = 8;
      ctx.fillText(tx('WITH {names}', { names: options.tags.slice(0, 5).join(' · ') }), 96, visualY + visualH - 18);
      ctx.shadowBlur = 0;
    }

    var statsY = visualY + visualH + (compact ? 58 : 74);
    function stat(x, value, label){
      ctx.fillStyle = INK; ctx.font = '800 ' + (compact ? 43 : 52) + 'px Inter, sans-serif'; ctx.fillText(value, x, statsY);
      ctx.fillStyle = SOFT; ctx.font = '700 21px Inter, sans-serif'; ctx.fillText(label.toUpperCase(), x, statsY + 34);
    }
    stat(70, num(entry.dist || '0') + ' km', tx('Distance')); stat(390, fmtDuration(entry.dur), tx('Time'));
    if(options.dogName) stat(720, options.dogName, tx('Walked with'));

    var tale = entry.tale || {}, chips = [];
    if(TALE_LABELS.paws[tale.paws]) chips.push(taleLabel('paws', tale.paws));
    if(TALE_LABELS.moment[tale.moment]) chips.push(tx('Best bit: {moment}', { moment: taleLabel('moment', tale.moment).toLowerCase() }));
    var verdict = taleSentence(entry, options.dogName);
    if(verdict && !compact){
      ctx.fillStyle = INK; ctx.font = '700 31px "Bricolage Grotesque", sans-serif'; ctx.fillText(verdict, 70, statsY + 104);
    }
    if(chips.length && !compact){
      ctx.fillStyle = SOFT; ctx.font = '600 24px Inter, sans-serif'; ctx.fillText(chips.join('  ·  '), 70, statsY + 145);
    }

    ctx.strokeStyle = LINE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(70, H - 96); ctx.lineTo(W - 70, H - 96); ctx.stroke();
    ctx.fillStyle = SOFT; ctx.font = '600 26px Inter, sans-serif'; ctx.fillText(tx('Made for dogs who take the scenic route · app-orma.com'), 70, H - 42);
    return canvas;
  }

  function loadPhoto(dataUri){
    return new Promise(function(resolve){
      if(!dataUri){ resolve(null); return; }
      var img = new Image(); img.onload = function(){ resolve(img); }; img.onerror = function(){ resolve(null); }; img.src = dataUri;
    });
  }

  function createWalkCard(entry, options){
    options = options || {};
    return Promise.all([loadPhoto(entry.photo), loadPhoto(options.dogPhoto)]).then(function(images){
      return renderWalkCard(entry, Object.assign({}, options, { photoImage:images[0], dogPhotoImage:images[1] }));
    });
  }

  function platformOptions(options, platform){
    var social = SOCIAL_PLATFORMS[platform];
    return Object.assign({}, options || {}, social ? { format:social.format } : {});
  }

  function download(canvas, filename){
    var a = document.createElement('a'); a.download = filename || 'orma-trail-tale.png'; a.href = canvas.toDataURL('image/png'); a.click(); return 'downloaded';
  }

  function downloadWalkCard(entry, options){ return createWalkCard(entry, options).then(function(canvas){ return download(canvas); }); }

  function shareWalkCard(entry, options, shareConfig){
    options = options || {};
    shareConfig = shareConfig || {};
    return createWalkCard(entry, options).then(function(canvas){
      return new Promise(function(resolve){
        canvas.toBlob(function(blob){
          var filename = shareConfig.filename || 'orma-trail-tale.png';
          var file = blob && typeof File !== 'undefined' ? new File([blob], filename, { type:'image/png' }) : null;
          var text = shareText(entry, options.dogName, options.tags, options.profileUrl);
          if(file && typeof navigator !== 'undefined' && navigator.share && navigator.canShare && navigator.canShare({ files:[file] })){
            navigator.share({ files:[file], title:tx('ORMA Trail Tale'), text:text }).then(function(){ resolve('shared'); }).catch(function(error){
              if(error && error.name === 'AbortError') resolve('cancelled');
              else resolve(download(canvas, filename));
            });
          } else resolve(download(canvas, filename));
        }, 'image/png');
      });
    });
  }

  function shareWalkCardToPlatform(entry, options, platform){
    var social = SOCIAL_PLATFORMS[platform] || {};
    return shareWalkCard(entry, platformOptions(options, platform), { filename:social.filename });
  }

  var api = {
    FORMATS:FORMATS, SOCIAL_PLATFORMS:SOCIAL_PLATFORMS, TALE_LABELS:TALE_LABELS, projectRoute:projectRoute,
    projectSegments:projectSegments, validSegments:validSegments,
    maskRouteEnds:maskRouteEnds, maskTrackEnds:maskTrackEnds,
    routeForShare:routeForShare, formatSize:formatSize,
    platformOptions:platformOptions,
    shareText:shareText, taleSentence:taleSentence, fmtDuration:fmtDuration,
    renderWalkCard:renderWalkCard, createWalkCard:createWalkCard,
    downloadWalkCard:downloadWalkCard, shareWalkCard:shareWalkCard,
    shareWalkCardToPlatform:shareWalkCardToPlatform
  };
  global.DoloPawsWalkCard = api;
  if(typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

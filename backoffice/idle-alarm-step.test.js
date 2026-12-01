'use strict';

const {execFileSync}=require('child_process');
const fs=require('fs');
const os=require('os');
const path=require('path');

// From 25 to 28 November every worker run was idle: paid research is off, so
// there was nothing to pick up. The health counter rightly left itself at 7 on
// those runs, and the alarm step read the 7 and posted "Still empty: 7 runs in
// a row" to #1191 every three hours, quoting failures from before then.
//
// These run the step's own script against a stand-in `gh` that records what it
// was asked to do.

const WORKFLOW=path.join(__dirname,'..','.github','workflows','orma-backoffice-worker.yml');

function alarmScript(){
  const lines=fs.readFileSync(WORKFLOW,'utf8').split('\n');
  const start=lines.findIndex(line=>line.includes('- name: Say so when the worker is getting nothing done'));
  expect(start).toBeGreaterThan(-1);
  const run=lines.findIndex((line,index)=>index>start&&/^\s+run: \|\s*$/.test(line));
  const indent=lines[run].match(/^\s*/)[0].length+2;
  const body=[];
  for(const line of lines.slice(run+1)){
    if(line.trim()&&line.match(/^\s*/)[0].length<indent) break;
    body.push(line.slice(indent));
  }
  return body.join('\n');
}

function runAlarm(env){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'orma-idle-alarm-'));
  const calls=path.join(dir,'calls.txt');
  // Open issue #1191 exists; every other call just succeeds.
  fs.writeFileSync(path.join(dir,'gh'),
    `#!/bin/bash\nprintf '%s\\n' "$*" >> "${calls}"\nif [ "$1 $2" = "issue list" ]; then echo 1191; fi\n`,{mode:0o755});
  const script=path.join(dir,'step.sh');
  fs.writeFileSync(script,alarmScript());
  execFileSync('bash',[script],{env:{
    PATH:`${dir}:${process.env.PATH}`,GITHUB_SERVER_URL:'https://github.com',GITHUB_REPOSITORY:'lorenzib/ORMA',
    GITHUB_RUN_ID:'1',LABEL:'orma-worker-idle',LAST_PRODUCTIVE:'2026-10-26T21:38:16.642Z',
    SINCE:'2026-10-29T12:34:54.954Z',PARKED:'false',
    MESSAGE:'Every job this run attempted failed — 8 jobs, none completed.',...env}});
  return fs.existsSync(calls)?fs.readFileSync(calls,'utf8'):'';
}

describe('the getting-nothing-done alarm',()=>{
  test('an idle run closes the issue instead of re-posting the old count',()=>{
    const calls=runAlarm({UNPRODUCTIVE:'7',WORK_OUTCOME:'idle'});
    expect(calls).not.toContain('Still empty');
    expect(calls).toContain('Nothing to get stuck on');
    expect(calls).toMatch(/issue close 1191/);
  });

  test('a run that claims jobs and finishes none still says so',()=>{
    const calls=runAlarm({UNPRODUCTIVE:'8',WORK_OUTCOME:'unproductive'});
    expect(calls).toContain('Still empty: 8 runs in a row');
    expect(calls).not.toMatch(/issue close/);
  });

  test('a productive run closes it as working again',()=>{
    const calls=runAlarm({UNPRODUCTIVE:'0',WORK_OUTCOME:'productive'});
    expect(calls).toContain('Working again');
    expect(calls).toMatch(/issue close 1191/);
  });
});

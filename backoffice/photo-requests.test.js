/** @jest-environment jsdom */
'use strict';

const fs = require('fs');
const path = require('path');
const { buildTrailBoard, compactTrailBoard } = require('./workflows/build-trail-board');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const line = [[46.512345, 11.612345], [46.52, 11.62]];
const board = () => compactTrailBoard(buildTrailBoard({ slugs: { map: 'map-walk' }, decisions: {}, trails: [
  { id: 'map', name: '<b>Map walk</b>', area: 'Valley', region: 'french-alps', path: line, imageSourceType: 'orma-route-map' },
  { id: 'photo', name: 'Photo walk', region: 'french-alps', path: line, imageSourceType: 'wikimedia-commons' },
  { id: 'gone', name: 'Withdrawn', path: line, imageSourceType: 'orma-route-map', withdrawal: { reason: 'dogs-not-accepted' } },
] }));

async function open(remote){
  document.documentElement.innerHTML = read('backoffice-hosted-photo-requests.html').replace(/<script[\s\S]*?<\/script>/g, '');
  window.ORMABackoffice = remote;
  // eslint-disable-next-line no-eval
  window.eval(read('backoffice-photo-requests.js'));
  await settle();
}
const settle = () => new Promise(resolve => setTimeout(resolve, 20));
const remote = (saved = { ok: true, requests: [] }) => ({
  getArtifact: async () => ({ ok: true, data: board() }), getPhotoRequests: async () => saved,
  savePhotoRequest: jest.fn(async () => ({ ok: true })),
});

test('the board marks only live walks whose picture is the route map', () => {
  expect(board().summary.noPhoto).toBe(1);
  expect(board().trails.filter(row => row.noPhoto).map(row => [row.id, row.start])).toEqual([['map', [46.5123, 11.6123]]]);
});

test('lists the walk, and saves a photo only with its link, credit and terms', async () => {
  const api = remote();
  await open(api);
  expect(document.querySelectorAll('#prRows .tb-row')).toHaveLength(1);
  expect(document.querySelector('#prRows .tb-name b')).toBeNull();
  document.querySelector('#prRows .tb-row').click();
  const form = document.querySelector('.pr-form');
  form.elements.status.value = 'photo-ready';
  const submit = () => form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  submit(); await settle();
  expect(api.savePhotoRequest).not.toHaveBeenCalled();
  form.elements.photoUrl.value = 'https://example.org/a.jpg';
  form.elements.credit.value = 'A. Walker';
  form.elements.licence.value = 'cc-by';
  submit(); await settle();
  expect(api.savePhotoRequest).toHaveBeenCalledWith(expect.objectContaining({ trailId: 'map', status: 'photo-ready', licence: 'cc-by' }));
  expect(document.querySelector('#prRows').textContent).toContain('Photo ready');
  expect(document.querySelector('#prCopy').disabled).toBe(false);
});

test('shows no list when the saved requests could not be read', async () => {
  await open(remote({ ok: false, requests: [] }));
  expect(document.querySelectorAll('#prRows .tb-row')).toHaveLength(0);
  expect(document.querySelector('#prNotice').textContent).toContain('could not be read');
});

test('the page, the client and the rule name the same statuses and terms', () => {
  const rules = read('firestore.rules');
  const start = rules.indexOf('match /backofficePhotoRequests/');
  const block = rules.slice(start, rules.indexOf('match /backofficeDossierReviews/'));
  for(const key of ['open', 'claimed', 'photo-ready', 'cant-get', 'own-photo', 'permission', 'cc0', 'cc-by', 'cc-by-sa']){
    expect(block).toContain(`'${key}'`);
    expect(read('backoffice-firebase.js')).toContain(`'${key}'`);
    expect(read('backoffice-photo-requests.js')).toContain(`'${key}'`);
  }
  expect(block).toContain('allow delete: if false;');
  expect(block).not.toMatch(/allow [^;]*if true/);
});

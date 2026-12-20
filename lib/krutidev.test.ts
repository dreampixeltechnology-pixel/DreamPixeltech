import test from 'node:test';
import assert from 'node:assert/strict';
import { krutiDevToUnicode, unicodeToKrutiDev } from './krutidev';

test('unicodeToKrutiDev converts common Hindi words accurately', () => {
  assert.equal(unicodeToKrutiDev('नमस्ते'), 'ueLrs');
  assert.equal(unicodeToKrutiDev('भारत'), 'Hkkjr');
  assert.equal(unicodeToKrutiDev('काम'), 'dke');
  assert.equal(unicodeToKrutiDev('हमारा'), 'gekjk');
});

test('unicodeToKrutiDev handles short-i matra and candra-o loanwords', () => {
  // कि -> fd, मिल -> fey, टेक्नोलॉजी -> VsDuksykWth
  assert.equal(unicodeToKrutiDev('कि'), 'fd');
  assert.equal(unicodeToKrutiDev('मिल'), 'fey');
  assert.equal(unicodeToKrutiDev('टेक्नोलॉजी'), 'VsDuksykWth');
});

test('unicodeToKrutiDev and krutiDevToUnicode preserve empty input', () => {
  assert.equal(unicodeToKrutiDev(''), '');
  assert.equal(krutiDevToUnicode(''), '');
});

test('krutiDevToUnicode converts KrutiDev words back to Mangal Unicode', () => {
  assert.equal(krutiDevToUnicode('Hkkjr'), 'भारत');
  assert.equal(krutiDevToUnicode('ueLrs'), 'नमस्ते');
  assert.equal(krutiDevToUnicode('dke'), 'काम');
  assert.equal(krutiDevToUnicode('fey'), 'मिल');
});

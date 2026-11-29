'use strict';
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const htmlPath = path.join(__dirname, 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/i);
assert.ok(scriptMatch, 'index.html has one inline script');
const source = scriptMatch[1];

const tagged = 'https://ainventor.gumroad.com/l/bloodwork-tracker?utm_source=github&utm_medium=app&utm_campaign=lab-units';
const links = html.match(/https?:\/\/[^\s"'<>]+/g) || [];
assert.deepStrictEqual(links, [tagged], 'only the tagged bloodwork-tracker URL is linked');

class El {
  constructor(tag = 'div') {
    this.tagName = tag;
    this.value = '';
    this.textContent = '';
    this.listeners = {};
    this.children = [];
  }
  addEventListener(type, fn) { this.listeners[type] = fn; }
  appendChild(child) { this.children.push(child); return child; }
  dispatch(type, event = {}) { if (this.listeners[type]) return this.listeners[type](event); }
  select() {}
}

const ids = ['mk', 'nt', 'uu', 'su', 'us', 'si', 'fac', 'cp', 'all'];
const els = {};
for (const id of ids) els[id] = new El();
const mk = els.mk, us = els.us, si = els.si, nt = els.nt;

const document = {
  querySelector(sel) {
    assert.strictEqual(sel[0], '#', 'DOM stub supports id selectors only');
    return els[sel.slice(1)] || null;
  },
  createElement(tag) { return new El(tag); },
  execCommand() { return true; }
};
const clipboard = { text: '', async writeText(t) { this.text = t; } };
const sandbox = { document, navigator: { clipboard }, setTimeout() {}, console };
vm.createContext(sandbox);
vm.runInContext(source, sandbox, { filename: 'index.html' });

function setMarker(i) {
  mk.value = String(i);
  mk.dispatch('change', { target: mk });
}
function inputUS(v) {
  us.value = String(v);
  us.dispatch('input', {});
}
function inputSI(v) {
  si.value = String(v);
  si.dispatch('input', {});
}

async function main() {
  const usVectors = [
    [0, 500, '17.4'], [1, 15, '52'], [2, 30, '110'], [3, 30, '74.9'],
    [4, 100, '5.55'], [5, 200, '5.17'], [6, 100, '2.59'], [7, 50, '1.29'],
    [8, 150, '1.69'], [9, 1, '88.4'], [10, 15, '150'], [11, 10, '212']
  ];
  for (const [i, v, want] of usVectors) {
    setMarker(i);
    inputUS(v);
    assert.strictEqual(si.value, want, `US ${v} at marker ${i}`);
  }

  const siVectors = [
    [4, 5.55, '100'], [9, 88.4, '1'], [10, 150, '15'],
    [1, 52, '15'], [2, 110, '30']
  ];
  for (const [i, v, want] of siVectors) {
    setMarker(i);
    inputSI(v);
    assert.strictEqual(us.value, want, `SI ${v} at marker ${i}`);
  }

  setMarker(0);
  us.value = '';
  us.dispatch('input', {});
  assert.strictEqual(si.value, '');
  assert.ok(els.all.value.includes('No value entered; each row shows its factor only.'));
  assert.ok(els.all.value.includes('Total testosterone: 1 ng/dL = 0.0347 nmol/L [x0.0347]'));

  setMarker(9);
  us.value = 'abc';
  us.dispatch('input', {});
  assert.strictEqual(si.value, '');
  assert.ok(els.all.value.includes('Creatinine: 1 mg/dL = 88.4 umol/L [x88.4]'));

  setMarker(11);
  assert.strictEqual(nt.textContent, 'Note: assay-dependent, approximate.');
  inputUS(10);
  assert.ok(els.all.value.includes('Prolactin: 10 ng/mL = 212 mIU/L [x21.2] (assay-dependent, approximate)'));
  assert.ok(els.all.value.includes('Unit converter only, not medical advice.'));

  setMarker(4);
  inputUS(100);
  const click = els.cp.dispatch('click', {});
  assert.ok(click && typeof click.then === 'function', 'copy handler is async');
  await click;
  assert.strictEqual(clipboard.text, els.all.value);
  assert.strictEqual(els.cp.textContent, 'Copied');
  console.log('lab-units test_units.js: all assertions passed');
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

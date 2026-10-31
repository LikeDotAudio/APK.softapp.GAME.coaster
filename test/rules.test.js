// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
// Run: node --test   (from this folder; Node 18+, no dependencies)
//
// The game stays one file: the inline script is taken out of index.html and run
// in a vm against a stub DOM and an in-memory localStorage.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const SCRIPT = html.match(/<script>([\s\S]*?)<\/script>/)[1];
function stub() {
    return new Proxy(function () {}, {
        get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : stub()),
        set: () => true, apply: () => stub(), construct: () => stub(),
    });
}
function page(stored) {
    const mem = new Map();
    if (stored !== undefined) mem.set('apk.games.coaster.save', typeof stored === 'string' ? stored : JSON.stringify(stored));
    const localStorage = {
        getItem: k => (mem.has(k) ? mem.get(k) : null),
        setItem: (k, v) => mem.set(k, String(v)),
    };
    const ctx = vm.createContext({ document: stub(), window: stub(), localStorage, alert() {}, Math, JSON, Number, String, Object });
    vm.runInContext(SCRIPT, ctx);
    ctx.stored = () => JSON.parse(mem.get('apk.games.coaster.save'));
    ctx.run = (src) => vm.runInContext(src, ctx);
    return ctx;
}
const P = page();
const SAVE_VERSION = P.run('SAVE_VERSION');
const shopItems = P.run('shopItems');

test('migrateSave: v0 one-slot save becomes v2, keyed by lower-cased name', () => {
    const out = P.migrateSave({ player: 'Ada', balance: 900, equipped: { hat: '🎩' } });
    assert.equal(out.v, SAVE_VERSION);
    assert.deepEqual(Object.keys(out.players), ['ada']);
    assert.equal(out.players.ada.balance, 900);
});

test('migrateSave: unnumbered multi-player (v1) gets its number', () => {
    const out = P.migrateSave({ players: { bob: { player: 'Bob', balance: 5 } } });
    assert.equal(out.v, 2);
    assert.equal(out.players.bob.balance, 5);
});

test('migrateSave: v2 passes through; junk becomes an empty v2', () => {
    const v2 = { v: 2, players: { c: { player: 'C', balance: 1 } } };
    assert.deepEqual(P.migrateSave(v2), v2);
    for (const junk of [null, 7, 'x', {}, { v: 2 }])
        // JSON round trip: objects made inside the vm have that realm's prototypes.
        assert.deepEqual(JSON.parse(JSON.stringify(P.migrateSave(junk))), { v: 2, players: {} }, JSON.stringify(junk));
});

test('migrateSave: a NEWER format is not guessed at (null)', () => {
    assert.equal(P.migrateSave({ v: SAVE_VERSION + 1, players: {} }), null);
});

test('save() writes the version number, and keeps other players', () => {
    const g = page({ player: 'Old', balance: 123, equipped: {} });
    g.run(`player = 'New'; balance = 50; save();`);
    const s = g.stored();
    assert.equal(s.v, 2);
    assert.equal(s.players.old.balance, 123);
    assert.equal(s.players.new.balance, 50);
});

test('save() never overwrites a save from a newer version', () => {
    const future = { v: 99, players: { x: 1 }, shape: 'unknown' };
    const g = page(future);
    g.run(`player = 'Me'; balance = 1; save();`);
    assert.deepEqual(g.stored(), future);
});

test('load(): balance must be a finite number', () => {
    const g = page({ v: 2, players: { a: { balance: 10 }, b: { balance: 'lots' }, c: { balance: Infinity } } });
    assert.equal(g.load('A').balance, 10);
    assert.equal(g.load('b'), null);
    assert.equal(g.load('nobody'), null);
});

test('outfitValue: shop prices only; unknown items are free', () => {
    assert.equal(P.outfitValue({ hat: '👑', shoes: '🛼', face: '🤩' }, shopItems), 1500);
    assert.equal(P.outfitValue({ hat: '', face: '👤' }, shopItems), 0);
});

test('trackComplexity: floor of 1, then $400 a step', () => {
    assert.equal(P.trackComplexity(0), 1);
    assert.equal(P.trackComplexity(400), 1);
    assert.equal(P.trackComplexity(1200), 3);
});

test('ridePayout: face value times catches', () => {
    assert.equal(P.ridePayout(500, 0), 0);
    assert.equal(P.ridePayout(1000, 7), 7000);
});

test('rules use role tokens only (two tiers in :root), tier 1 from the shared palette where it has the colour', () => {
    assert.match(html, /<link rel="stylesheet" href="\/FrontEnd\/shared\/apk-palette\.css">/);
    assert.match(html, /--orange: var\(--pal-orange, #FF8C00\)/);
    assert.match(html, /--button-bg: var\(--accent, /);
    const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
    assert.match(css, /tier 1/);
    assert.match(css, /tier 2/);
    const rules = css.replace(/:root\s*\{[^}]*\}/g, '');
    assert.doesNotMatch(rules, /#[0-9a-f]{3,6}\b|rgba?\(/i, 'a literal colour outside :root');
});

test('the track is laid out from the game area, not the window', () => {
    const build = SCRIPT.slice(SCRIPT.indexOf('function buildTrack()'), SCRIPT.indexOf('function buildCart()'));
    assert.match(build, /gameAreaSize\(\)/);
    assert.doesNotMatch(build, /window\.inner/);
});

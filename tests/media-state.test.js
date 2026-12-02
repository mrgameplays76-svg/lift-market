import test from 'node:test';
import assert from 'node:assert/strict';
import {resolvedMediaURL} from '../src/mediaState.js';
test('producto sin fotografía no provoca excepción',()=>{assert.equal(resolvedMediaURL(null,undefined),null);assert.equal(resolvedMediaURL(null,''),null);});
test('fotografía pendiente no provoca excepción',()=>assert.equal(resolvedMediaURL(null,'private-media:a.jpg'),null));
test('foto cargada y cambio de foto',()=>{const r={value:'private-media:a.jpg',url:'blob:example'};assert.equal(resolvedMediaURL(r,r.value),'blob:example');assert.equal(resolvedMediaURL(r,'private-media:b.jpg'),null);assert.equal(resolvedMediaURL(r,undefined),null);});

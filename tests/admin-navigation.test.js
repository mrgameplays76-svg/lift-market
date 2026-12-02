import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/App.jsx',import.meta.url),'utf8');
test('el menú conserva su montaje al cambiar de módulo',()=>{assert.match(source,/<ViewBoundary key=\{s\.page\}/);assert.match(source,/<WorkspaceNav[^>]*\/><div className="workspace-content"><ViewBoundary key=\{s\.adminTab\}/);});
test('el scroll de ventana solo se reinicia al entrar al ERP',()=>{const line=source.split('\n').find(s=>s.includes('adminGo=adminTab=>'));assert.match(line,/const entering=this\.state\.page!=='admin'/);assert.match(line,/if\(entering\)window\.scrollTo/);});

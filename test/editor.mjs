// Integration test for the actual standalone build. Run from the repository root.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const file = resolve(process.argv[2] || 'Casa-3D.html');
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || 'chrome',
  headless: true, args: ['--enable-unsafe-swiftshader']
});
try {
  const page = await browser.newPage({viewport:{width:1350,height:820}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => { if (/^https?:/.test(req.url())) errors.push('External request ' + req.url()); });
  const ready = () => page.waitForFunction(() => window.__ready, {}, {timeout:60000});
  const layout = () => page.evaluate(() => JSON.parse(localStorage.getItem('casa-moveis-v5') || '{}'));
  const at = (x,y) => page.evaluate(([x,y]) => {
    const p = window.__casa.ITEMS[0].group.position.clone().set(x,0,-y).project(window.__casa.ortho);
    return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2];
  },[x,y]);
  await page.goto(pathToFileURL(file).href);
  await ready();
  await page.click('#b-enter');
  assert.equal(await page.locator('#items .card').count(),40);
  const rack = page.locator('#items [data-key="q1_aparador"]');
  assert.match(await rack.innerText(),/274 × 45 × 44 cm/);
  // Measure the actual cabinet and bases independently of the catalog label.
  const rackSize = await page.evaluate(() => {
    const item = __casa.ITEMS.find(i => i.key === 'q1_aparador');
    const parts = item.group.children.filter(m => m.isMesh && m !== item.shadow).map(m => {
      m.geometry.computeBoundingBox();
      return m.geometry.boundingBox;
    });
    const bases = parts.find(b => b.min.y < .001);
    const body = parts.find(b => b.max.x - b.min.x > 2.73);
    return [body.max.x-body.min.x,body.max.z-body.min.z,body.max.y,
      bases.max.z-bases.min.z,bases.max.y-bases.min.y].map(n => Math.round(n * 1000));
  });
  assert.deepEqual(rackSize, [2740,450,440,430,150]);
  await page.click('#where'); await page.click('[data-j="gar"]');
  const card = await rack.boundingBox();
  assert(card.height > 100);
  await page.mouse.move(card.x+42,card.y+50);
  await page.mouse.down();
  await page.mouse.move(...await at(4.4,2.2),{steps:5});
  await page.mouse.up();
  assert.deepEqual((await layout()).$copies,{copy_1:'q1_aparador'});
  await page.click('#b-rot');
  assert.equal((await layout()).copy_1[2],1);
  await page.click('#duplicate');
  await page.mouse.click(...await at(4.4,2.2));
  assert.match(await page.locator('#size').innerText(),/Sem espaço/);
  assert.equal(Object.keys((await layout()).$copies).length,1);
  await page.keyboard.press('Escape');
  await page.click('#tab-current');
  await page.click('[data-key="copy_1"]');
  await page.click('#remove');
  assert.equal(Object.keys((await layout()).$copies).length,0);
  await page.click('#undo');
  assert.equal((await layout()).copy_1[2],1);
  await page.click('#redo');
  assert.equal(Object.keys((await layout()).$copies).length,0);
  await page.click('#undo');
  // Reload an existing project with the former 44 cm deep rack against the wall.
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('casa-moveis-v5'));
    d.q1_aparador = [2.83,-12.505,0];
    localStorage.setItem('casa-moveis-v5',JSON.stringify(d));
  });
  await page.reload(); await ready();
  assert.equal(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_aparador').group.position.z),-12.5);
  assert.equal(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='copy_1').rot),1);
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_livros').group.visible));
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_aparador').group.visible));
  assert.deepEqual(errors,[]);
  console.log('OK · Catálogo, medidas, arrasto, rotação, colisão, exclusão, histórico e persistência');
} finally {
  await browser.close();
}

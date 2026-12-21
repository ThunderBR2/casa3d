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
  assert.equal(await page.locator('#items .card').count(),41);
  assert.match(await page.locator('#items [data-key="sala_juno"]').innerText(),/100 × 60 × 30 cm/);
  const livingRoom = () => page.evaluate(() => {
    const get = key => __casa.ITEMS.find(i => i.key === key);
    const sofa = get('sofa');
    return {
      back: Math.round((sofa.group.position.x + sofa.hw)*1000),
      center: Math.round(get('sala_juno').group.position.x*1000),
      visible: ['sofa','sala_juno','sala_aparador','sala_mesinha','aparador'].map(k=>get(k).group.visible)
    };
  });
  const expectedRoom = {back:2968,center:1181,visible:[true,true,false,false,true]};
  assert.deepEqual(await livingRoom(),expectedRoom);
  const juno = await page.evaluate(() => {
    const get = key => __casa.ITEMS.find(i => i.key === key);
    const table = get('sala_juno'), sofa = get('sofa'), tv = get('rack_sala');
    const g = table.group.children.find(m => m !== table.shadow).geometry;
    g.computeBoundingBox();
    const {min,max} = g.boundingBox;
    const {x,y,z} = table.group.position;
    return [max.z-min.z,max.x-min.x,max.y-min.y,
      sofa.group.position.x-sofa.hw-x-max.x, x+min.x-tv.group.position.x-tv.hw,
      y+min.y-get('sala_tapete').maxH,z-sofa.group.position.z].map(n=>Math.round(n*1000)||0);
  });
  assert.deepEqual(juno,[1000,600,300,475,475,0,0]);
  const rack = page.locator('#items [data-key="q1_aparador"]');
  assert.match(await rack.innerText(),/210 × 35 × 70 cm/);
  // Measure the actual cabinet and its collision footprint independently of the catalog label.
  const rackSize = await page.evaluate(() => {
    const item = __casa.ITEMS.find(i => i.key === 'q1_aparador');
    const parts = item.group.children.filter(m => m.isMesh && m !== item.shadow).map(m => {
      m.geometry.computeBoundingBox();
      return m.geometry.boundingBox;
    });
    const body = parts.find(b => b.max.x - b.min.x > 2.09 && b.min.y === 0);
    return [body.max.x-body.min.x,body.max.z-body.min.z,body.max.y,
      2*item.hw,2*item.hd].map(n => Math.round(n * 1000));
  });
  assert.deepEqual(rackSize, [2100,350,700,2100,350]);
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
  // Reload an existing project with the former 45 cm deep rack against the wall.
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('casa-moveis-v5'));
    d.q1_aparador = [2.83,-12.500,0];
    delete d.$sala;
    d.sofa = [2.152862,-6.71,0];
    d.sala_juno = [.995,-6.71,0];
    d.$removed = [];
    localStorage.setItem('casa-moveis-v5',JSON.stringify(d));
  });
  await page.reload(); await ready();
  assert.deepEqual(await livingRoom(),expectedRoom);
  assert.equal(await page.evaluate(()=>Math.round(__casa.ITEMS.find(i=>i.key==='q1_aparador').group.position.z*1000)),-12550);
  assert.equal(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='copy_1').rot),1);
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_livros').group.visible));
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_aparador').group.visible));
  // A previous layout may already have a side table where Juno would go.
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('casa-moveis-v5'));
    delete d.sala_juno;
    delete d.$sala;
    d.$removed = [];
    d.sala_mesinha = [.995,-6.71,0];
    localStorage.setItem('casa-moveis-v5',JSON.stringify(d));
  });
  await page.reload(); await ready();
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='sala_juno').removed));
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='sala_mesinha').group.visible));
  assert.deepEqual(errors,[]);
  console.log('OK · Catálogo, medidas, arrasto, rotação, colisão, exclusão, histórico e persistência');
} finally {
  await browser.close();
}

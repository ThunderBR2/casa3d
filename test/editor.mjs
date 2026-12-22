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
  const layout = () => page.evaluate(() => JSON.parse(localStorage.getItem('casa-japandi-moveis-v5') || '{}'));
  const at = (x,y) => page.evaluate(([x,y]) => {
    const p = window.__casa.ITEMS[0].group.position.clone().set(x,0,-y).project(window.__casa.ortho);
    return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2];
  },[x,y]);
  await page.goto(pathToFileURL(file).href);
  await ready();
  await page.click('#b-enter');
  assert.equal(await page.locator('#items .card').count(),42);
  assert.match(await page.locator('#items [data-key="sala_epic"]').innerText(),/80 × 80 × 38 cm/);
  const livingRoom = () => page.evaluate(() => {
    const get = key => __casa.ITEMS.find(i => i.key === key);
    const sofa = get('sofa');
    return {
      back: Math.round((sofa.group.position.x + sofa.hw)*1000),
      center: Math.round(get('sala_epic').group.position.x*1000),
      visible: ['sofa','sala_epic','banqueta_aalto','mesa_lato','aparador'].map(k=>get(k).group.visible)
    };
  });
  const expectedRoom = {back:2968,center:1261,visible:[true,true,false,false,true]};
  assert.deepEqual(await livingRoom(),expectedRoom);
  const epic = await page.evaluate(() => {
    const get = key => __casa.ITEMS.find(i => i.key === key);
    const table = get('sala_epic'), sofa = get('sofa'), tv = get('rack_sala');
    // Isolate the travertine slab and pedestal. The bronze base accent and
    // the water inside the flower bowl share one material batch.
    const parts=table.group.children.filter(m=>m!==table.shadow).map(m=>{
      m.geometry.computeBoundingBox();
      return m.geometry.boundingBox;
    });
    const {min,max}=parts.find(b=>Math.abs(b.min.y)<.0001 && b.max.x-b.min.x>.79);
    const {x,y,z} = table.group.position;
    return [max.z-min.z,max.x-min.x,max.y-min.y,
      sofa.group.position.x-sofa.hw-x-max.x, x+min.x-tv.group.position.x-tv.hw,
      y+min.y-get('sala_tapete').maxH,z-sofa.group.position.z].map(n=>Math.round(n*1000)||0);
  });
  assert.deepEqual(epic.slice(0,3),[800,800,380]);
  assert(epic.slice(3,5).every(v=>Math.abs(v-457.5)<1));
  assert.deepEqual(epic.slice(-2),[0,0]);
  assert.match(await page.locator('#items [data-key="sofa"]').innerText(),/220 × 85 × 77 cm/);
  assert.match(await page.locator('#items [data-key="quintal_banco"]').innerText(),/120 × 40 × 45 cm/);
  assert.match(await page.locator('#items [data-key="q2_poltrona"]').innerText(),/86,5 × 88,5 × 72,5 cm/);
  assert.match(await page.locator('#items [data-key="entrada_banco"]').innerText(),/90 × 38 × 44 cm/);
  assert.match(await page.locator('#items [data-key="q2_piano"]').innerText(),/139,6 × 33,7 × 91 cm/);
  assert.equal(await page.evaluate(()=>__casa.ITEMS.length),45);
  assert.equal(await page.evaluate(()=>localStorage.getItem('casa-moveis-v5')),null);
  assert.equal(await page.locator('#items img').evaluateAll(imgs=>imgs.filter(i=>!i.src.startsWith('data:image/')).length),0);
  const rack = page.locator('#items [data-key="q1_aparador"]');
  assert.match(await rack.innerText(),/226 × 39 × 64 cm/);
  // Measure the actual cabinet and its collision footprint independently of the catalog label.
  const rackSize = await page.evaluate(() => {
    const item = __casa.ITEMS.find(i => i.key === 'q1_aparador');
    // Top board reaches the front edge. Use that edge to exclude tabletop accessories.
    const pieces = item.group.children.filter(m=>m!==item.shadow).map(m=>m.geometry.attributes.position);
    const low=[Infinity,Infinity,Infinity], high=low.map(v=>-v);
    for (const p of pieces) for(let i=0;i<p.count;i++) for(let a=0;a<3;a++){
      const v=p.array[i*3+a];
      low[a]=Math.min(low[a],v);high[a]=Math.max(high[a],v);
    }
    let top=-Infinity;
    for(const p of pieces)for(let i=0;i<p.count;i++)
      if(p.getZ(i)>high[2]-.060)top=Math.max(top,p.getY(i));
    return [high[0]-low[0],high[2]-low[2],top-low[1],
      2*item.hw,2*item.hd].map(n => Math.round(n * 1000));
  });
  assert.deepEqual(rackSize, [2260,390,640,2260,390]);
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
  // Preserve custom edits across reloads.
  await page.reload(); await ready();
  assert.deepEqual(await livingRoom(),expectedRoom);
  assert.equal(await page.evaluate(()=>Math.round(__casa.ITEMS.find(i=>i.key==='q1_aparador').group.position.z*1000)),-12530);
  assert.equal(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='copy_1').rot),1);
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_livros').group.visible));
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_aparador').group.visible));
  // A previous layout may already have a side table where Epic would go.
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('casa-japandi-moveis-v5'));
    delete d.sala_epic;
    delete d.$sala;
    d.$removed = ['banqueta_aalto'];
    d.mesa_lato = [.995,-6.71,0];
    localStorage.setItem('casa-japandi-moveis-v5',JSON.stringify(d));
  });
  await page.reload(); await ready();
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='sala_epic').removed));
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='mesa_lato').group.visible));
  assert.deepEqual(errors,[]);
  console.log('OK · Catálogo, medidas, arrasto, rotação, colisão, exclusão, histórico e persistência');
} finally {
  await browser.close();
}

// Integration test for the actual standalone build. Run from the repository root.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const file = resolve(process.argv[2] || 'Casa-Mid-Century.html');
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
  const layout = () => page.evaluate(() => JSON.parse(localStorage.getItem('casa-mid-century-moveis-v5') || '{}'));
  const at = (x,y) => page.evaluate(([x,y]) => {
    const p = window.__casa.ITEMS[0].group.position.clone().set(x,0,-y).project(window.__casa.ortho);
    return [(p.x+1)*innerWidth/2,(1-p.y)*innerHeight/2];
  },[x,y]);
  await page.goto(pathToFileURL(file).href);
  await ready();
  assert.deepEqual(await page.evaluate(()=>__casa.validate()),[]);
  assert.equal(await page.evaluate(()=>localStorage.getItem('casa-japandi-moveis-v5')),null);
  for (const wall of ['petroleo','tijolo','nogueira']) {
    await page.keyboard.press('p');
    assert.equal(await page.evaluate(()=>localStorage.getItem('casa-mid-century-sala-parede-v2')),wall);
  }
  await page.click('#b-enter');
  assert.equal(await page.locator('#items .card').count(),42);
  assert.match(await page.locator('#items [data-key="mesa_noguchi"]').innerText(),/127 × 91,4 × 40 cm/);
  const livingRoom = () => page.evaluate(() => {
    const get = key => __casa.ITEMS.find(i => i.key === key);
    const sofa = get('sofa');
    return {
      back: Math.round((sofa.group.position.x + sofa.hw)*1000),
      center: Math.round(get('mesa_noguchi').group.position.x*1000),
      visible: ['sofa','mesa_noguchi','banqueta_eames','mesa_carrinho','aparador'].map(k=>get(k).group.visible)
    };
  });
  const expectedRoom = {back:2968,center:1274,visible:[true,true,false,false,true]};
  assert.deepEqual(await livingRoom(),expectedRoom);
  const noguchi = await page.evaluate(() => {
    const get = key => __casa.ITEMS.find(i => i.key === key);
    const table = get('mesa_noguchi'), sofa = get('sofa'), tv = get('rack_sala');
    // Isolate the 19 mm glass sheet above the separate sculptural legs.
    const parts=table.group.children.filter(m=>m!==table.shadow).map(m=>{
      m.geometry.computeBoundingBox();
      return m.geometry.boundingBox;
    });
    const {min,max}=parts.find(b=>Math.abs(b.min.y-.381)<.0001 && b.max.x-b.min.x>.90);
    const base=Math.min(...parts.map(b=>b.min.y));
    const {x,y,z} = table.group.position;
    return [max.z-min.z,max.x-min.x,max.y-base,
      sofa.group.position.x-sofa.hw-x-max.x, x+min.x-tv.group.position.x-tv.hw,
      y+base-get('sala_tapete').maxH,z-sofa.group.position.z].map(n=>Math.round(n*1000)||0);
  });
  assert.deepEqual(noguchi.slice(0,3),[1270,914,400]);
  assert(noguchi.slice(3,5).every(v=>Math.abs(v-418)<1));
  assert.deepEqual(noguchi.slice(-2),[0,0]);
  assert.match(await page.locator('#items [data-key="sofa"]').innerText(),/229,9 × 81,9 × 79,4 cm/);
  assert.match(await page.locator('#items [data-key="quintal_banco"]').innerText(),/122 × 78 × 97 cm/);
  assert.match(await page.locator('#items [data-key="q2_poltrona"]').innerText(),/88,9 × 78,7 × 79,4 cm/);
  assert.match(await page.locator('#items [data-key="entrada_banco"]').innerText(),/121,9 × 47 × 35,6 cm/);
  assert.match(await page.locator('#items [data-key="q2_piano"]').innerText(),/101,6 × 47,2 × 83,8 cm/);
  assert.equal(await page.evaluate(()=>__casa.ITEMS.length),45);
  assert.equal(await page.evaluate(()=>localStorage.getItem('casa-moveis-v5')),null);
  assert.equal(await page.locator('#items img').evaluateAll(imgs=>imgs.filter(i=>!i.src.startsWith('data:image/')).length),0);
  await page.locator('#items img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
  const rack = page.locator('#items [data-key="q1_aparador"]');
  assert.match(await rack.innerText(),/189,9 × 45,7 × 64,8 cm/);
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
      if(p.getZ(i)>high[2]-.030)top=Math.max(top,p.getY(i));
    return [high[0]-low[0],high[2]-low[2],top-low[1],
      2*item.hw,2*item.hd].map(n => Math.round(n * 1000));
  });
  assert.deepEqual(rackSize, [1899,457,648,1899,457]);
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
  assert.equal(await page.evaluate(()=>Math.round(__casa.ITEMS.find(i=>i.key==='q1_aparador').group.position.z*1000)),-12490);
  assert.equal(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='copy_1').rot),1);
  await page.keyboard.press('t');
  assert.deepEqual(await page.evaluate(()=>__casa.validate()),[]);
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_livros').group.visible));
  await page.keyboard.press('t');
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='q1_aparador').group.visible));
  // A previous layout may already have a bar cart where Noguchi would go.
  await page.evaluate(() => {
    const d = JSON.parse(localStorage.getItem('casa-mid-century-moveis-v5'));
    delete d.mesa_noguchi;
    delete d.$sala;
    d.$removed = ['banqueta_eames'];
    d.mesa_carrinho = [.995,-6.71,0];
    localStorage.setItem('casa-mid-century-moveis-v5',JSON.stringify(d));
  });
  await page.reload(); await ready();
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='mesa_noguchi').removed));
  assert(await page.evaluate(()=>__casa.ITEMS.find(i=>i.key==='mesa_carrinho').group.visible));
  assert.deepEqual(errors,[]);
  console.log('OK · Catálogo, medidas, arrasto, rotação, colisão, exclusão, histórico e persistência');
} finally {
  await browser.close();
}

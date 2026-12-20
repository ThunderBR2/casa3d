// Optional build for local use. The hosted site works directly from index.html.
import {readFileSync, writeFileSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {buildSync} from 'esbuild';

const here = dirname(fileURLToPath(import.meta.url));
const read = path => readFileSync(resolve(here,path),'utf8');
const html = read('index.html');
const source = html.split('<script type="module">')[1]?.split('</script>')[0];
const model = read('moveis-glb.txt').trim();
const entry = source?.replace(/const resp = await fetch\('moveis-glb.txt'\);[\s\S]*?const bin =/,
  ()=>'const txt='+JSON.stringify(model)+'; const bin =');
if (!entry || entry===source) throw Error('Não foi possível incorporar os modelos.');

const bundle=buildSync({
  stdin:{contents:entry,resolveDir:here}, bundle:true, write:false, format:'esm', minify:true, legalComments:'inline'
}).outputFiles[0].text;
const require = createRequire(import.meta.url);
const license=read(resolve(dirname(require.resolve('three')),'../LICENSE'));
const head=html.split('<script type="importmap">')[0]
  .replace('<script src="thumbs.js"></script>',()=>'<script>'+read('thumbs.js')+'</script>')
  .replace('<link rel="stylesheet" href="studio.css">',()=>'<style>'+read('studio.css')+'</style>');
const page=head+'<!--\n'+license+'\n-->\n<script type="module">'+bundle.replaceAll('</script','<\\/script')+'</script></body></html>';
writeFileSync(process.argv[2] || 'Casa-3D.html',page);

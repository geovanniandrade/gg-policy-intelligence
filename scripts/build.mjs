import {mkdir,cp,rm,writeFile,readFile} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});await mkdir('dist/vendor',{recursive:true});
for(const p of ['index.html','style.css','app.mjs','local-ai.mjs','score.mjs','document-reader.mjs','document-worker.mjs','engine','.nojekyll'])await cp(p,'dist/'+p,{recursive:true});
await cp('node_modules/mammoth/mammoth.browser.js','dist/vendor/mammoth.browser.js');
await cp('node_modules/pdfjs-dist/build/pdf.mjs','dist/vendor/pdf.mjs');
await cp('node_modules/pdfjs-dist/build/pdf.worker.mjs','dist/vendor/pdf.worker.mjs');
await cp('node_modules/mammoth/LICENSE','dist/vendor/MAMMOTH-LICENSE');
await cp('node_modules/pdfjs-dist/LICENSE','dist/vendor/PDFJS-LICENSE');
await writeFile('dist/vendor/NOTICE.txt','Mammoth 1.13.0 (BSD-2-Clause); PDF.js 6.5.438 (Apache-2.0). See included licenses.\n');

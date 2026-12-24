const assert=require('node:assert/strict'),vm=require('node:vm'); const fs=require('node:fs');const src=fs.readFileSync(process.argv[2]||'v2/index.html','utf8');const tests=[];
function t(name,fn){try{fn();console.log('PASS '+name);tests.push(1)}catch(e){console.log('FAIL '+name+': '+e.message);tests.push(0)}}
t('transparent entry copy',()=>{const start=src.match(/<section id="start">[\s\S]*?<\/section>/)[0];assert.match(start,/recorded IFC review/i);assert.match(start,/own files are not processed/i);assert.match(start,/>Open sample model</);assert.doesNotMatch(start,/or drop it here|300 MB/)});
t('44px entry target',()=>assert.match(src,/#pick\s*\{[^}]*min-height\s*:\s*44px/));
t('error exposed as status',()=>assert.match(src,/<div id="loadErr"[^>]*role="alert"/));
function invokeClick(gl){let n=0, messages=[],cb;const elem={gl:{getContext(){return gl}},file:{click(){n++}},pick:{addEventListener(e,fn){cb=fn}},loadErr:{hidden:true}};const code=src.match(/function openSample\([^)]*\)\{[^\n]*\}/)?.[0]||'';const line=src.match(/\$\('pick'\)\.addEventListener\('click',[^\n]*?\);/)[0];vm.runInNewContext(code+'\n'+line,{$:id=>elem[id],showErr:m=>messages.push(m)});cb();return {n,messages}}
t('WebGL unsupported does not consume demo file',()=>{const a=invokeClick(null);assert.equal(a.n,0);assert.match(a.messages[0],/WebGL/)});
t('WebGL present starts sample once',()=>{const a=invokeClick({});assert.equal(a.n,1);assert.deepEqual(a.messages,[])});
t('no user file forwarded from drag-and-drop',()=>{assert.doesNotMatch(src,/drop.addEventListener\('drop',e=>addFile/);assert.doesNotMatch(src,/window.addEventListener\('drop',e=>\{[^\n]*addFile/);assert.match(src,/Use the sample file controls/)});
console.log(tests.reduce((a,b)=>a+b,0)+'/'+tests.length+' checks passed');if(tests.some(x=>!x))process.exitCode=1;

// Run locally with Node 22+: node tests/office-review-loader.mjs /path/to/original.glb /path/to/compressed.glb.gz
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
const src=readFileSync(new URL("../office-review/homepage.mjs",import.meta.url),"utf8");
const [rawPath,gzipPath]=process.argv.slice(2);
if(!rawPath||!gzipPath)throw Error("Provide the original and compressed DigitalHub fixtures.");
const raw=readFileSync(rawPath),gzip=readFileSync(gzipPath);
const hash=createHash("sha256").update(raw).digest("hex");
assert.equal(hash,"a98a4b3f60c8ff8842f829007821195a71b27a56eb0c31788b1c047d53832a62");
const loaderSrc=src.slice(src.indexOf("const SOURCE_GL ="),src.indexOf("const SOURCE_VIEW ="));
const {loadBuilding,SOURCE_GL}=new Function(loaderSrc+"\nreturn {loadBuilding,SOURCE_GL};")();
const originalFetch=globalThis.fetch, originalDS=globalThis.DecompressionStream;
for(const mode of ["compressed","already-decoded","missing","corrupt","no-decompression","cancelled","custom-source","parse-error"]){
 let calls=[],requests=0;
 const loader={parseAsync:async b=>{calls.push("parse");assert.equal(createHash("sha256").update(Buffer.from(b)).digest("hex"),hash);if(mode==="parse-error")throw Error("parse failure");return "parsed"},loadAsync:async()=>{calls.push("fallback");return "fallback"}};
 globalThis.fetch=async (url,{signal}={})=>{requests++;if(signal?.aborted)throw new DOMException("Aborted","AbortError");return new Response(mode==="missing"?"missing":mode==="corrupt"?"bad":mode==="already-decoded"?raw:gzip,{status:mode==="missing"?404:200});};
 if(mode==="no-decompression")globalThis.DecompressionStream=undefined;
 const ac=new AbortController();if(mode==="cancelled")ac.abort();
 let value;try{value=await loadBuilding(loader,mode==="custom-source"?"https://example.test/other.glb":SOURCE_GL,ac.signal)}catch(e){value=e.name}finally{globalThis.DecompressionStream=originalDS;globalThis.fetch=originalFetch;}
 if(["compressed","already-decoded"].includes(mode)){assert.deepEqual(calls,["parse"]);assert.equal(value,"parsed");assert.equal(requests,1)}else if(mode==="cancelled"){assert.deepEqual(calls,[]);assert.equal(value,"AbortError")}else if(mode==="parse-error"){assert.deepEqual(calls,["parse","fallback"]);assert.equal(value,"fallback")}else{assert.deepEqual(calls,["fallback"]);assert.equal(value,"fallback");if(["no-decompression","custom-source"].includes(mode))assert.equal(requests,0)}
 console.log("PASS",mode);
}
assert.ok(src.includes("await nextPaint();"));assert.ok(src.includes("const buildDetail=()=>"));assert.ok(src.indexOf('S("ready");')<src.indexOf("const buildDetail=()=>"));assert.ok(!/^import .* from "three"/m.test(src));assert.ok(src.includes("IntersectionObserver(entries=>"));
console.log("8 loader scenarios and 5 source deferral checks passed.");

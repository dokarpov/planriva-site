// Local source regression for DAR-266; does not launch a browser or submit any lead.
const fs=require("node:fs"),path=require("node:path");
const bundle=fs.readFileSync(process.argv[2]||path.join(__dirname,"../new/approved-W2WFFUVZ.js"),"utf8");
const end=bundle.indexOf("var bU=`"),start=bundle.lastIndexOf("var hE=",end);
if(start<0||end<=start)throw new Error("Cannot locate the canonical calculator function");
const source=bundle.slice(start,end);
const assert=require("node:assert/strict"),vm=require("node:vm");const mock={gt:{useId:()=>"calc",createElement:(type,props,...children)=>({type,props:props||{},children})},dE:()=>{}};
vm.createContext(mock);vm.runInContext(source+";globalThis.api={defaults:_U,calc:wU,render:MU,format:SU};",mock);
const {defaults,calc,render,format}=mock.api;const plain=x=>JSON.parse(JSON.stringify(x));
function eq(a,b){assert.deepEqual(plain(a),plain(b))}
function flatten(el){if(Array.isArray(el))return el.flatMap(flatten);if(!el||typeof el!=="object")return [];return [el,...el.children.flatMap(flatten)]}
function text(el){if(Array.isArray(el))return el.map(text).join("");if(el&&typeof el==="object")return text(el.children);return typeof el==="string"||typeof el==="number"?String(el):""}
function close(a,b){assert.ok(Math.abs(a-b)<1e-8, a+" != "+b)}
let cases={
 defaults:()=>{eq(defaults,["12","32","40","60"]);let a=calc(defaults);assert.equal(a.ok,true);close(a.recovered,230.4);close(a.gross,9216)},
 edits:()=>{let state=Array.from(defaults);const rerender=()=>render({lang:"en",v:state,setV:fn=>{state=fn(state)}});let initial=flatten(rerender()), inputs=initial.filter(x=>x.type==="input"&&x.props.type==="text");assert.equal(inputs.length,4);inputs[0].props.onChange({target:{value:"20"}});let after=flatten(rerender());after.filter(x=>x.type==="input"&&x.props.type==="range")[3].props.onChange({target:{value:"50"}});eq(state,["20","32","40","50"]);close(calc(state).gross,12800);assert.equal(text(flatten(rerender()).find(x=>x.type==="output")),format(12800,"en"))},
 invalid:()=>{for(const v of [["","32","40","60"],["-1","32","40","60"],["2.5","32","40","60"],["12","bad","40","60"],["12","32","40","101"],["12","32","-2","60"],["12","32","40"]])assert.equal(calc(v).ok,false);const tree=flatten(render({lang:"en",v:["abc","32","40","60"],setV:()=>{}}));assert.equal(text(tree.find(x=>x.type==="output")),"—");assert.equal(tree.find(x=>x.type==="input"&&x.props.type==="text").props["aria-invalid"],true)},
 zero:()=>{let a=calc(["0","32","40","60"]);assert.equal(a.ok,true);assert.equal(a.gross,0)},
 locale:()=>{const v=["12","12,5","40,50","60"];let a=calc(v);assert.equal(a.ok,true);close(a.gross,3645);let tree=flatten(render({lang:"es",v,setV:()=>{}}));assert.equal(text(tree.find(x=>x.type==="output")),format(3645,"es"));assert.ok(text(tree.find(x=>x.type==="label")).includes("Proyectos"));assert.ok(text(render({lang:"es",v,setV:()=>{}})).includes("hipótesis"))},
 en_labels:()=>{let t=render({lang:"en",v:defaults,setV:()=>{}}), nodes=flatten(t), labels=nodes.filter(x=>x.type==="label").map(text);eq(labels,["Projects per year","Review hours per project","Team cost per hour","Review time saved"]);assert.ok(text(t).includes("assumption"));assert.equal(nodes.filter(x=>x.type===mock.dE).length,1)}
};let fail=0;for(let [n,fn] of Object.entries(cases)){try{fn();console.log("PASS",n)}catch(e){fail++;console.log("FAIL",n,e.message)}}process.exitCode=Number(!!fail);

import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {createHash} from 'node:crypto';
import {deflateRawSync} from 'node:zlib';
const require=createRequire(import.meta.url);
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
const xy=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
class DOMMatrix {
  constructor(values=[1,0,0,1,0,0]){[this.a,this.b,this.c,this.d,this.e,this.f]=values;}
  get values(){return [this.a,this.b,this.c,this.d,this.e,this.f];}
  multiply(other){return new DOMMatrix(mul(this.values,other.values));}
  transformPoint({x,y}){const point=xy(this.values,x,y);return {x:point[0],y:point[1]};}
}
const round=n=>Math.round(n*10000)/10000;
class VectorPath {
  constructor(other){this.commands=other?structuredClone(other.commands):[];}
  moveTo(x,y){this.commands.push(['M',x,y]);}
  lineTo(x,y){this.commands.push(['L',x,y]);}
  bezierCurveTo(...v){this.commands.push(['C',...v]);}
  closePath(){this.commands.push(['Z']);}
  addPath(other,matrix){const m=matrix?[matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f]:[1,0,0,1,0,0];this.commands.push(...transform(other.commands,m));}
}
function transform(commands,m){return commands.map(([op,...v])=>{const out=[op];for(let i=0;i<v.length;i+=2)out.push(...xy(m,v[i],v[i+1]));return out;});}
class VectorContext {
  constructor(canvas){this.canvas=canvas;this.stack=[];this.reset();this.draws=[];}
  reset(){this.m=[1,0,0,1,0,0];this.globalAlpha=1;this.globalCompositeOperation='source-over';this.fillStyle='#000000';this.strokeStyle='#000000';this.clips=[];}
  save(){this.stack.push({m:[...this.m],globalAlpha:this.globalAlpha,globalCompositeOperation:this.globalCompositeOperation,fillStyle:this.fillStyle,strokeStyle:this.strokeStyle,clips:[...this.clips]});}
  restore(){Object.assign(this,this.stack.pop());}
  transform(...m){this.m=mul(this.m,m);}
  clearRect(){this.draws=[];this.seen=new Map();}
  fill(p,rule='nonzero'){if(this.globalCompositeOperation!=='source-over')throw Error(`Unsupported composite ${this.globalCompositeOperation}`);if(p.sourceId===undefined)throw Error('Missing stable source path identity');const occurrence=this.seen.get(p.sourceId)||0;this.seen.set(p.sourceId,occurrence+1);this.draws.push({id:`${p.sourceId}:${occurrence}`,commands:transform(p.commands,this.m),color:this.fillStyle,opacity:this.globalAlpha,rule,clips:structuredClone(this.clips)});}
  stroke(){throw Error('Stroke requires an explicit conversion implementation');}
  clip(p,rule='nonzero'){this.clips.push({commands:transform(p.commands,this.m),rule});}
  drawImage(){throw Error('Raster images are not silently substituted for vector artwork');}
  createLinearGradient(){throw Error('Gradient not implemented');}
  createRadialGradient(){throw Error('Gradient not implemented');}
}
Object.assign(globalThis,{Path2D:VectorPath,DOMMatrix,document:{createElement:()=>({getContext:()=>null})}});
const {RuntimeLoader}=require('@rive-app/canvas-lite');
const runtimeVersion=JSON.parse(fs.readFileSync(path.join(path.dirname(require.resolve('@rive-app/canvas-lite')),'package.json'),'utf8')).version;
if(runtimeVersion!=='2.45.0')throw Error(`Review the offline path adapter before using canvas-lite ${runtimeVersion}`);
const wasm=fs.readFileSync(require.resolve('@rive-app/canvas-lite/rive.wasm'));
RuntimeLoader.setWasmBinary(wasm.buffer.slice(wasm.byteOffset,wasm.byteOffset+wasm.byteLength));
RuntimeLoader.setWasmFallbackUrl(null);
const runtime=await RuntimeLoader.awaitInstance();
// Offline instrumentation for pinned canvas-lite 2.45.0 only; not shipped in a player.
// Tag the renderer's native path cache so culled/transparent shapes keep their identity.
const makePath=runtime.renderFactory.makeRenderPath;let pathId=0;
runtime.renderFactory.makeRenderPath=()=>{const p=makePath();const id=pathId++;if(typeof p.Ia!=='function')throw Error('Unsupported renderer path cache version');const get=p.Ia.bind(p);p.Ia=(...args)=>{const value=get(...args);value.sourceId=id;return value;};return p;};
runtime.renderFactory.makeRenderImage=()=>{throw Error('Image assets require a separate conversion; refusing to omit them');};
const input=process.argv[2]||'src/vendor/hitu/characters/expressive-study/exports/hello-shoulder-study.riv';
const output=process.argv[3]||'src/vendor/hitu/characters/lottie-study';
fs.mkdirSync(output,{recursive:true});
const file=await runtime.load(fs.readFileSync(input),undefined,false);
function contours(commands){
  const out=[];let c=null;
  for(const [op,...v] of commands){
    if(op==='M'){c={v:[[v[0],v[1]]],i:[[0,0]],o:[[0,0]],c:false};out.push(c);}
    else if(op==='L'){c.v.push([v[0],v[1]]);c.i.push([0,0]);c.o.push([0,0]);}
    else if(op==='C'){const prev=c.v.at(-1),end=[v[4],v[5]];c.o[c.o.length-1]=[v[0]-prev[0],v[1]-prev[1]];c.v.push(end);c.i.push([v[2]-end[0],v[3]-end[1]]);c.o.push([0,0]);}
    else if(op==='Z')c.c=true;
  }
  for(const c of out){
    for(const k of ['v','i','o'])c[k]=c[k].map(p=>p.map(round));
  }
  return out.filter(c=>c.v.length>1);
}
function consolidate(frame){
  const bounds=p=>{const xs=p.v.map(v=>v[0]),ys=p.v.map(v=>v[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];};
  const overlap=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
  const out=[];
  for(const d of frame){const previous=out.at(-1),boxes=d.paths.map(bounds);
    // Only disjoint straight contours can share a translucent fill without changing coverage.
    const straight=d.paths.every(p=>[...p.i,...p.o].every(v=>v[0]===0&&v[1]===0));
    const merge=straight&&previous?.mergeable&&d.clips.length>0&&previous.color===d.color&&previous.opacity===d.opacity&&previous.rule===d.rule&&JSON.stringify(previous.clips)===JSON.stringify(d.clips)&&boxes.every(b=>previous.boxes.every(a=>!overlap(a,b)));
    if(merge){previous.paths.push(...d.paths);previous.boxes.push(...boxes);}
    else out.push({...d,boxes,mergeable:straight&&d.clips.length>0});
  }
  return out;
}
const prop=k=>({a:0,k});
const rgba=s=>{const values=s.match(/[\d.]+/g)?.map(Number);if(!values||!/^rgba?\(/.test(s))throw Error(`Unexpected color ${s}`);return [...values.slice(0,3).map(v=>v/255),values[3]??1];};
const linear={i:{x:1,y:1},o:{x:0,y:0}};
const flatten=value=>typeof value==='number'?[value]:Array.isArray(value)?value.flatMap(flatten):[...value.v,...value.i,...value.o].flat();
function simplify(values,tolerance=.002){
  const data=values.map(flatten),error=(i,a,b)=>Math.max(...data[i].map((v,k)=>Math.abs(v-(data[a][k]+(data[b][k]-data[a][k])*(b===a?0:(i-a)/(b-a))))));
  if(data.every((_,i)=>error(i,0,0)<=tolerance))return [0];
  const selected=new Set([0,values.length-1]);
  const split=(a,b)=>{let max=tolerance,index=-1;for(let i=a+1;i<b;i++){const d=error(i,a,b);if(d>max){max=d;index=i;}}if(index!==-1){selected.add(index);split(a,index);split(index,b);}};split(0,values.length-1);return [...selected].sort((a,b)=>a-b);
}
function animated(values){const keep=simplify(values);if(keep.length===1)return prop(values[0]);return {a:1,k:keep.map(t=>({t,s:Array.isArray(values[t])?values[t]:[values[t]],...linear}))};}
function shapeProperty(values){const keep=simplify(values);if(keep.length===1)return prop(values[0]);return {a:1,k:keep.map(t=>({t,s:[values[t]],...linear}))};}
const relative=(shape,origin)=>({...shape,v:shape.v.map(p=>[round(p[0]-origin[0]),round(p[1]-origin[1])])});
// A deterministic ZIP container; fixed DOS date, UTF-8 names, raw DEFLATE, no ZIP64.
function archive(entries){
  const local=[],central=[];let offset=0;
  const crc=data=>{let c=0xffffffff;for(const b of data){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
  for(const [name,source] of entries){const bytes=Buffer.from(source),compressed=deflateRawSync(bytes,{level:9}),filename=Buffer.from(name),checksum=crc(bytes);
    const h=Buffer.alloc(30);h.writeUInt32LE(0x04034b50);h.writeUInt16LE(20,4);h.writeUInt16LE(0x800,6);h.writeUInt16LE(8,8);h.writeUInt16LE(33,12);h.writeUInt32LE(checksum,14);h.writeUInt32LE(compressed.length,18);h.writeUInt32LE(bytes.length,22);h.writeUInt16LE(filename.length,26);local.push(h,filename,compressed);
    const c=Buffer.alloc(46);c.writeUInt32LE(0x02014b50);c.writeUInt16LE(20,4);c.writeUInt16LE(20,6);c.writeUInt16LE(0x800,8);c.writeUInt16LE(8,10);c.writeUInt16LE(33,14);c.writeUInt32LE(checksum,16);c.writeUInt32LE(compressed.length,20);c.writeUInt32LE(bytes.length,24);c.writeUInt16LE(filename.length,28);c.writeUInt32LE(offset,42);central.push(c,filename);offset+=h.length+filename.length+compressed.length;
  }
  const directory=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(entries.length,8);end.writeUInt16LE(entries.length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);return Buffer.concat([...local,directory,end]);
}
const evidence=[],documents=[];
for(const [label,action,count,stop] of [['wave','Hello',106,null],['walk','Walk',128,78]]){
  const board=file.artboardByName('New Artboard');
  const sm=new runtime.StateMachineInstance(board.stateMachineByName('State Machine 1'),board);
  const inputs=Array.from({length:sm.inputCount()},(_,i)=>sm.input(i));
  const loop=inputs.find(i=>i.name==='Loop')?.asBool();if(loop)loop.value=action==='Walk';
  sm.advance(0);board.advance(0);inputs.find(i=>i.name===action).asTrigger().fire();
  const canvas={width:512,height:512};canvas.getContext=()=>context;
  const context=new VectorContext(canvas),renderer=runtime.makeRenderer(canvas),frames=[],states=[];
  for(let frame=0;frame<count;frame++){
    if(stop===frame&&loop)loop.value=false;
    sm.advance(frame?1/60:0);board.advance(frame?1/60:0);
    for(let i=0;i<sm.stateChangedCount();i++)states.push({frame,state:sm.stateChangedNameByIndex(i)});
    renderer.clear();renderer.save();renderer.align(runtime.Fit.contain,runtime.Alignment.center,{minX:0,minY:0,maxX:512,maxY:512},board.bounds);board.draw(renderer);renderer.restore();runtime.resolveAnimationFrame();
    frames.push(consolidate(context.draws.map(d=>({...d,paths:contours(d.commands),clips:d.clips.map(c=>({...c,paths:contours(c.commands)}))}))));
  }
  const drawCounts=[...new Set(frames.map(f=>f.length))];
  const ids=[...new Set(frames.flatMap(f=>f.map(d=>d.id)))];
  const edges=new Map(ids.map(id=>[id,new Set()]));for(const frame of frames)for(let i=1;i<frame.length;i++)edges.get(frame[i-1].id).add(frame[i].id);
  const pending=new Set(ids),ordered=[];while(pending.size){const id=ids.find(id=>pending.has(id)&&![...pending].some(other=>edges.get(other).has(id)));if(id===undefined)throw Error('Animated draw order needs explicit layer epochs');pending.delete(id);ordered.push(id);}
  const series=ordered.map(id=>frames.map(f=>f.find(d=>d.id===id)||null));
  const topology=d=>JSON.stringify({paths:d.paths.map(p=>p.v.length),rule:d.rule,clips:d.clips.map(c=>c.paths.map(p=>p.v.length))});
  const stableTopology=series.every(ds=>ds.filter(Boolean).every(d=>topology(d)===topology(ds.find(Boolean))));
  if(process.env.LOTTIE_BAKE_CAPTURE_FRAMES==='1')fs.writeFileSync(path.join(output,`${label}-vector-frames.json`),JSON.stringify(frames));
  evidence.push({label,count,drawCounts,paths:ordered.length,stableTopology,states});
  if(!stableTopology)throw Error(`${label}: shape identities/topologies need explicit matching; refusing index-based animation`);
  const layers=series.map((samples,index)=>{
    const d=samples.find(Boolean);let previous=d;
    const ds=samples.map(sample=>{if(sample){previous=sample;return sample;}return {...previous,opacity:0};});
    const origins=ds.map(x=>x.paths[0].v[0]);
    const paths=d.paths.map((_,i)=>({ty:'sh',nm:`Contour ${i}`,ks:shapeProperty(ds.map((x,t)=>relative(x.paths[i],origins[t])))}));
    const colors=ds.map(x=>rgba(x.color));
    const opacity=ds.map((x,i)=>round(x.opacity*colors[i][3]*100));
    const masks=d.clips.flatMap((c,i)=>c.paths.map((_,j)=>({inv:false,mode:'a',pt:shapeProperty(ds.map((x,t)=>relative(x.clips[i].paths[j],origins[t]))),o:prop(100),x:prop(0)})));
    return {ddd:0,ind:index+1,ty:4,nm:`Draw ${index}`,ip:0,op:count,st:0,bm:0,ks:{o:animated(opacity),r:prop(0),p:animated(origins.map(p=>[...p,0])),a:prop([0,0,0]),s:prop([100,100,100])},...(masks.length?{hasMask:true,masksProperties:masks}:{}),shapes:[...paths,{ty:'fl',c:animated(colors.map(c=>c.slice(0,3))),o:prop(100),r:d.rule==='evenodd'?2:1}]};
  }).reverse();
  const markers=label==='walk'?[{tm:0,cm:'start',dr:18},{tm:18,cm:'loop',dr:60},{tm:78,cm:'stop',dr:31},{tm:109,cm:'rest',dr:19}]:[{tm:0,cm:'wave',dr:91},{tm:91,cm:'rest',dr:15}];
  const json={v:'5.13.0',fr:60,ip:0,op:count,w:512,h:512,nm:`CC character ${label} — vector bake study`,ddd:0,assets:[],layers,markers};
  const serialized=JSON.stringify(json);fs.writeFileSync(path.join(output,`${label}-vector.json`),serialized);documents.push([`a/${label}.json`,serialized]);
  renderer.delete();sm.delete();board.delete();
}
file.unref();
const manifest={version:'2',generator:'Unitary UI CC character vector bake',initial:{animation:'wave'},animations:[{id:'wave',name:'Greeting'},{id:'walk',name:'Walking'}]};
fs.writeFileSync(path.join(output,'characters.lottie'),archive([['manifest.json',JSON.stringify(manifest)],...documents]));
fs.writeFileSync(path.join(output,'bake-evidence.json'),JSON.stringify({sourceSha256:createHash('sha256').update(fs.readFileSync(input)).digest('hex'),runtimeVersion,coordinateTolerance:.002,animations:evidence},null,2)+'\n');
console.log(JSON.stringify(evidence));

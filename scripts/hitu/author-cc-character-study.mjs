import fs from 'node:fs';
import { DOMParser, XMLSerializer } from '@xmldom/xmldom';

// Authoring only: the output is native Rive keyframes/IK, with no runtime scripts.
const project = process.argv[2] || 'src/vendor/hitu/characters/expressive-study';
const doc = new DOMParser().parseFromString(fs.readFileSync(`${project}/original-source/scene.rml`, 'utf8'), 'text/xml');
const all = [...doc.getElementsByTagName('*')];
const ids = new Map(all.map(node => [node.getAttribute('id'), node]));
const board = doc.getElementsByTagName('Artboard')[0];
board.setAttribute('name','New Artboard');
board.setAttribute('includeInExport','true');
board.setAttribute('defaultStateMachineId','0:10181');
board.setAttribute('styleId','0:30000');
const style=doc.createElement('LayoutComponentStyle');style.setAttribute('id','0:30000');style.setAttribute('name','Artboard Style');board.insertBefore(style,board.firstChild);
const children = node => [...node.childNodes].filter(child => child.nodeType === 1);
const make = (tag, attributes = {}, parent) => {
  const node = doc.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  parent?.appendChild(node);
  return node;
};
const set = (id, attributes) => { for (const [key, value] of Object.entries(attributes)) ids.get(id).setAttribute(key, String(value)); };
const pi = Math.PI;
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
function spline(points, t, startSlope = 0, endSlope = 0) {
  if (t <= points[0][0]) return points[0][1];
  if (t >= points.at(-1)[0]) return points.at(-1)[1];
  let i = 0; while (points[i + 1][0] < t) i++;
  const [a, b] = [points[i], points[i + 1]], dt = b[0] - a[0], u = (t - a[0]) / dt;
  const m0 = i === 0 ? startSlope : (b[1] - points[i - 1][1]) / (b[0] - points[i - 1][0]);
  const m1 = i + 1 === points.length - 1 ? endSlope : (points[i + 2][1] - a[1]) / (points[i + 2][0] - a[0]);
  return (2*u**3-3*u*u+1)*a[1] + (u**3-2*u*u+u)*dt*m0 + (-2*u**3+3*u*u)*b[1] + (u**3-u*u)*dt*m1;
}
const floor = 394.5, heel = [-4.261445, 2.421287], toe = [23.238555, 2.421287];
const velocity = 112, entryPhase = .9;
const hip = { left: 233.398875, right: 259.398769 };
function foot(phase, side) {
  const normalized = Math.round((((phase % 1) + 1) % 1) * 1e9) / 1e9;
  const p = normalized === 1 ? 0 : normalized;
  let x, y, angle;
  if (p <= .6) {
    angle = p < .1 ? -.16 * (1 - smooth(p / .1)) : p > .45 ? .35 * smooth((p - .45) / .15) : 0;
    const pivot = p < .1 ? heel : toe;
    const rotated = [pivot[0]*Math.cos(angle)-pivot[1]*Math.sin(angle), pivot[0]*Math.sin(angle)+pivot[1]*Math.cos(angle)];
    x = 28 - velocity*p + pivot[0] - rotated[0];
    y = floor - rotated[1];
  } else {
    const atToe = foot(.6, side);
    const atHeel = foot(0, side);
    x = spline([[.6,atToe.x-hip[side]],[.7,-36],[.8,-7],[.9,24],[1,atHeel.x-hip[side]]],p,-velocity,-velocity);
    y = spline([[.6,atToe.y],[.72,373.5],[.82,380],[.92,389],[1,atHeel.y]],p,0,0);
    angle = spline([[.6,.35],[.72,-.2],[.86,-.12],[.94,-.16],[1,-.16]],p);
  }
  return { x: hip[side] + x, y, angle };
}
const restFoot = side => ({ x: hip[side], y: floor-heel[1], angle: 0 });
const hidden = ['0:9050','0:9179','0:10976','0:10975','0:10949','0:9520'];

// Keep the actual author's bones and garment artwork. Only IK targets leave the
// old catch-all target node, so planted feet need not follow torso movement.
for (const id of ['0:8679','0:8678','0:8677','0:8676']) board.insertBefore(ids.get(id), ids.get('0:8667'));
set('0:8680', { invertDirection: true });
set('0:8682', { invertDirection: true });
set('0:9545', { x:9.7885551,y:-6.728713,rotation:0,opacity:1 });
set('0:8576', { rotation:0 });
set('0:8661', { name:'Right Forearm Bone' });
set('0:8662', { name:'Right Palm Bone' });
for (const id of hidden) set(id,{opacity:0});
// Original front-facing alternate shoe stays hidden; use the author's matching
// side-facing shoe artwork for both feet, upright even when the ankle turns.
for (const color of ids.get('0:8668').getElementsByTagName('SolidColor')) {
  if (color.getAttribute('colorValue') === 'FF623A33') color.setAttribute('colorValue','FF54332F');
}

function pose({ phase = 0, hipY = 255.1, hipX = 245.96237, aimX = 246, headX = 246.28807068, left = restFoot('left'), right = restFoot('right'), swing = 0, ground = 16.8 } = {}) {
  const aimY = 175;
  const angle = Math.atan2(aimY-hipY,aimX-hipX);
  const p = new Map();
  const key = (id, property, value) => p.set(id+'|'+property,value);
  key('0:8667','x',hipX); key('0:8667','y',hipY);
  key('0:8674','x',aimX); key('0:8674','y',aimY);
  key('0:8692','x',headX-aimX); key('0:8692','y',163.507783-aimY);
  key('0:8666','x',84.91584+(hipY-255.1)*.65);
  key('0:45003','x',ground*.18);key('0:45003','y',ground*.12);
  for (const [_side, position, ankleId, toeId] of [['left',left,'0:8678','0:8679'],['right',right,'0:8676','0:8677']]) {
    key(ankleId,'x',position.x); key(ankleId,'y',position.y);
    key(toeId,'x',position.x+18.398895*Math.cos(position.angle));
    key(toeId,'y',position.y+18.398895*Math.sin(position.angle));
  }
  for (const [side, local, targetId, wristId, offset, direction] of [
    ['left',[72.553116,-29.056181],'0:8688','0:8689',[-7.3413696,-12.084412],-1],
    ['right',[73.707306,24.940758],'0:8684','0:8686',[5.5000916,-12.551483],1],
  ]) {
    const shoulder = [hipX+local[0]*Math.cos(angle)-local[1]*Math.sin(angle),hipY+local[0]*Math.sin(angle)+local[1]*Math.cos(angle)];
    const dx = direction*4.5*Math.cos(2*pi*phase)*swing + (side === 'right' ? 13.5 : -6.5)*(1-swing);
    const reach = 77.65 - .5*swing;
    const wrist = [shoulder[0]+dx,shoulder[1]+Math.sqrt(reach*reach-dx*dx)];
    const fingerDx = -offset[0]*(1-swing) + direction*2.5*Math.sin(2*pi*(phase-.05))*swing;
    const knuckle = [wrist[0]+fingerDx,wrist[1]+12.55];
    key(targetId,'x',knuckle[0]-aimX); key(targetId,'y',knuckle[1]-aimY);
    key(wristId,'x',wrist[0]-knuckle[0]); key(wristId,'y',wrist[1]-knuckle[1]);
  }
  for (const id of hidden) key(id,'opacity',0);
  key('0:9545','opacity',1); key('0:8177','opacity',1); key('0:8243','opacity',1);
  key('0:8687','invertDirection',true);
  p.swing=swing;p.phase=phase;
  return p;
}
const cycle = elapsed => {
  const phase = entryPhase+elapsed;
  return pose({phase,hipY:257.8+1.6*Math.cos(4*pi*phase),hipX:245.96237-2.4*Math.sin(2*pi*phase),aimX:246-1.3*Math.sin(2*pi*(phase-.04)),headX:246.28807068-.6*Math.sin(2*pi*(phase-.08)),left:foot(phase,'left'),right:foot(phase+.5,'right'),swing:1,ground:-112*elapsed});
};
const idle = t => pose({ hipY:255.1+.15*(1-Math.cos(2*pi*t/2)) });
const startEnd = cycle(0);
const rest = idle(0);
const cycleDerivative=t=>{const h=.00001,a=cycle(t-h),b=cycle(t+h);return new Map([...a].map(([key,value])=>[key,typeof value==='boolean'?0:(b.get(key)-value)/(2*h)]));};
function easedMap(a,b,time,duration,startVelocity,endVelocity){
  const u=Math.max(0,Math.min(1,time/duration)),p=new Map();
  for(const[key,value]of a){const end=b.get(key);p.set(key,typeof value==='boolean'?(u<.5?value:end):(2*u**3-3*u*u+1)*value+(u**3-2*u*u+u)*duration*(startVelocity?.get(key)||0)+(-2*u**3+3*u*u)*end+(u**3-u*u)*duration*(endVelocity?.get(key)||0));}
  p.swing=(a.swing||0)+((b.swing||0)-(a.swing||0))*smooth(u);p.phase=a.swing?a.phase:b.phase;return p;
}
const entryVelocity=cycleDerivative(0),closingVelocity=cycleDerivative(.2);
const start = t => {
  const u = smooth(t/.3), p = easedMap(rest,startEnd,t,.3,undefined,entryVelocity);
  const planted = restFoot('right'); planted.x -= .5*velocity/.3*t*t;
  p.set('0:8676|x',planted.x);p.set('0:8676|y',planted.y);
  p.set('0:8677|x',planted.x+18.398895);p.set('0:8677|y',planted.y);
  // The first swing clears the original trouser hem without lifting the thigh.
  const near={x:p.get('0:8678|x'),y:p.get('0:8678|y')-8*Math.sin(pi*u),angle:foot(entryPhase,'left').angle*u};
  p.set('0:8678|x',near.x);p.set('0:8678|y',near.y);
  p.set('0:8679|x',near.x+18.398895*Math.cos(near.angle));p.set('0:8679|y',near.y+18.398895*Math.sin(near.angle));
  const ground=16.8-.5*velocity/.3*t*t;p.set('0:45003|x',ground*.18);p.set('0:45003|y',ground*.12);
  return p;
};
const stop = t => {
  if (t <= .2) return cycle(t);
  const time=t-.2,u=smooth(time/.3),p=easedMap(cycle(.2),rest,time,.3,closingVelocity);
  const support=foot(entryPhase+.2,'left');support.x-=velocity*(time-time*time/(2*.3));support.angle=0;support.y=floor-heel[1];
  p.set('0:8678|x',support.x);p.set('0:8678|y',support.y);
  p.set('0:8679|x',support.x+18.398895);p.set('0:8679|y',support.y);
  const closing={x:p.get('0:8676|x'),y:p.get('0:8676|y')-14*Math.sin(pi*u),angle:foot(entryPhase+.7,'right').angle*(1-u)};
  p.set('0:8676|x',closing.x);p.set('0:8676|y',closing.y);
  p.set('0:8677|x',closing.x+18.398895*Math.cos(closing.angle));p.set('0:8677|y',closing.y+18.398895*Math.sin(closing.angle));
  const ground=-22.4-velocity*(time-time*time/(2*.3));p.set('0:45003|x',ground*.18);p.set('0:45003|y',ground*.12);
  return p;
};

// Retain the original greeting's hand/mouth drawings and pose vocabulary, keep
// two waves, and add a supported preparation and staggered upper-body response.
const originalHello=all.find(node=>node.tagName==='LinearAnimation'&&node.getAttribute('name')==='Hello');
const originalTracks=new Map();
for(const target of children(originalHello))for(const property of children(target))originalTracks.set(target.getAttribute('objectId')+'|'+property.getAttribute('property'),children(property).map(key=>({frame:Number(key.getAttribute('frame')||0),value:Number(key.getAttribute('value')||0)})));
const mapFrames=[[0,75],[18,95],[28,109],[40,122],[50,135],[62,148],[63,200],[82,216],[90,219]];
const originalTime=f=>{let i=0;while(i<mapFrames.length-2&&mapFrames[i+1][0]<f)i++;const[a,b]=[mapFrames[i],mapFrames[i+1]];return a[1]+(b[1]-a[1])*(f-a[0])/(b[0]-a[0]);};
function originalValue(id,property,time,fallback=0) {
  const keys=originalTracks.get(id+'|'+property);if(!keys)return fallback;
  if(time<=keys[0].frame)return keys[0].value;if(time>=keys.at(-1).frame)return keys.at(-1).value;
  let i=0;while(keys[i+1].frame<time)i++;
  const u=smooth((time-keys[i].frame)/(keys[i+1].frame-keys[i].frame));
  return keys[i].value+(keys[i+1].value-keys[i].value)*u;
}
function hello(t) {
  const f=t*60,time=originalTime(f),intent=spline([[0,0],[8,.2],[22,1],[57,.9],[78,.15],[90,0]],f);
  const delayed=spline([[0,0],[12,0],[28,1],[62,.85],[83,.1],[90,0]],f);
  const p=pose({hipX:245.96237-1.1*intent,hipY:255.1+.5*intent,aimX:246+1.5*intent,headX:246.28807068+1.15*delayed});
  const aimX=p.get('0:8674|x'),aimY=p.get('0:8674|y');
  p.set('0:8684|x',246+originalValue('0:8684','x',time)-aimX-.3*intent);
  p.set('0:8684|y',240.88347+originalValue('0:8684','y',time)-aimY);
  p.set('0:8686|x',originalValue('0:8686','x',time));p.set('0:8686|y',originalValue('0:8686','y',time));
  for(const [id,property] of [['0:8177','opacity'],['0:9050','opacity'],['0:9179','opacity'],['0:8243','opacity']])p.set(id+'|'+property,originalValue(id,property,time));
  p.set('0:8687|invertDirection',true);
  p.set('0:9050|scaleX',1);
  // 肘与腕以连续姿态抬起。IK 仅在静止首尾平顺接管，避免伸直点翻肘。
  // Continuous elbow/wrist poses lift the arm; IK blends only at the still endpoints.
  const shoulderLift = smooth((f - 4) / 20) * (1 - smooth((f - 62) / 22));
  const elbowLift = smooth((f - 6) / 16) * (1 - smooth((f - 64) / 20));
  const wave = frame => Math.sin(2 * pi * (frame - 26) / 18) * smooth((frame - 24) / 4) * (1 - smooth((frame - 60) / 4));
  p.greetingArm = {
    upper: 1.396 - .6 * shoulderLift,
    lower: -2.36 * elbowLift + .05 * wave(f),
    wrist: .59 - .09 * elbowLift + .15 * wave(f - 2),
    ik: 1 - smooth(f / 6) + smooth((f - 84) / 6),
  };
  for (const id of ['0:8684', '0:8686']) for (const property of ['x', 'y']) p.set(id + '|' + property, rest.get(id + '|' + property));
  const settling=smooth((f-82)/8);for(const[key,value]of rest)if(p.has(key)){const current=p.get(key);p.set(key,typeof value==='boolean'?(settling<.5?current:value):current+(value-current)*settling);}
  return p;
}

for(const child of children(board))if(['LinearAnimation','StateMachine'].includes(child.tagName))board.removeChild(child);
const animationIds={Idle:'0:40001',Hello:'0:40002','Walk Start':'0:40003',Walk:'0:40004','Walk Stop':'0:40005'};
// The illustration is frontal / slightly three-quarter, so sagittal flexion
// goes into depth. Project each actual source segment, including its clothing,
// rather than bending a side-view stick rig across the image plane.
const yaw=.18,pitch=.12,cp=Math.sqrt(1-pitch*pitch);
const projectedY=(y,z=0)=>floor+(y-floor)*cp+z*pitch;
// A clipped, sparse floor texture gives the following camera a ground reference.
const clip=make('Shape',{x:250,y:405,id:'0:45001'},board);make('Rectangle',{width:150,height:28},clip);
const groundNode=make('Node',{name:'Ground reference',opacity:.15},board);
board.insertBefore(clip,ids.get('0:8667'));board.insertBefore(groundNode,ids.get('0:8667'));
make('ClippingShape',{sourceId:'0:45001',isVisible:true},groundNode);
const groundTrack=make('Node',{name:'Camera ground',id:'0:45003'},groundNode);ids.set('0:45003',groundTrack);
for(const lateral of[-70,-35,0,35,70])for(let depth=-10;depth<=10;depth++){
  const mark=make('Shape',{x:246+lateral+depth*56*yaw,y:397+depth*56*pitch},groundTrack);
  make('Rectangle',{width:2.1,height:.65},mark);const fill=make('Fill',{},mark);make('SolidColor',{colorValue:'FF623A33'},fill);
}
const front=ids.get('0:9520');
set('0:9520',{x:-4.2732697,y:-5.811718,rotation:.054179354,opacity:1});
let cloneCounter=43000;
const farFront=front.cloneNode(true);
for(const element of [farFront,...farFront.getElementsByTagName('*')])if(element.hasAttribute('id')){element.setAttribute('id','0:'+cloneCounter++);ids.set(element.getAttribute('id'),element);}
farFront.setAttribute('name','Far front shoe');farFront.setAttribute('x','4.2732697');farFront.setAttribute('rotation','-.054179354');farFront.setAttribute('scaleX','-1');
ids.get('0:8670').insertBefore(farFront,ids.get('0:8683'));
const footPaths=[front,farFront].map(node=>[...node.getElementsByTagName('PointsPath')][0]);
const footVertices=footPaths.map(path=>children(path).map(node=>({id:node.getAttribute('id'),y:Number(node.getAttribute('y')),inRotation:Number(node.getAttribute('inRotation')||0),inDistance:Number(node.getAttribute('inDistance')||0),outRotation:Number(node.getAttribute('outRotation')||0),outDistance:Number(node.getAttribute('outDistance')||0)})));
for(const[boneId,id]of[['0:8673','0:47001'],['0:8670','0:47002']]){
  const contact=make('Shape',{name:'Heel contact',id},ids.get(boneId));ids.set(id,contact);ids.get(boneId).insertBefore(contact,ids.get(boneId).firstChild);
  make('Ellipse',{width:9,height:3},contact);const fill=make('Fill',{},contact);make('SolidColor',{colorValue:'FF403433'},fill);
}
const multiply=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const matrix=(angle,sx=1,sy=1)=>[Math.cos(angle)*sx,-Math.sin(angle)*sy,Math.sin(angle)*sx,Math.cos(angle)*sy];
const transform=(m,v)=>[m[0]*v[0]+m[1]*v[1],m[2]*v[0]+m[3]*v[1]];
const inverse=m=>{const det=m[0]*m[3]-m[1]*m[2];return[m[3]/det,-m[1]/det,-m[2]/det,m[0]/det];};
function projectPose(physical) {
  const p=new Map(physical),put=(id,property,value)=>p.set(id+'|'+property,value);
  const hipX=physical.get('0:8667|x'),hipY=physical.get('0:8667|y'),aimX=physical.get('0:8674|x'),aimY=physical.get('0:8674|y');
  const bodyAngle=Math.atan2(projectedY(aimY)-projectedY(hipY),aimX-hipX);
  put('0:8667','y',projectedY(hipY));put('0:8674','y',projectedY(aimY));
  put('0:8692','y',projectedY(aimY+physical.get('0:8692|y'))-projectedY(aimY));
  for(const id of ['0:8688','0:8684']){
    const knuckleY=aimY+physical.get(id+'|y');put(id,'y',projectedY(knuckleY)-projectedY(aimY));
    const wristId=id==='0:8688'?'0:8689':'0:8686';put(wristId,'y',physical.get(wristId+'|y')*cp);
  }
  const armSwing=physical.swing||0,armPhase=physical.phase||0;
  for(const[_side,upperId,lowerId,handId,_local,upperAcross,lowerAcross,handAcross,direction,constraints]of[
    ['left','0:8663','0:8664','0:8665',[72.553116,-29.056181],-6.5,-2.5,5,-1,['0:8691','0:8690']],
    ['right','0:8660','0:8661','0:8662',[73.707306,24.940758],8.5,3.5,-5,1,['0:8687','0:8685']],
  ]){
    const swingAngle=direction*.29*Math.cos(2*pi*(armPhase-.045)),forearmAngle=swingAngle+.16;
    const projected=(length,across,angle)=>{const sagittal=Math.sqrt(length*length-across*across);return[across+sagittal*Math.sin(angle)*yaw,sagittal*Math.cos(angle)*cp+sagittal*Math.sin(angle)*pitch];};
    const v1=projected(41.311974,upperAcross,swingAngle),v2=projected(36.876095,lowerAcross,forearmAngle);
    const angle1=Math.atan2(v1[1],v1[0]),scale1=Math.hypot(...v1)/41.311974,m1=matrix(angle1,scale1);
    const local2=transform(inverse(m1),v2),angle2=Math.atan2(local2[1],local2[0]),scale2=Math.hypot(...local2)/36.876095,m2=multiply(m1,matrix(angle2,scale2));
    const hand=transform(inverse(m2),projected(13.806261,handAcross,forearmAngle-.08));
    put(upperId,'rotation',angle1-bodyAngle);put(upperId,'scaleX',scale1);put(upperId,'scaleY',1);
    put(lowerId,'rotation',angle2);put(lowerId,'scaleX',scale2);put(lowerId,'scaleY',1);
    put(handId,'rotation',Math.atan2(hand[1],hand[0]));put(handId,'scaleX',Math.hypot(...hand)/13.806261);put(handId,'scaleY',1);
    for(const id of constraints)put(id,'strength',1-armSwing);
  }
  for(const[side,rootId,shinId,footId,ankleId,toeId,rootLocal,vertices]of[
    ['left','0:8671','0:8672','0:8673','0:8678','0:8679',[-.21504188,-12.563495],footVertices[0]],
    ['right','0:8668','0:8669','0:8670','0:8676','0:8677',[-.14080094,13.436399],footVertices[1]],
  ]){
    const local=transform(matrix(bodyAngle),rootLocal),physicalHipY=hipY+local[1];
    const z=physical.get(ankleId+'|x')-hip[side],dy=physical.get(ankleId+'|y')-physicalHipY;
    const l1=64.595184,l2=72.739838,r=Math.max(.01,Math.min(l1+l2-.0001,Math.hypot(z,dy)));
    const a=(l1*l1-l2*l2+r*r)/(2*r),height=Math.sqrt(Math.max(0,l1*l1-a*a));
    const kneeZ=a*z/r+height*dy/r,kneeY=a*dy/r-height*z/r;
    const actualHip=[hipX+local[0],projectedY(hipY)+local[1]];
    const ankle=[hip[side]+z*yaw,projectedY(physical.get(ankleId+'|y'),z)];
    const lateralCorrection=ankle[0]-(actualHip[0]+z*yaw);
    const knee=[actualHip[0]+kneeZ*yaw+lateralCorrection*.48,projectedY(physicalHipY+kneeY,kneeZ)];
    const v1=[knee[0]-actualHip[0],knee[1]-actualHip[1]],v2=[ankle[0]-knee[0],ankle[1]-knee[1]];
    const angle1=Math.atan2(v1[1],v1[0]),scale1=Math.hypot(...v1)/l1,m1=matrix(angle1,scale1);
    const local2=transform(inverse(m1),v2),angle2=Math.atan2(local2[1],local2[0]),scale2=Math.hypot(...local2)/l2;
    const m2=multiply(m1,matrix(angle2,scale2)),forward=transform(inverse(m2),[1,0]);
    const footAngle=Math.atan2(forward[1],forward[0]),footScaleX=Math.hypot(...forward),up=transform(m2,[-Math.sin(footAngle),Math.cos(footAngle)]);
    put(rootId,'rotation',angle1-bodyAngle);put(rootId,'scaleX',scale1);put(rootId,'scaleY',1);
    put(shinId,'rotation',angle2);put(shinId,'scaleX',scale2);put(shinId,'scaleY',1);
    put(footId,'rotation',footAngle);put(footId,'scaleX',footScaleX);put(footId,'scaleY',1/Math.hypot(...up));
    const angle=Math.atan2(physical.get(toeId+'|y')-physical.get(ankleId+'|y'),physical.get(toeId+'|x')-physical.get(ankleId+'|x'));
    const rotatedY=toe[0]*Math.sin(angle)+toe[1]*Math.cos(angle),rotatedZ=toe[0]*Math.cos(angle)-toe[1]*Math.sin(angle);
    const flatOffset=toe[1]*cp+toe[0]*pitch;
    const extension=rotatedY*cp+rotatedZ*pitch-flatOffset,stretch=1+extension/14.2;
    const heelY=heel[0]*Math.sin(angle)+heel[1]*Math.cos(angle),heelZ=heel[0]*Math.cos(angle)-heel[1]*Math.sin(angle);
    put(side==='left'?'0:47001':'0:47002','y',heelY*cp+heelZ*pitch-1.5);
    for(const vertex of vertices){
      put(vertex.id,'y',-6.15+(vertex.y+6.15)*stretch);
      for(const direction of ['in','out'])if(vertex[direction+'Distance']){
        const rotation=vertex[direction+'Rotation'],distance=vertex[direction+'Distance'];
        const dx=Math.cos(rotation)*distance,dy=Math.sin(rotation)*distance*stretch;
        put(vertex.id,direction+'Rotation',Math.atan2(dy,dx));put(vertex.id,direction+'Distance',Math.hypot(dx,dy));
      }
    }
    put(ankleId,'x',ankle[0]);put(ankleId,'y',ankle[1]);put(toeId,'x',ankle[0]+18.398895);put(toeId,'y',ankle[1]);
  }
  for(const id of ['0:8680','0:8682','0:8681','0:8683'])put(id,'strength',0);
  put('0:9545','opacity',0);put('0:8576','opacity',0);put('0:9520','opacity',1);
  if (physical.greetingArm) {
    const arm = physical.greetingArm;
    put('0:8660', 'rotation', arm.upper - bodyAngle);
    put('0:8661', 'rotation', arm.lower);
    put('0:8662', 'rotation', arm.wrist);
    put('0:8687', 'strength', arm.ik);
    put('0:8685', 'strength', arm.ik);
  }
  return p;
}
function animation(name,frames,sampler,loop=false) {
  const node=make('LinearAnimation',{name,id:animationIds[name],duration:frames,fps:60,loopValue:loop?'loop':'oneShot'},board);
  const poses=Array.from({length:frames+1},(_,frame)=>projectPose(sampler(frame/60)));
  for(const key of poses[0].keys()) {
    const[id,property]=key.split('|');const values=poses.map(p=>p.get(key));
    let target=children(node).find(n=>n.getAttribute('objectId')===id);target??=make('KeyedObject',{objectId:id},node);
    const track=make('KeyedProperty',{property},target);
    const constant=values.every(value=>value===values[0]);
    const retained=new Set([0]);
    if(!constant&&typeof values[0]==='boolean'){for(let i=1;i<values.length;i++)if(values[i]!==values[i-1])retained.add(i);}
    else if(!constant){
      const tolerance=property==='rotation'||property.endsWith('Rotation')?.0002:property.startsWith('scale')?.0004:property==='opacity'?.001:.02;
      retained.add(values.length-1);
      const reduce=(first,last)=>{let largest=tolerance,index=-1;for(let i=first+1;i<last;i++){const expected=values[first]+(values[last]-values[first])*(i-first)/(last-first),error=Math.abs(values[i]-expected);if(error>largest){largest=error;index=i;}}if(index>=0){retained.add(index);reduce(first,index);reduce(index,last);}};
      reduce(0,values.length-1);
    }
    for(const frame of [...retained].sort((a,b)=>a-b))make(typeof values[frame]==='boolean'?'KeyFrameBool':'KeyFrameDouble',{frame,value:typeof values[frame]==='boolean'?String(values[frame]):Number(values[frame].toFixed(6)),interpolationType:'linear'},track);
  }
}
animation('Idle',120,idle,true);animation('Hello',90,hello);animation('Walk Start',18,start);animation('Walk',60,cycle,true);animation('Walk Stop',30,stop);
const sm=make('StateMachine',{name:'State Machine 1',id:'0:10181'},board);
make('StateMachineTrigger',{name:'Hello',id:'0:41001'},sm);make('StateMachineTrigger',{name:'Walk',id:'0:41002'},sm);make('StateMachineBool',{name:'Loop',id:'0:41003'},sm);
const layer=make('StateMachineLayer',{name:'Movement',id:'0:41004'},sm);make('AnyState',{x:-180,y:-180},layer);make('ExitState',{x:900,y:-180},layer);
const entry=make('EntryState',{x:-180,y:100},layer);make('StateTransition',{stateToId:'0:42001'},entry);
const states={};let stateId=42001;
for(const name of Object.keys(animationIds)){
  states[name]=make('AnimationState',{animationId:animationIds[name],id:'0:'+stateId,x:(stateId-42001)*180,y:100},layer);
  stateId++;
}
function transition(from,to,attributes={},condition) {const tr=make('StateTransition',{stateToId:states[to].getAttribute('id'),...attributes},states[from]);if(condition)make(condition[0],condition[1],tr);}
transition('Idle','Hello',{duration:80},['TransitionTriggerCondition',{inputId:'0:41001'}]);
transition('Idle','Walk Start',{},['TransitionTriggerCondition',{inputId:'0:41002'}]);
const exit={enableExitTime:true,exitTimeIsPercetange:true,exitTime:100};
transition('Hello','Idle',exit);transition('Walk Start','Walk',exit);
transition('Walk','Walk Stop',exit,['TransitionBoolCondition',{inputId:'0:41003',opValue:'notEqual'}]);
transition('Walk Stop','Idle',exit);
// Idle drawing values also become the artboard's stable design pose.
for(const[key,value]of projectPose(rest)){const[id,property]=key.split('|');set(id,{[property]:value});}
const xml=new XMLSerializer().serializeToString(doc).replace(/>\s*</g,'>\n<');let depth=0;
fs.writeFileSync(`${project}/scene.rml`,xml.split('\n').map(line=>{if(line.startsWith('</'))depth--;const result='  '.repeat(Math.max(0,depth))+line;if(!line.startsWith('</')&&!line.endsWith('/>'))depth++;return result;}).join('\n')+'\n');
fs.writeFileSync(`${project}/authoring-metrics.json`,JSON.stringify({floor,velocity,entryPhase,frames:{idle:120,wave:90,start:18,walk:60,stop:30},source:'Raihan_DesignPX',noRuntimeScripts:true},null,2));
console.log('Authored native pose tracks on the original full-character rig');

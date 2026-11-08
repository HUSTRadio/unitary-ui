import fs from 'node:fs';
import {createHash} from 'node:crypto';

// Opacity transitions around an unchanged, continuously advancing native gait.
// There is no authored standing pose or physical startup/stopping movement.
const directory = process.argv[2] || 'src/vendor/hitu/characters/haider-walk';
const sourceFile = process.argv[5] || 'walk-native.json';
const bytes = fs.readFileSync(`${directory}/${sourceFile}`);
const source = JSON.parse(bytes);
const fade = Math.round(source.fr * 0.16), cycle = source.op - source.ip;
const loopEnd = fade + cycle, end = loopEnd + fade, tail = 15;
const linear = {i:{x:[1],y:[1]},o:{x:[0],y:[0]}};
const time = [];
for (let frame = 0; frame <= end + tail; frame += cycle) {
  if (frame) time.push({t:frame-.0001,s:[(source.op-.0001)/source.fr],...linear});
  time.push({t:frame,s:[source.ip/source.fr],...linear});
}
time.push({t:end+tail,s:[(source.ip+(end+tail)%cycle)/source.fr]});
const data = {
  v:source.v,fr:source.fr,ip:0,op:end+tail,w:source.w,h:source.h,nm:process.argv[3] || 'Haider continuous walk with fades',ddd:0,
  assets:[...(source.assets || []),{id:'native-cycle',layers:source.layers}],
  layers:[{ddd:0,ind:1,ty:0,nm:'Original gait · opacity only',refId:'native-cycle',
    w:source.w,h:source.h,ks:{o:{a:0,k:100},r:{a:0,k:0},p:{a:0,k:[0,0,0]},a:{a:0,k:[0,0,0]},s:{a:0,k:[100,100,100]}},
    tm:{a:1,k:time},ip:0,op:end+tail,st:0,bm:0}],
  markers:[{cm:'start',tm:0,dr:fade},{cm:'loop',tm:fade,dr:cycle},
    {cm:'stop',tm:loopEnd,dr:fade},{cm:'rest',tm:end,dr:tail},{cm:'poster',tm:fade,dr:1}],
};
const evidence = {
  sourceSha256:createHash('sha256').update(bytes).digest('hex'),fps:source.fr,
  fadeInFrames:fade,cycleFrames:cycle,fadeOutFrames:fade,completedAt:end,posterAt:fade,
  motion:sourceFile === 'walk-native.json'
    ? 'Original layers unchanged; native time advances through both fades and the complete loop'
    : 'Haider-referenced casual gait advances through both fades and the complete loop',
  boundaries:'start/stop markers drive final-canvas opacity only; internal artwork stays opaque; completion hides the canvas',
  naturalStanding:false,
};
fs.writeFileSync(`${directory}/${process.argv[4] || 'walk-sequence.json'}`,JSON.stringify(data));
fs.writeFileSync(`${directory}/authoring.json`,JSON.stringify(evidence,null,2)+'\n');
console.log(JSON.stringify(evidence));

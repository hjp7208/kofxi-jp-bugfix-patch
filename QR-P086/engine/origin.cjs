// Integrated QR recipe. CC BY-NC-SA 4.0. See LICENSE and NOTICE.md.
// References use EE virtual addresses. The original disc and ATG table
// are read by the offline driver, never from a running emulator.
'use strict';
const assert=require('node:assert/strict'),{ELF}=require('./io.cjs');
const bias=ELF-0xfff00;
const jumps=new Set([0x33a8d0,0x3a754c,0x3ac04c,0x3af12c,0x3af510]);
const dataRefs=new Set([0x3a7404,0x3a744c,0x3a7584,0x3a76cc]);
const move=0x3400;
// Japanese disc refs: destination word -> [original word, byte-lane mask].
// Always use the original file, even when a source also has its own edit.
const originalWords=new Map([
  [0x3a3044,[0x15e418,0xf]], [0x3a39bc,[0x1312e4,0xd]],
  [0x3a39c4,[0x1312e8,0xf]], [0x3a3c5c,[0x1357a0,0xd]],
  [0x3a3cc0,[0x137894,0xe]], [0x3a3dc4,[0x13a868,0xf]],
  [0x3a3dcc,[0x13a86c,0xe]], [0x328310,[0x32830c,0x5]],
  [0x3a3ffc,[0x328310,0xd]]
]);
function reference(at){
  const pc=at-bias;
  const lane=pc&3,ref=originalWords.get(pc-lane);
  if(ref&&(ref[1]&(1<<lane)))return bias+ref[0]+lane;
  if(pc>=0x3a3520&&pc<0x3a3528)return bias+0x30d750+pc-0x3a3520;
  for(const to of [0x3a33a8,0x3a3858])
    if(pc>=to&&pc<to+4)return bias+0x19dd5c+pc-to;
  if(pc>=0x3ae500&&pc<0x3ae55c)return 'sprite';
  if(pc>=0x3b3360&&pc<0x3b3388)return 'positions';
  if((pc&3)===1&&(jumps.has(pc-1)||dataRefs.has(pc-1)))return 'relocate';
  if(pc>=0x3b3300&&pc<0x3b3360)return 'direction';
  if(pc>=0x3ae580&&pc<0x3ae5e8)return 'tiles';
  return null;
}
function byteAt(table,pc){
  const byte=table.get(pc+bias);
  assert(Number.isInteger(byte)&&byte>=0&&byte<=255,'Missing upstream byte');
  return byte;
}
function relocate(table,site){
  const b=Buffer.alloc(4);
  for(let i=0;i<4;i++)b[i]=byteAt(table,site+i);
  const original=b.readUInt32LE();
  let adjusted;
  if(jumps.has(site)){
    assert([2,3].includes(original>>>26),'Unexpected jump opcode');
    assert([0x3a4000,0x3a4040,0x3a4180].includes((original&0x3ffffff)*4));
    adjusted=original+move/4;
  }else{
    assert(dataRefs.has(site)&&[0x4400,0x4401].includes(original&65535));
    assert([9,40].includes(original>>>26),'Unexpected data opcode');
    adjusted=original+move;
  }
  assert.equal(((original^adjusted)&0xffff00ff)>>>0,0,'Nonlocal relocation');
  return (adjusted>>>8)&255;
}
function derive(table,at,kind){
  assert.equal(reference(at),kind,'Reference outside assigned range');
  const pc=at-bias;
  switch(kind){
    case 'sprite': return byteAt(table,0x3ae780+(pc-0x3ae500));
    case 'positions': return byteAt(table,0x3afb00+(pc-0x3b3360));
    case 'relocate': return relocate(table,pc-1);
    case 'direction': {
      const idx=pc-0x3b3300,last=idx>>4,dir=idx&15,down=dir&4;
      if(dir&2)return down?4:3;
      if(dir&8)return down?1:2;
      if(dir&1)return 0;
      return down?5:last;
    }
    case 'tiles': {
      const idx=pc-0x3ae580,tile=idx>>2;
      const coord=224+16*((idx&2)?tile>>1:tile%2);
      return (coord>>>((idx&1)*8))&255;
    }
    default: throw Error('Unknown derivation');
  }
}
module.exports={reference,derive};

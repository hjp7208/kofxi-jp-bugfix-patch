// Integrated QR recipe source. CC BY-NC-SA 4.0. Retain the accompanying notices.
// Symbolic reconstruction of six VS links for the Japanese SLPS-25660 release.
// Addresses below are EE virtual addresses. No filesystem access or game data.
// The caller must verify the original image and the entire final patch separately.
'use strict';
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const sha=b=>createHash('sha256').update(b).digest('hex');
const symbols=Object.freeze({
  layout_result:0x3a5500,
  rematch_present:0x3a3e00,
  rematch_settle:0x3a3ed0,
  order_intro_duration:0x3a3f48
});
const scene=Object.freeze({member:0x301,order:0x302});
const reg=Object.freeze({zero:0,t0:8});
const J=2,JAL=3,ADDIU=9;
function branch(pc,opcode,symbol){
  const target=symbols[symbol];
  assert(Number.isSafeInteger(target)&&target%4===0&&target>=0&&target<2**32);
  assert.equal((pc+4)>>>28,target>>>28);
  return ((opcode<<26)|((target>>>2)&0x3ffffff))>>>0;
}
function addiu(rt,rs,imm){
  assert(Number.isInteger(imm)&&imm>=-32768&&imm<=32767);
  return ((ADDIU<<26)|(reg[rs]<<21)|(reg[rt]<<16)|(imm&65535))>>>0;
}
// Each source line generates one word. The final delay slot uses the original
// duration load from the *unmodified* input, before either site is replaced.
const links=[
  [0x19dd5c, 'layout_result',       'jal'],
  [0x1a1a6c, 'rematch_present',     'jal'],
  [0x131b3c, 'rematch_settle',      'jal', 'member'],
  [0x139b74, 'rematch_settle',      'jal', 'order'],
  [0x139c1c, 'rematch_settle',      'jal', 'order'],
  [0x32830c, 'order_intro_duration','j',   'original-load']
];
// Pairs of input and result SHA-256 digests. Only the first word of the
// result transition belongs here. Its other five words have separate sources.
const settleInput='35ca16ec077c878e2538815579c3c6fa4be147bc6a381fa6dd783795fe645665';
const orderOutput='5297de9eb706f3e53f6a37ff6f2691d93356572ccb40a7c4a730bfc5fd985fe9';
const pins=new Map([
  [0x19dd5c,['e119ae699eb09401daff4121aaf98c3143f2b610f08b948fc53c6dd14c877192',
             '183ec48757ede06b839a1e63f3a64249856fd6dcfb30b26c20d2a84fdcb5e136']],
  [0x1a1a6c,['df4f6eb601dcee2725105fe3abf06674b241ad11f6941aa214566d9b8c263148',
             'b6949c36f1f215608038ca9391e6f5489017df011bfcc602ec4fa60af70460ce']],
  [0x131b3c,[settleInput,'8d7e893e2b2dce7edf0ef6899bd36727c487ad3f61681e28c6a42365ce747b3e']],
  [0x139b74,[settleInput,orderOutput]],
  [0x139c1c,[settleInput,orderOutput]],
  [0x32830c,['c3d5d488dc092007a3cea1bfa0b14086a19c5ab028fe2a9db6c18d3c97cecf2c',
             'b48a5d494e852f2bf12abee44c6d2a0fec557550e8448e837c9451b082de6c0a']]
]);
function block(read,pc,size){
  const b=read(pc,size);
  assert(Buffer.isBuffer(b)&&b.length===size,'Incomplete VS block');
  return Buffer.from(b);
}
function build(readOriginal,readPatched){
  const result=new Map();
  for(const [pc,name,op,slot]of links){
    const len=slot?8:4;
    const before=block(readOriginal,pc,len);
    const [inHash,outHash]=pins.get(pc);
    assert.equal(sha(before),inHash,'VS source conflict at '+pc.toString(16));
    const after=Buffer.alloc(len);
    assert(op==='j'||op==='jal');
    after.writeUInt32LE(branch(pc,op==='j'?J:JAL,name),0);
    if(slot==='original-load'){
      // Keep the original instruction in the new branch delay slot.
      before.copy(after,4,0,4);
    }else if(slot){
      // addiu t0, zero, scene_id
      after.writeUInt32LE(addiu('t0','zero',scene[slot]),4);
    }
    assert.equal(sha(after),outHash,'VS link conflict at '+pc.toString(16));
    if(readPatched)assert(block(readPatched,pc,len).equals(after),'VS result conflict at '+pc.toString(16));
    for(let i=0;i<len;i++)if(before[i]!==after[i]){
      assert(!result.has(pc+i),'Overlapping VS links');
      result.set(pc+i,after[i]);
    }
  }
  assert.equal(result.size,36);
  assert(result.has(0x328310)&&result.has(0x328312));
  return result;
}
// Only the two differing bytes in this delay slot overlap the nine-site
// original-input reference set. Never count or write them twice.
function sourceOf(ee){
  return ee===0x328310||ee===0x328312 ? ee-4 : null;
}
function compile(readOriginal){
  return build(readOriginal,null);
}
function verify(readOriginal,readPatched){
  assert.equal(typeof readPatched,'function');
  build(readOriginal,readPatched);
  return true;
}
module.exports=Object.freeze({symbols,compile,verify,sourceOf});

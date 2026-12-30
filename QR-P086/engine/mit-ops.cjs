// Narrow offline applicator, adapted from the project's rematch-credits and JP
// character builders. See NOTICE.md. Never launches a game or accesses a network.
// MIT (2026 hjp7208), see LICENSE-MIT. Extracted without the output and file-management layer.
'use strict';
const assert=require('node:assert/strict'),{sha:digest,read}=require('./io.cjs');
module.exports=function changesFor(spec,src){
const changes=[],occupied=new Set();
for(const op of spec.operations){
 let data;
 if('xor' in op){
  assert(Number.isSafeInteger(op.length)&&op.length>0&&op.length<=0x100000);
  data=read(src,op.offset,op.length);
  const delta=require('node:zlib').inflateRawSync(Buffer.from(op.xor,'base64'),{maxOutputLength:op.length});
  assert.equal(delta.length,data.length);
  for(let i=0;i<data.length;i++)data[i]^=delta[i];
 }else if('source' in op){
  data=read(src,op.source,op.length);assert.equal(digest(data),op.sourceHash);
  for(const [p,v]of op.edits){assert(p>=0&&p<data.length);data[p]=v;}
  const insert=read(src,op.insertSource,op.insertLength);assert.equal(digest(insert),op.insertHash);
  data=Buffer.concat([data.subarray(0,op.insertAt),insert,data.subarray(op.insertAt)]);assert.equal(digest(data),op.afterHash);
 }else data=Buffer.from(op.hex,'hex');
 assert(op.offset>=0&&op.offset+data.length<=spec.inputSize);
 const before=read(src,op.offset,data.length);assert.equal(digest(before),op.beforeHash,'Wrong before bytes '+op.id);
 for(let i=0;i<data.length;i++){assert(!occupied.has(op.offset+i),'Overlapping operations');occupied.add(op.offset+i);}
 changes.push({id:op.id,start:op.offset,data,before});
}
return changes;
};

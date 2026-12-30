// Standalone offline application driver. MIT, see LICENSE-MIT.
// Adapted from the project's v0.3.3 applicator. The integrated recipe
// has separate terms. This program never launches a game or opens a socket.
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const io=require('./io.cjs'),changesFor=require('./mit-ops.cjs');
const recipeHash='805f3433ba7c27a800b1d20d8e274cd3431d43dd18de05c34d520e47b106e616';
const selectionHash='d809aeab6ad628b0954053b67f7971f218974f483f2a2cdcfdbb4eb6df9d4a5e';
const expectedElf='be4fe2d704e9503f66dcffafbac8a482fc3247ad1d565dac480c00a14b6e0c51';
const block=4*1024*1024;
let last=-1;
function meter(x){const n=Math.floor(x);if(process.env.KXI_GUI==='1'&&last!==n){last=n;console.log('P '+n)}}
function hashFile(fd,start=0,end=20){
  const h=crypto.createHash('sha256');
  for(let pos=0;pos<io.SIZE;pos+=block){meter(start+(end-start)*pos/io.SIZE);h.update(io.read(fd,pos,Math.min(block,io.SIZE-pos)));}
  return h.digest('hex');
}
function compare(fd,changes,dst){
  assert.equal(changes.length,962);
  const input=crypto.createHash('sha256'),output=crypto.createHash('sha256');
  const elf=crypto.createHash('sha256');
  let changed=0,visited=0;
  for(let pos=0;pos<io.SIZE;pos+=block){
    meter(dst===undefined?25+25*pos/io.SIZE:50+30*pos/io.SIZE);
    const end=Math.min(pos+block,io.SIZE),raw=io.read(fd,pos,end-pos),data=Buffer.from(raw);
    input.update(raw);
    for(const c of changes){
      const lo=Math.max(pos,c.start),hi=Math.min(end,c.start+c.data.length);
      if(lo>=hi)continue;
      const original=raw.subarray(lo-pos,hi-pos);
      assert(original.equals(c.before.subarray(lo-c.start,hi-c.start)));
      visited+=c.data.copy(data,lo-pos,lo-c.start,hi-c.start);
      for(let i=lo-pos;i<hi-pos;i++)if(raw[i]!==data[i])changed++;
    }
    output.update(data);
    const low=Math.max(pos,io.ELF),high=Math.min(end,io.ELF+io.LEN);
    if(high>low)elf.update(data.subarray(low-pos,high-pos));
    if(dst!==undefined){
      assert.equal(fs.writeSync(dst,data,0,data.length,pos),data.length);
      assert(io.read(dst,pos,data.length).equals(data));
    }
  }
  assert.equal(visited,changes.reduce((total,x)=>total+x.data.length,0));
  assert.equal(changed,364934);
  assert.equal(input.digest('hex'),io.original);
  assert.equal(output.digest('hex'),io.result);
  assert.equal(elf.digest('hex'),expectedElf);
  return {operations:changes.length,changedBytes:changed,bytesCompared:io.SIZE,outputHash:io.result,elf:expectedElf};
}
function run([mode,disc,dest,...extra]){
  assert(!extra.length && disc);
  assert((mode==='--verify'&&dest===undefined)||(mode==='--apply'&&dest));
  const out=dest&&io.local(dest);
  if(out)assert(!fs.existsSync(out)&&/\.iso$/i.test(out));
  const recipe=io.input(path.join(__dirname,'recipe.json'),recipeHash);
  const table=io.input(path.join(__dirname,'selective.json'),selectionHash);
  return io.checkedFile(disc,(src,n,stable)=>{
    assert.equal(n,io.SIZE);assert.equal(hashFile(src),io.original);stable();
    meter(20);
    const spec=require('./recipe.cjs').reconstruct(src,recipe,table);
    assert.equal(spec.inputHash,io.original);assert.equal(spec.inputSize,n);assert.equal(spec.outputHash,io.result);
    const changes=changesFor(spec,src);
    const report=compare(src,changes);stable();
    if(out){
      const dst=fs.openSync(out,'wx+');
      try{
        compare(src,changes,dst);fs.fsyncSync(dst);
        assert.equal(fs.fstatSync(dst).size,n);
        assert.equal(hashFile(dst,80,100),io.result);stable();
        const a=fs.fstatSync(dst,{bigint:true}),b=fs.lstatSync(out,{bigint:true});
        assert(b.isFile()&&a.ino===b.ino&&a.dev===b.dev&&a.size===b.size);
      }finally{fs.closeSync(dst)}
    }
    return {...report,patch:io.patchHash,mode,outputReread:!!out,gameExecuted:false};
  });
}
if(require.main===module){
  try{console.log(JSON.stringify(run(process.argv.slice(2))))}
  catch(err){
    const line=String(err.stack).match(/(?:apply|mit-ops|io|recipe|encode|atlas|composite|origin)\.cjs:\d+:\d+/)?.[0];
    console.error('Rejected',err.code||err.name,line||'input');
    console.error('Check trusted local inputs and versions. Never use an incomplete output.');
    process.exitCode=1;
  }
}
module.exports={recipeHash,selectionHash,run};

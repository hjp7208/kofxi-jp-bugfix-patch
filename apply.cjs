// Narrow offline applicator, adapted from the project's rematch-credits and JP
// character builders. See NOTICE.md. Never launches a game or accesses a network.
'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const spec=JSON.parse(fs.readFileSync(path.join(__dirname,'patch.json'),'utf8'));
assert(process.argv.length===4,'Usage: node apply.cjs original.iso NEW-output.iso');
const srcPath=fs.realpathSync(process.argv[2]),out=path.resolve(process.argv[3]),temp=out+'.building',report=out+'.json';
assert(out.toLowerCase()!==srcPath.toLowerCase(),'Never overwrite input');
for(const p of [out,temp,report])assert(!fs.existsSync(p),'Output exists: '+p);
const digest=b=>crypto.createHash('sha256').update(b).digest('hex');
function hash(p){const fd=fs.openSync(p,'r'),h=crypto.createHash('sha256'),b=Buffer.alloc(4<<20);try{let n;while((n=fs.readSync(fd,b,0,b.length,null)))h.update(b.subarray(0,n));}finally{fs.closeSync(fd);}return h.digest('hex');}
function read(fd,p,n){const b=Buffer.alloc(n);assert.equal(fs.readSync(fd,b,0,n,p),n);return b;}
assert.equal(fs.statSync(srcPath).size,spec.inputSize);assert.equal(hash(srcPath),spec.inputHash,'Wrong original ISO');
const src=fs.openSync(srcPath,'r'),changes=[],occupied=new Set();
for(const op of spec.operations){
 let data;
 if('source' in op){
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
fs.copyFileSync(srcPath,temp,fs.constants.COPYFILE_EXCL);const dst=fs.openSync(temp,'r+');
for(const c of changes){assert.equal(fs.writeSync(dst,c.data,0,c.data.length,c.start),c.data.length);assert(read(dst,c.start,c.data.length).equals(c.data));}
let compared=0,changed=0;const outHash=crypto.createHash('sha256'),inHash=crypto.createHash('sha256');
for(let pos=0;pos<spec.inputSize;pos+=4<<20){
 const n=Math.min(4<<20,spec.inputSize-pos),original=read(src,pos,n),expected=Buffer.from(original);inHash.update(original);
 for(const c of changes){const lo=Math.max(pos,c.start),hi=Math.min(pos+n,c.start+c.data.length);if(hi>lo)c.data.copy(expected,lo-pos,lo-c.start,hi-c.start);}
 const actual=read(dst,pos,n);assert(expected.equals(actual),'Unallowed full-file difference at '+pos);outHash.update(actual);
 if(!original.equals(actual))for(let i=0;i<n;i++)if(original[i]!==actual[i])changed++;
 compared+=n;
}
assert.equal(inHash.digest('hex'),spec.inputHash);assert.equal(fs.fstatSync(dst).size,spec.inputSize);
fs.closeSync(src);fs.closeSync(dst);
const outputHash=outHash.digest('hex');if(spec.outputHash)assert.equal(outputHash,spec.outputHash);
assert.equal(hash(srcPath),spec.inputHash,'Original changed during build');assert.equal(hash(temp),outputHash,'Output reread mismatch');
const result={inputHash:spec.inputHash,outputHash,bytesCompared:compared,changedBytes:changed,operations:changes.length,ids:spec.ids,gameExecuted:false,fullAllowlistPassed:true,outputReread:true,originalPreserved:true};
fs.renameSync(temp,out);fs.writeFileSync(report,JSON.stringify(result,null,2),{flag:'wx'});console.log(JSON.stringify(result));

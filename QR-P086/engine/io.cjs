// Independent offline applicator support. MIT, see LICENSE-MIT.
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const SIZE=2540208128,ELF=2516060160,LEN=3168728;
const original='3c8b0d6e986815a747755b8fac0b33c05244b66a6aec6c6f9a0e4c6eb8b0883b';
const result='61ee07c2e43b9fa9c31a6c922f4edba3fe486f0cc41ea6acc03322aa20cfe6c8';
const patchHash='38ef2510e6a5001f59770bfac67cef97a4deb2c67c47253d1223862d9549a97d';
const upstream='df495c16bf73bd4fdc241db16fb130d28f35e91efc120cda6bc107b92290afac';
function local(name){
  assert(typeof name==='string'&&name.length&&!/^[\\/]{2}/.test(name));
  const p=path.resolve(name);
  assert(!/^[\\/]{2}/.test(p));
  if(process.platform==='win32')assert(/^[a-z]:\\[^:]*$/i.test(p));
  for(let d=path.dirname(p);path.dirname(d)!==d;d=path.dirname(d))assert(fs.lstatSync(d).isDirectory());
  return p;
}
function read(fd,pos,n){
  assert(Number.isSafeInteger(pos)&&pos>=0&&Number.isSafeInteger(n)&&n>=0&&n<=8*1024*1024&&pos+n<=SIZE);
  const b=Buffer.alloc(n);
  for(let total=0;total<n;){
    const count=fs.readSync(fd,b,total,n-total,pos+total);
    assert(count>0);total+=count;
  }
  return b;
}
function checkedFile(file,fn){
  const p=local(file),start=fs.lstatSync(p,{bigint:true});
  assert(start.isFile());
  const fd=fs.openSync(p,'r');
  try{
    const check=()=>{
      for(const s of [fs.fstatSync(fd,{bigint:true}),fs.lstatSync(p,{bigint:true})]){
        assert(s.isFile());
        for(const k of ['dev','ino','size','mtimeNs','ctimeNs'])assert.equal(s[k],start[k]);
      }
    };
    check();
    const r=fn(fd,Number(start.size),check);
    check();return r;
  }finally{fs.closeSync(fd)}
}
function input(file,pin){
  return checkedFile(file,(fd,n)=>{
    const bytes=read(fd,0,n);assert.equal(sha(bytes),pin,'Unexpected input digest');
    return JSON.parse(bytes);
  });
}
module.exports={read,sha,local,checkedFile,input,SIZE,ELF,LEN,original,result,patchHash,upstream};

// Adapted for local QR reconstruction. See NOTICE.md and LICENSE.
const assert=require('node:assert/strict'),{read}=require('./io.cjs');
function entry(buf,i){return [buf.readUInt32LE(i+2)*2048,buf.readUInt32LE(i+10)]}
function file(fd,name){let dir=entry(read(fd,32768,2048),156);for(const part of name.split('/')){const b=read(fd,...dir);let found=false;for(let i=0;i<b.length;){if(!b[i]){i+=2048-i%2048;continue}if(b.toString('ascii',i+33,i+33+b[i+32]).split(';')[0]===part){dir=entry(b,i);found=true;break}i+=b[i]}assert(found,part)}return dir}
function expand(b){const out=Buffer.alloc(0x200000);let n=0;for(let i=0;i<b.length;){const c=b[i++];if(c<192)out[n++]=c;else if(c===192)return {data:out.subarray(0,n),used:i};else if(c===193)out[n++]=b[i++];else {const dist=b[i++];assert(dist>0 && dist<=n);for(let k=0;k<c-192;k++,n++)out[n]=out[n-dist]}assert(n<=out.length)}throw Error('Missing end marker')}
function atlas(fd,id){const [pos,size]=file(fd,'DATA/MENU/SPR'+id+'.GRC');const raw=read(fd,pos,Math.ceil(size/2048)*2048);return {pos,size,raw,...expand(raw)}}
module.exports={file,atlas,expand,read};

// Adapted for local QR reconstruction. See NOTICE.md and LICENSE.
const {atlas}=require('./atlas.cjs');
const assert=require('node:assert/strict');
module.exports=function compose(fd,data){
const source=atlas(fd,'03');
const composite=Buffer.from(data);
const pageSize=0x20400;
const page=composite.subarray(0,pageSize),icons=source.data.subarray(pageSize,2*pageSize);
function colorOffset(index){return 4*((index&231)|((index&8)<<1)|((index&16)>>1));}
function color(buf,index){return buf.readUInt32LE(colorOffset(index));}
const used=new Set(page.subarray(1024));
function mapped(index){
  const rgba=color(icons,index);
  for(let k=0;k<256;k++)if(color(page,k)===rgba){used.add(k);return k;}
  for(let k=1;k<256;k++)if(!used.has(k)){used.add(k);page.writeUInt32LE(rgba,colorOffset(k));return k;}
  throw Error('Insufficient free colors');
}

for(let tile=0;tile<26;tile++){
  const srcX=16*(tile<16?tile:tile-16),srcY=tile<16?128:400;
  const x=224+16*(tile%2),y=224+16*(tile>>1);

  for(let row=0;row<16;row++)for(let col=0;col<16;col++){
    const dest=1024+(row+y)*256+x+col,src=1024+(row+srcY)*256+srcX+col;
    assert.equal(page[dest],0);
    page[dest]=mapped(icons[src]);
  }
}
return composite;}

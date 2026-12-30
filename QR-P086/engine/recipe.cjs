// QR adaptation. CC BY-NC-SA 4.0. See LICENSE and NOTICE.md.
// Reconstruct in memory. No prebuilt game assets or online launcher.
'use strict';
const assert=require('node:assert/strict'),z=require('node:zlib');
const {reference,derive}=require('./origin.cjs');
const io=require('./io.cjs'),{file,atlas,expand}=require('./atlas.cjs');
// The integrated ATG selection is an adaptation. See LICENSE-ATG.txt.
// Read all source bytes from the local disc. Only changed positions carry replacement bytes.
function patchRange(original,range){
  assert.equal(io.sha(original),range.before,'Japanese range mismatch');
  const bytes=Buffer.from(original);
  let end=0,count=0;
  for(const pair of range.delta){
    assert.equal(pair.length,2);
    const [start,hex]=pair;
    assert(Number.isSafeInteger(start)&&start>=end);
    assert(typeof hex==='string'&&hex.length<=2*bytes.length&&/^(?:[0-9a-f]{2})+$/.test(hex));
    end=start+hex.length/2;
    assert(end<=bytes.length);
    const d=Buffer.from(hex,'hex');
    for(let i=0;i<d.length;i++){
      assert(d[i]!==original[start+i]);
      bytes[start+i]=d[i];
    }
    count+=d.length;
  }
  assert.equal(io.sha(bytes),range.after,'Selected change mismatch');
  return {bytes,count};
}
function index(fd,table){
  assert.equal(table.version,3);
  assert.equal(table.source,io.upstream);
  assert.deepEqual(file(fd,'SLPS_256.60'),[io.ELF,io.LEN]);
  const [uni,size]=file(fd,'DATA/PLA/000A.UNI');
  assert.equal(size,931168);
  const ranges=table.code.ranges;
  assert.equal(ranges.length,3613);
  const raw=Buffer.alloc(12825);
  let end=0,pos=0;
  for(const pair of ranges){
    assert.equal(pair.length,2);
    const [at,n]=pair;
    assert(Number.isSafeInteger(at)&&Number.isSafeInteger(n)&&at>=end&&n>0&&pos+n<=raw.length);
    end=at+n;
    assert((at>=io.ELF&&end<=io.ELF+io.LEN)||(at>=uni&&end<=uni+size));
    pos+=io.read(fd,at,n).copy(raw,pos);
  }
  assert.equal(pos,raw.length);
  const {bytes,count}=patchRange(raw,table.code);
  assert.equal(count,12821);
  const external=new Map();
  pos=0;
  for(const [at,n] of ranges)for(let j=0;j<n;j++)external.set(at+j,bytes[pos++]);
  assert.deepEqual(Object.keys(table.pages).sort(),['SPR00','SPR01','SPR02']);
  return {external,practice:table.pages};
}
function direct(fd,op,external,hooks){
  const data=io.read(fd,op.offset,op.size);
  assert.equal(io.sha(data),op.beforeHash);
  let last=0;
  for(const tuple of op.parts){
    const [i,t,v]=tuple;
    assert.equal(tuple.length,v===undefined?2:3);
    assert(Number.isSafeInteger(i)&&i>=last);
    if(typeof t==='string'){
      assert(/^(?:[0-9a-f]{2})+$/.test(t)&&v===undefined);
      last=i+t.length/2;assert(last<=data.length);
      for(let j=i;j<last;j++)assert.equal(reference(op.offset+j),null);
      data.write(t,i,'hex');
    }else{
      assert(Number.isSafeInteger(t)&&t>0);last=i+t;assert(last<=data.length);
      if(typeof v==='string'){
        for(let j=i;j<last;j++)data[j]=v==='vs'?hooks.get(op.offset+j-io.ELF+0xfff00):derive(external,op.offset+j,v);
      }else if(v!==undefined){
        assert(Number.isSafeInteger(v));
        for(let j=i;j<last;j++){
          const src=reference(op.offset+j);
          if(src!==null)assert.equal(src,v+j-i);
        }
        assert(v>=io.ELF&&v+t<=io.ELF+io.LEN);
        io.read(fd,v,t).copy(data,i);
      }else for(let j=i;j<last;j++){
        const x=external.get(op.offset+j);
        assert(Number.isInteger(x)&&x>=0&&x<=255);
        data[j]=x;
      }
    }
  }
  return {id:op.id,offset:op.offset,beforeHash:op.beforeHash,hex:data.toString('hex')};
}
function localGlyphs(io, atlas, fd) {
  const source = atlas(fd, '00').data;
  const stride = 0x20400;
  if (source.length !== 15 * stride ||
      io.sha(source) !== '02af6afc79be4ac685d832bf992a4b5255cd4bce860bd88decd4422db7581f9e')
    throw Error('Unexpected original SPR00');
  // SPR01 plane 1 x,y,width -> original SPR00 plane 5 x,y. Height 15.
  const regions = [
    [43,202,11,148,297], [57,202,10,69,137], [158,202,11,148,297],
    [172,202,13,64,233], [187,202,14,209,265], [183,270,13,64,233],
    [217,270,11,51,265]
  ];
  const refs = new Map();
  for (const [x,y,w,sx,sy] of regions) {
    if (x+w > 256 || sx+w > 256 || y+15 > 512 || sy+15 > 512)
      throw Error('Glyph bounds');
    for (let row=0; row<15; row++) {
      for (let col=0; col<w; col++) {
        const at = stride + 1024 + (y+row)*256 + x+col;
        if (refs.has(at)) throw Error('Overlapping glyphs');
        refs.set(at, source[5*stride + 1024 + (sy+row)*256 + sx+col]);
      }
    }
  }
  return refs;
}
function graphics(fd,op,practice){
  assert(/^SPR0[012]$/.test(op.id));
  const id=op.id.slice(3),page=atlas(fd,id),data=Buffer.from(page.data);
  assert.equal(page.pos,op.offset);assert.equal(page.size,op.length);
  const before=page.raw.subarray(0,page.size);
  assert.equal(io.sha(before),op.beforeHash);
  const entries=practice[op.id];
  const [count,span,changed]=id==='01'?[23,6269,3616]:[43,2275,2070];
  assert.equal(entries.length,count);
  let end=0,read=0,written=0,local=0;
  const refs=id==='01'?localGlyphs(io,atlas,fd):null;
  for(const entry of entries){
    const {at,n}=entry;
    assert(Number.isSafeInteger(at)&&Number.isSafeInteger(n)&&at>=end&&n>0);
    end=at+n;assert(end<=data.length);
    let changeEntry=entry;
    if (refs) {
      const delta=entry.delta.slice();
      let last=0;
      for (const span of entry.local) {
        assert.equal(span.length,2);
        const [start,length]=span;
        assert(Number.isSafeInteger(start)&&Number.isSafeInteger(length)&&length>0&&start>=last&&start+length<=n);
        last=start+length;
        const values=Buffer.alloc(length);
        for (let j=start; j<last; j++) {
          assert(refs.has(at+j),'Invalid SPR00 reference');
          values[j-start]=refs.get(at+j);
        }
        delta.push([start,values.toString('hex')]);
        local+=length;
      }
      // patchRange checks non-overlap, original and reconstructed hashes.
      changeEntry={...entry,delta:delta.sort((a,b)=>a[0]-b[0])};
    } else assert(!Object.hasOwn(entry,'local'));
    const change=patchRange(page.data.subarray(at,end),changeEntry);
    assert.equal(change.bytes.copy(data,at),n);
    read+=n;written+=change.count;
  }
  assert.equal(read,span);assert.equal(written,changed);assert.equal(local,id==='01'?851:0);
  const output=id==='01'?require('./composite.cjs')(fd,data):data;
  assert.equal(io.sha(output),op.expanded);
  return {before,output};
}
function encode(fd,op,practice){
  const {before,output}=graphics(fd,op,practice);
  const packed=require('./encode.cjs').encode(output);
  assert.equal(packed.length,op.packed);assert(packed.length<=before.length);
  assert(expand(packed).data.equals(output));
  const delta=Buffer.from(before);
  for(let i=0;i<packed.length;i++)delta[i]^=packed[i];
  const xor=z.deflateRawSync(delta).toString('base64');
  return {id:op.id,offset:op.offset,beforeHash:op.beforeHash,xor,length:op.length};
}
function reconstruct(fd,recipe,table){
  const {external,practice}=index(fd,table);
  const hooks=require('./vs-hooks.cjs').compile((pc,n)=>io.read(fd,io.ELF+pc-0xfff00,n));
  const operations=recipe.operations.map(op=>op.parts?direct(fd,op,external,hooks):
    op.expanded?encode(fd,op,practice):op);
  const spec={...recipe,operations};
  assert.equal(operations.length,962);
  assert.equal(io.sha(JSON.stringify(spec,null,2)+'\n'),io.patchHash,'Unexpected QR patch digest');
  return spec;
}
module.exports={index,direct,graphics,reconstruct};

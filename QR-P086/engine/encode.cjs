// Adapted for local QR reconstruction. See NOTICE.md and LICENSE.
const assert=require('node:assert/strict');
function encode(data) {
  // Minimum-length encoding for the game's 255-byte sliding window.
  const n=data.length,cost=new Uint32Array(n+1),length=new Uint8Array(n),distance=new Uint8Array(n),run=new Uint8Array(256);
  for(let i=n-1;i>=0;i--){
    let best=0, dist=0;
    for(let d=1;d<=Math.min(255,i);d++){
      run[d]=data[i]===data[i-d]?Math.min(63,run[d]+1):0;
      if(run[d]>best){best=run[d];dist=d;}
    }
    cost[i]=cost[i+1]+(data[i]<192?1:2);length[i]=1;
    for(let l=2;l<=best;l++)if(2+cost[i+l]<cost[i]){cost[i]=2+cost[i+l];length[i]=l;distance[i]=dist;}
  }
  const out=[];
  for(let i=0;i<n;i+=length[i]){
    if(length[i]>1)out.push(192+length[i],distance[i]);
    else {if(data[i]>=192)out.push(193);out.push(data[i]);}
  }
  out.push(192);assert.equal(out.length,cost[0]+1);return Buffer.from(out);
}
module.exports={encode};

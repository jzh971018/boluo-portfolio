/* Parametric cloth sample renderer. Every crossing has two yarns and an over/under choice. */
window.weaveSwatch = (() => {
  const colors = [
    ["#2c355a","#ece0bf","#b998c9","#d96848"],
    ["#8c70a7","#f4e5ce","#434464","#e67c55"],
    ["#be573e","#f4dfb9","#382f4c","#b49ecb"]
  ];
  const rgbs=colors.map(row=>row.map(s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16))));
  const mod=(a,b)=>(a%b+b)%b;
  function motif(which,x,y) {
    // Narrow borders and woven picks at each selvedge.
    const yEdge=Math.min(y,95-y);
    if (yEdge<2) return 0;
    if (yEdge<4) return 1;
    if (yEdge===4||yEdge===7) return 3;
    if (yEdge<8) return 0;
    if (yEdge<13) return mod(x+Math.floor(yEdge/2),6)<3?1:2;
    if (yEdge<15) return 0;
    if (yEdge===15) return 1;
    if (which===0) {
      // Offset rows of nested step-cut windows, with a small cruciform centre.
      const row=Math.floor((y-16)/32);
      const u=Math.abs(mod(x+((row%2)*20),40)-20);
      const v=Math.abs(mod(y-16,32)-16);
      const d=u+Math.floor(v*1.20);
      if (d<4) return 3;
      if (d<6) return 0;
      if (d<9) return 1;
      if (d<12) return 3;
      if (d<14) return 0;
      if (d<18) return 2;
      if (d<20) return 1;
      return (u<2&&v<5)||(v<2&&u>17)?2:0;
    }
    if (which===1) {
      // Interlocking herringbone; paired bright dashes run between the ribs.
      const height=mod(y+Math.min(mod(x,40),40-mod(x,40)),22);
      if(height<=3) return 0;
      if(height<6) return 1;
      if(height<10) return 3;
      if(height<13) return 0;
      if(height<17) return 2;
      return (Math.floor(x/3)+Math.floor(y/3))%4===0?1:0;
    }
    // A continuous stepped meander, doubled across the width of the repeat.
    const tileX=mod(x,32),tileY=mod(y-16,24);
    const v= Math.floor((y-16)/24)%2 ? 31-tileX:tileX;
    const u=tileY;
    const edge=(u<3||u>20);
    const path = (v>4&&v<9&&u>=5&&u<=19)||(u>=4&&u<=7&&v>=5&&v<=24)
       ||(v>=22&&v<=25&&u>=5&&u<=15)||(u>=13&&u<=16&&v>=13&&v<=24)
       ||(v>=12&&v<=15&&u>=10&&u<=15);
    if(edge) return u%3===0?3:2;
    if(path) return 1;
    return (v+u)%23===0?2:0;
  }
  const cache=new Map();
  function bake(which,palette,back) {
    const tag=which+"-"+palette+"-"+Number(back);
    if(cache.has(tag)) return cache.get(tag);
    const size=6, columns=144, rows=96, margin=4, fringe=29;
    const w=columns*size+margin*2,h=rows*size+fringe+margin;
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    const ctx=canvas.getContext("2d"),data=ctx.createImageData(w,h),pix=data.data;
    const threads=rgbs[palette];
    // Uneven yarn thickness and twist repeat predictably when the sample is flipped.
    const warpShade=Array.from({length:columns},(_,i)=>1+.035*Math.sin(i*2.875)+.023*Math.cos(i*9.23));
    const weftShade=Array.from({length:rows},(_,i)=>1+.038*Math.cos(i*3.03)+.018*Math.sin(i*.44));
    const twist=Array.from({length:17},(_,i)=>Math.sin(i*2*Math.PI/17));
    let rand=19771+which*355;
    const random=()=>{rand=(Math.imul(rand,1664525)+1013904223)>>>0;return rand/4294967296};
    for(let row=0;row<rows;row++){
      for(let col=0;col<columns;col++) {
        const frontCol=back?columns-col-1:col;
        let index=motif(which,frontCol,row);
        // Woven side stripes retain the selvedge across every pattern.
        if(col<2||col>columns-3)index=1;
        else if(col===2||col===columns-3)index=3;
        const underIndex=index===0?1:index===1?0:(index===2?0:2);
        // Figures are mainly weft-faced. The reverse reveals long backing floats.
        const twill=(frontCol+2*row+(index%2)*2)%5;
        const warpOnTop=back?twill!==0:twill===0;
        const weaveDim=warpOnTop?.975:1;
        for(let sy=0;sy<size;sy++){
          for(let sx=0;sx<size;sx++){
            const x=margin+col*size+sx,y=margin+row*size+sy;
            const dv=Math.abs(sx-2.42+0.19*twist[(y+col)%17])/3;
            const dh=Math.abs(sy-2.4+0.2*twist[(x+row)%17])/3;
            const horizontal=warpOnTop ? dv>.84 && dh<=.94 : dh<.89 || dv>.92;
            const d=horizontal?dh:dv, shadow=1-Math.min(1,d*d)*.33;
            const rib=1+.044*twist[horizontal?(x+2*sy+3*row)%17:(y+2*sx+3*col)%17];
            const fleck=random();
            const value=(shadow+.10)*(horizontal?weftShade[row]:warpShade[col])*rib*weaveDim*(.955+fleck*.09);
            const color=threads[horizontal?index:underIndex],off=(y*w+x)*4;
            const chink=dh>.88&&dv>.85?.64:1;
            for(let k=0;k<3;k++)pix[off+k]=color[k]*value*chink+(fleck>.975?9:0);
            pix[off+3]=255;
          }
        }
      }
    }
    ctx.putImageData(data,0,0);
    // Tiny exposed warp ends and knotted fringe give the cut sample a physical edge.
    ctx.lineCap="round";
    for(let i=0;i<columns*2;i++){
      const x=margin+i*size/2, tip=(random()-.5)*6, end=rows*size+margin;
      const length=12+random()*10+3*Math.sin(i*.27);
      ctx.strokeStyle=i%9===0?colors[palette][2]:i%3===0?"#b3a38d":"#d0c3a4";
      ctx.lineWidth=.9+random()*1.4;ctx.beginPath();ctx.moveTo(x,end-.5);ctx.quadraticCurveTo(x+tip*.2,end+length*.5,x+tip,end+length);ctx.stroke();
    }
    for(let y=margin+1;y<rows*size;y+=3){
      ctx.strokeStyle=y%7===0?"#a49c86":colors[palette][0];ctx.lineWidth=.8;
      const end=random()*2.8;ctx.beginPath();ctx.moveTo(margin+.6,y);ctx.lineTo(margin-end,y+1);ctx.moveTo(w-margin-.6,y);ctx.lineTo(w-margin+end,y-1);ctx.stroke();
    }
    cache.set(tag,canvas);
    if(cache.size>10)cache.delete(cache.keys().next().value);
    return canvas;
  }
  return (canvas,which,palette,back=false)=>{
    const art=bake(which,palette,back);
    if(canvas.width!==art.width)canvas.width=art.width;
    if(canvas.height!==art.height)canvas.height=art.height;
    const ctx=canvas.getContext("2d");ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(art,0,0);
  };
})();

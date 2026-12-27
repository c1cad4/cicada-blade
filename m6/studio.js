/* CICADA M6 — the same vector projection for the gallery, catalog, and matching scale view.
   Details on surfaces are a visual concept. No hardware dimensions come from the reference. */
const Studio6=(()=>{
 const cloth=new Image(), cache=new Map()
 const scaleList=[960,1800,2750]
 const textures=['#64663f','#99531f','#292c32','#0e676d','#42474a','#a23245','#3b3e40','#bbbfc2']
 const liners=['#f47935','#5b2a1a','#25272a','#45747a','#777984','#ef692e','#a6f6cf']
 const insect=new Path2D('M160 35L143 57 160 77 177 57Z M160 77L145 95 160 146 175 95Z M143 60L65 37 88 96 145 118 145 95 143 60Z M177 60L255 37 232 96 175 118 175 95 177 60Z M65 37L145 95 M88 96L120 78 M255 37L175 95 M232 96L200 78 M151 44L137 24 M169 44L183 24 M151 112L169 112 M155 126L165 126')
 const glass=['#3c4548','#e6e9e9','#747779','#c3c6c6','#fbfbf9','#54585c']
 function paint(id,tone,serrated,level) {
  const N=id+1, s=shapes6[id], w=scaleList[level], h=Math.ceil(w*(s.y2-s.y1+4)/(s.len+4))
  const el=document.createElement('canvas');el.width=w;el.height=h
  const ctx=el.getContext('2d'), k=w/(s.len+4)
  ctx.scale(k,k);ctx.translate(2,2-s.y1);ctx.lineJoin='round';ctx.lineCap='round'
  ctx.imageSmoothingQuality='high'
  const outline=new Path2D(s.outline),grip=new Path2D(s.grip),edge=new Path2D(s.edgeLine)
  const [base,haut,bas]=s.facet, first=s.cx, width=s.len-first
  const solid=!s.grip, fold=N===16||N===17
  function grad(x,y,a,b,colors){
   const g=ctx.createLinearGradient(x,y,a,b)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  }
  function line(p,c,w,x=0,y=0){
   ctx.save();ctx.translate(x,y);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(p);ctx.restore()
  }
  function fill(p,c){ctx.fillStyle=c;ctx.fill(p)}
  function oval(x,y,r){let q=new Path2D();q.arc(x,y,r,0,Math.PI*2);return q}
  function texture(m,x,y,dx,dy,a=1){
   ctx.save();ctx.globalAlpha=a
   if(cloth.naturalWidth){
    const sw=cloth.naturalWidth/2,sh=cloth.naturalHeight/4
    ctx.drawImage(cloth,(m%2)*sw+5,Math.floor(m/2)*sh+5,sw-10,sh-10,x,y,dx,dy)
   }else{ctx.fillStyle=textures[m];ctx.fillRect(x,y,dx,dy)}
   ctx.restore()
  }
  const metal=grad(5,30,first,-16,['#444c51','#8f999f','#e3e5e3','#b2b7bc','#eff2f2','#777f85','#c4c7c9'])
  const reflection=grad(-9,-25,first,36,['#9da6ac','#dde2e4','#fafafa','#c1c6c9','#939ba1','#e6e9eb','#a3acaf'])
  ctx.save();ctx.clip(outline)
  fill(outline,solid?grad(0,7,s.len,-18,glass):metal)
  const double=N===4||N===13, isAxe=N===7, angled=N===14||N===15
  const ridge=new Path2D();ridge.moveTo(0,s.tip)
  const hFrac=double?.48:([5,6,18,3].includes(N)?.37:.19)
  for(let i=1;i<=95;i++){
   const [u,v]=s.samples[i-1]
   ridge.lineTo(base*i/100,u+(v-u)*hFrac)
  }
  ridge.quadraticCurveTo(base*.982,haut+(bas-haut)*hFrac,base*.987,haut+(bas-haut)*hFrac+1)
  ridge.lineTo(base,bas)
  let bevel=new Path2D(ridge)
  if(angled)bevel=new Path2D('M0 '+s.tip+'L'+(base*.28)+' '+(s.tip-1)+' L'+base+' '+(bas-4)+'V40H0Z')
  else if(isAxe)bevel=new Path2D('M0 37 L18 -38 L33 -35 L15 45Z')
  else{bevel.lineTo(base,62);bevel.lineTo(-2,62);bevel.closePath()}
  fill(bevel,reflection)
  if(!angled&&!isAxe){
   line(ridge,'#fff9',.22,0,.05);line(ridge,'#111a',.19,0,-.17)
   let p=new Path2D();p.moveTo(base*.96,haut+(bas-haut)*hFrac);p.lineTo(base*1.003,bas)
   line(p,'#1114',.68);line(p,'#fff7',.3,.42,-.01)
  }
  if(isAxe){
   line(new Path2D('M0 32 L18 -37'),'#f7f7f6',1.45)
  }
  if(double){
   const p=new Path2D()
   p.moveTo(0,s.tip)
   for(let j=1;j<=65;j++){
    const [u,v]=s.samples[j-1];p.lineTo(base*j/100,u+(v-u)*.225)
   }
   p.lineTo(base*.60,haut-10);p.lineTo(0,haut-10);p.closePath()
   fill(p,grad(0,0,base*.63,-10,['#777f83','#fcfcf7','#d4d7d9']))
  }
  texture(7,-1,s.y1-1,solid?s.len+2:first+25,s.y2-s.y1+2,.28)
  if([3,5,6,18].includes(N)){
   const a=new Path2D(),x=first*(N===18?.33:.38), y=s.samples[75][0]+(N===5||N===6?3.5:5),length=first*.33
   a.roundRect(x,y-1.6,length,3.2,1.58)
   fill(a,grad(x,y-1.65,x,y+1.6,['#333b40','#939da2','#b5bbbf','#f8f8f6']));line(a,'#25282855',.3)
  }
  if([3,6,10,15].includes(N))fill(outline,grad(0,-6,first,18,['#20262cb8','#3d4549a6','#252a2cb7']))
  if(!isAxe){
   line(edge,'#3a3937',1.42);line(edge,'#fffefd',1.05)
   if(serrated){
    for(let i=65;i<95;i+=3){
     const x=base*i/100,y=s.samples[i-1][1],r=i%2?base*.017:base*.012
     const g=grad(x-r,y-r,x+r,y,['#63696a','#fffcf0','#7e8589'])
     fill(oval(x,y,r),g);line(oval(x,y,r),'#31333577',.12)
     ctx.save();ctx.globalCompositeOperation='destination-out';fill(oval(x,y,r*.55),'black');ctx.restore()
    }
   }
  }
  line(outline,'#20272b70',.5);line(outline,'#ffffffaa',.28,0,.20)
  // Geometric black cicada and model name on the steel only.
  let [mx,my,depth]=s.mark,stamp=Math.min(depth*.29,first*.103,10)
  const tag=s.name.replace('Мышь · ','').replace('Окунь · ','').toUpperCase()
  if([3,5,6,18].includes(N))my+=2.2
  if(N===4||N===13)my-=depth*.19
  if(N===7){mx-=23;my+=3}
  ctx.save();ctx.translate(mx,my)
  const fontSize=Math.min(stamp*.41,first*.037)
  ctx.font='700 '+fontSize+'px Arial, sans-serif'
  const labelW=ctx.measureText(tag).width+fontSize*.12*tag.length
  ctx.translate(-(labelW+stamp*1.24)/2,0)
  ctx.save();ctx.scale(stamp/190,stamp/190);ctx.translate(-65,-85)
  line(insect,'#111311',4.1);ctx.restore()
  let tx=stamp*1.23
  ctx.fillStyle='#111412';ctx.textBaseline='middle'
  for(const a of tag){ctx.fillText(a,tx,.12);tx+=ctx.measureText(a).width+fontSize*.12}
  ctx.restore()
  function ferrule(x,y,r,hole=false,pivot=false){
   const ring=f=>oval(x,y,r*f)
   fill(ring(1.10),'#0c0c0ccb');line(ring(1.15),'#ffffff5e',.25,0,.3)
   fill(ring(1),grad(x-r,y-r,x+r,y+r,glass))
   fill(ring(.855),'#171b1c')
   if(hole){
    fill(ring(.82),grad(x,y-r,x,y+r,['#101011','#111512','#434445']))
    return
   }
   fill(ring(.81),grad(x-r,y-r*.7,x+r,y+r*.7,['#242627','#95999a','#5a6062','#333738','#16181a']))
   if(pivot){line(ring(.68),'#e2e4df',.25);line(ring(.49),'#181919',.32)}
   const bit=new Path2D()
   for(let j=0;j<12;j++){const v=j%2?.31:.46;bit.lineTo(x+r*v*Math.cos(j*Math.PI/6),y+r*v*Math.sin(j*Math.PI/6))}
   bit.closePath();fill(bit,'#131413');line(bit,'#050506',.15)
  }
  if(!solid){
   line(grip,'#20202283',1.72,-.34,.3)
   ctx.save();ctx.clip(grip)
   let material=N===18?[6,6,0,5,6][tone]??6:tone
   const c=N===18?['#ff852a','#cad2d4','#1c2524','#ef9238','#31cac6'][tone]:liners[material]
   texture(material,first-.4,s.y1-.42,width+1,s.y2-s.y1+.9)
   if(N===18&&[1,4].includes(tone))fill(grip,tone===1?'#91a0ad7a':'#d7e3debf')
   if(N===13&&material===2)fill(grip,'#a9213580')
   if(N===8&&material===0)fill(grip,'#b0874880')
   const gy=s.hardware[0][1]
   fill(grip,grad(first,gy-16,first+2,gy+16,['#060404a5','#fffbdf3d','#d5dfe91f','#0a080915','#0706021b','#07040284','#040301d0']))
   for(let j=12;j>1;j--){
    line(grip,'#09070516',j*1.25,0,-1.2)
    if(j>2)line(grip,'#ffffff0c',j*.83,0,.9)
   }
   let rail=grad(first,gy-14,first+4,gy+13,['#ffffefbf','#d3cabe4c','#0004','#000b','#060607cc'])
   line(grip,rail,5.25)
   line(grip,'#060505e5',3.08)
   line(grip,c,2.1);line(grip,'#192024a6',.81)
   line(grip,'#fdfffe55',.27,0,1.54)
   ctx.restore()
   const [f,b,h]=s.hardware
   ferrule(...f,fold?5.8:3.34,false,fold); ferrule(...b,fold?2.36:3.34)
   if(!fold)ferrule(...h,3.76,true)
   if(fold){ferrule(...h,1.73);ferrule(first-5,s.mark[1]-5,2.26)}
  }else{
   const [f,b,h]=s.hardware
   const channel=new Path2D()
   channel.moveTo(f[0]-7,f[1]+1);channel.lineTo(b[0],b[1])
   line(channel,'#d7dbdc',4.9,0,.5);line(channel,'#141a1a8a',4.85)
   line(channel,grad(f[0],f[1]-3,f[0]+.2,f[1]+2,['#151a1b','#899091','#aab2b4']),4.3)
   ferrule(...h,3.3,true)
  }
  ctx.restore()
  return el
 }
 function clone(canvas){
  const key=canvas.dataset.paint.split(':').map(Number)
  const [id,tone,edge,level]=key
  if(!shapes6[id])return
  const label=key.join(':')
  let el=cache.get(label)
  if(!el){
   el=paint(id,tone,edge,level)
   if(cache.size>=22)cache.delete(cache.keys().next().value)
   cache.set(label,el)
  }
  // Prefilter small catalog images before the final CSS transform.
  const scale=canvas.closest('.f4')?4.1:canvas.closest('.f1,.f2')?1.65:1
  const screen=canvas.closest('.row6,.card6,.showKnife,.viewport6')?canvas.clientWidth:0
  const w=screen?Math.min(el.width,Math.ceil(screen*scale*Math.max(1.38,devicePixelRatio))):el.width
  canvas.width=w;canvas.height=Math.round(w*el.height/el.width)
  const target=canvas.getContext('2d')
  target.imageSmoothingQuality='high'
  target.drawImage(el,0,0,w,canvas.height)
  canvas.dataset.painted='1'
 }
 const queue=new IntersectionObserver(events=>{
  for(const t of events)if(t.isIntersecting){
   queue.unobserve(t.target);if(t.target.isConnected)clone(t.target)
  }
 },{rootMargin:'350px'})
 function draw(root=document){
  root.querySelectorAll('canvas[data-paint]').forEach(canvas=>{
   if(canvas.hasAttribute('data-set'))return
   canvas.dataset.set='1'
   if(canvas.dataset.paint.endsWith(':0'))queue.observe(canvas)
   else clone(canvas)
  })
 }
 function model(id,tone,edge=false,level=0){
  const s=shapes6[id]
  return `<canvas role="img" aria-label="${s.name}${edge?' S':''} · визуализация" data-paint="${id}:${tone}:${edge?1:0}:${level}" style="aspect-ratio:${s.len+4}/${s.y2-s.y1+4}"></canvas>`
 }
 cloth.onload=()=>{
  cache.clear()
  document.querySelectorAll('canvas[data-paint][data-set]').forEach(c=>{if(c.dataset.painted)clone(c)})
 }
 cloth.src='m6/materials.webp'
 let timer
 window.addEventListener('resize',()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>document.querySelectorAll('canvas[data-painted]').forEach(clone),160)
 })
 const watch=new MutationObserver(records=>{
  for(const record of records)for(const e of record.addedNodes)if(e.nodeType===1)draw(e.parentElement||e)
 })
 watch.observe(document.body,{childList:true,subtree:true})
 return {model,draw}
})()


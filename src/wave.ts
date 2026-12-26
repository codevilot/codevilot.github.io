const canvas=document.querySelector('canvas')!
const ctx=canvas.getContext('2d')!
const button=document.querySelector('#play')!
let w=0,h=0,t=0,shift=0,target=0,visible=true,last=0
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function draw(){
 const dark=document.documentElement.dataset.theme==='dark'
 ctx.clearRect(0,0,w,h)
 ctx.fillStyle=dark?'#ededed50':'#49494944'
 for(let x=24;x<w;x+=64)for(let y=32;y<h;y+=64){
  ctx.fillRect(x,y,1,1)
  if((x-24)%256===0&&(y-32)%192===0){ctx.fillRect(x-4,y,9,1);ctx.fillRect(x,y-4,1,9)}
 }
 const n=Math.floor(w/4)
 for(let j=0;j<=104;j++){
  const v=j/104,angle=v*3.85+t*.33
  const color=dark?[224+31*v,224-155*v,224-160*v]:[21+208*v,21+36*v,21+32*v]
  ctx.fillStyle='rgb('+color.join(',')+')'
  ctx.strokeStyle=ctx.fillStyle
  ctx.beginPath()
  for(let i=0;i<=n;i++){
   const u=i/n,x=u*w+v*52+14*Math.sin(5*u+angle)
   const a=u*8.4+angle+.35*Math.sin(t+v*3)
   const y=h*(.51+.132*Math.sin(u*8.1-1.5+t*.33)+(.07+.19*Math.sin(u*3.14))*
     Math.cos(a)+.038*Math.sin(14*u+v*6+t)+shift*Math.sin(u*3.14))
   ctx.lineTo(x,y)
   if(i%2===0||j%3===0){
    const size=(.7+1.05*Math.sin(v*3.14))*(i%11===0&&j%7===0?1.8:1)
    ctx.fillRect(x,y,size,size)
   }
  }
  ctx.globalAlpha=j%4===0?.45:.12
  ctx.lineWidth=.65
  ctx.stroke()
  ctx.globalAlpha=1
 }
}
new ResizeObserver(()=>{
 w=canvas.clientWidth;h=canvas.clientHeight
 const d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);draw()
}).observe(canvas)
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
canvas.onpointermove=e=>target=(e.offsetY/h-.5)*.2
canvas.onpointerleave=()=>target=0
let frame=0
function tick(now:number){
 if(now-last>40){
  t+=Math.min(now-last,80)*.00045;last=now;shift+=(target-shift)*.12;draw()
 }
 frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame)
 if(visible&&!paused)frame=requestAnimationFrame(tick)
 button.classList.toggle('paused',paused)
 button.setAttribute('aria-label',paused?'애니메이션 재생':'애니메이션 일시정지')
}
button.onclick=()=>{paused=!paused;sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)

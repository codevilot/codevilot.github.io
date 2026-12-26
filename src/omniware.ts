import {createFusion} from './scripts/fusion'
const trigger=document.querySelector<HTMLButtonElement>('#combine')!
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const fusion=createFusion()
trigger.disabled=!fusion
let turn=0, horizontal=0
let start=-Infinity
const canvas=document.querySelector('canvas')!
const ctx=canvas.getContext('2d')!
const button=document.querySelector('#play')!
let w=0,h=0,t=0,shift=0,target=0,visible=true,last=0
let paused=reduced.matches
function draw(){
 if(!w || !h)return
 const dark=document.documentElement.dataset.theme==='dark'
 const elapsed=reduced.matches && Number.isFinite(start)?680:performance.now()-start
 if(fusion){
  const ease=(v:number)=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,v))))/2
  const blend=ease(elapsed/670)*(1-ease((elapsed-1830)/840))
  fusion(ctx,w,h,t,blend,turn,shift,dark)
 }
}
trigger.onclick=()=>{
 if(reduced.matches){
  start=Number.isFinite(start)?-Infinity:performance.now()-680
  draw()
  return
 }
 start=performance.now()
 sync()
}
new ResizeObserver(()=>{
 w=canvas.clientWidth;h=canvas.clientHeight
 const d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d);draw()
}).observe(canvas)
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
canvas.onpointermove=e=>{
 target=(e.offsetY/h-.5)*.18
 horizontal=(e.offsetX/w-.5)*.92
}
canvas.onpointerleave=()=>{target=horizontal=0}
let frame=0
function tick(now:number){
 if(now-last>40){
  if(!paused){t+=Math.min(now-last,80)*.00035;shift+=(target-shift)*.12;turn+=(horizontal-turn)*.1}
  last=now;draw()
 }
 if(!paused || now-start<2800)frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame)
 if(fusion&&visible&&(!paused||(!reduced.matches&&performance.now()-start<2800)))frame=requestAnimationFrame(tick)
 button.classList.toggle('paused',paused)
 button.setAttribute('aria-label',document.documentElement.lang==='ko' ? (paused?'애니메이션 재생':'애니메이션 일시정지') : (paused?'Play animation':'Pause animation'))
}
button.onclick=()=>{paused=!paused;start=-Infinity;draw();sync()}
reduced.onchange=()=>{paused=reduced.matches;start=-Infinity;draw();sync()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)

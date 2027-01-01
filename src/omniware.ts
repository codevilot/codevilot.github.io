import {hoverSpot} from './scripts/hover'
import {createFusion} from './scripts/fusion'
const trigger=document.querySelector<HTMLButtonElement>('#combine')!
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let fusion:ReturnType<typeof createFusion>
let turn=0, horizontal=0
let start=-Infinity
const canvas=document.querySelector('canvas')!
const spot=hoverSpot()
const button=document.querySelector('#play')!
let w=0,h=0,t=0,shift=0,target=0,visible=false,last=0
let paused=reduced.matches
function draw(){
 if(!w || !h)return
 const dark=document.documentElement.dataset.theme==='dark'
 const elapsed=reduced.matches && Number.isFinite(start)?680:performance.now()-start
 if(fusion){
  const ease=(v:number)=>(1-Math.cos(Math.PI*Math.min(1,Math.max(0,v))))/2
  const blend=ease(elapsed/670)*(1-ease((elapsed-1830)/840))
  fusion(t,blend,turn,shift,dark,spot.x,spot.y,spot.strength)
  if(trigger.disabled)trigger.disabled=false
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
 canvas.width=w*d;canvas.height=h*d;draw()
 last=performance.now()
}).observe(canvas)
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']})
canvas.onpointermove=e=>{
 if(paused || !w || !h || e.pointerType==='touch')return
 spot.move(e.offsetX/w*2-1,1-e.offsetY/h*2)
 target=(e.offsetY/h-.5)*.18
 horizontal=(e.offsetX/w-.5)*.92
}
canvas.onpointerleave=canvas.onpointercancel=()=>{spot.leave();target=horizontal=0}
let frame=0
function tick(now:number){
 const scanning=spot.moving || spot.strength>0
 if(now-last>=(scanning?15:40)){
  if(!paused && spot.moving)spot.step(now-last)
  if(!paused){
   const delta=Math.min(now-last,80)
   t+=delta*.00035
   shift+=(target-shift)*(1-Math.exp(-delta/390))
   turn+=(horizontal-turn)*(1-Math.exp(-delta/475))
  }
  last=now;draw()
 }
 if(!paused || now-start<2800)frame=requestAnimationFrame(tick)
}
function sync(){
 if(paused)spot.reset()
 cancelAnimationFrame(frame)
 if(fusion&&visible&&(!paused||(!reduced.matches&&performance.now()-start<2800)))frame=requestAnimationFrame(tick)
 button.classList.toggle('paused',paused)
 button.setAttribute('aria-label',document.documentElement.lang==='ko' ? (paused?'애니메이션 재생':'애니메이션 일시정지') : (paused?'Play animation':'Pause animation'))
}
button.onclick=()=>{paused=!paused;spot.reset();start=-Infinity;draw();sync()}
reduced.onchange=()=>{paused=reduced.matches;spot.reset();start=-Infinity;draw();sync()}
// Let the page paint the static chip before setting up WebGL.
new IntersectionObserver(([entry],observer)=>{
 visible=entry.isIntersecting
 if(visible && !fusion){
  fusion=createFusion(canvas)
  if(!fusion){observer.disconnect();return}
  draw()
  last=performance.now()
 }
 sync()
}).observe(canvas)

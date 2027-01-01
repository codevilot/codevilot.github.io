// Ease the fade separately from the shorter pointer follow delay.
export function hoverSpot(){
 let progress=0,tx=0,ty=0,active=false
 return {
  x:0,y:0,strength:0,
  get moving(){
   return active ? progress<1 || Math.abs(tx-this.x)+Math.abs(ty-this.y)>.0005 : progress>0
  },
  move(x:number,y:number){
   if(!progress){this.x=x;this.y=y}
   tx=x;ty=y;active=true
  },
  leave(){active=false},
  reset(){active=false;progress=this.strength=0},
  step(ms:number){
   const dt=Math.min(ms,50)
   progress=Math.max(0,Math.min(1,progress+dt*(active?1/500:-1/420)))
   this.strength=progress*progress*(3-2*progress)
   const follow=1-Math.exp(-dt/85)
   this.x+=(tx-this.x)*follow
   this.y+=(ty-this.y)*follow
  }
 }
}

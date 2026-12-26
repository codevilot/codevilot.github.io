// Faces use chip coordinates in the XZ plane. Heights are in projected units.
type Vec = [number,number,number]
export function chipMesh(){
  const triangles:number[]=[]
  function panel(a:Vec,b:Vec,c:Vec,d:Vec,hex:number){
    const rgb=[hex>>16,(hex>>8)&255,hex&255].map(x=>x/255)
    for(const [x,z,y] of [a,b,c,a,c,d])triangles.push(x,z,-1,y,rgb[0],rgb[1],-1,rgb[2])
  }
  const rect=(x:number,z:number,w:number,d:number,y:number,hex:number)=>
    panel([x,z,y],[x+w,z,y],[x+w,z+d,y],[x,z+d,y],hex)
  function plate(size:number,top:number,bottom:number,face:number,edge:number){
    rect(-size,-size,2*size,2*size,top,face)
    panel([-size,-size,top],[size,-size,top],[size,-size,bottom],[-size,-size,bottom],edge)
    panel([-size,-size,top],[-size,size,top],[-size,size,bottom],[-size,-size,bottom],edge+0x171717)
  }
  plate(.966,7,11,0x666970,0x545862)
  plate(.985,5,7,0xd5d7de,0xb9bac0)
  plate(1,0,5,0x252932,0x12151a)
  plate(.44,-5,0,0xaaaeb6,0x505462)
  plate(.41,-9,-5,0x15161b,0x282b32)
  plate(.345,-11,-9,0x6b3433,0xe52a25)
  for(let side=0;side<4;side++){
    function pad(x:number,z:number,w:number,d:number,y:number,color:number){
      for(let n=0;n<side;n++) [x,z,w,d]=[-z-d,x,d,w]
      rect(x,z,w,d,y,color)
    }
    for(let i=0;i<30;i++){
      pad(.91,-.885+i*.06,.075,.034,-.6,i%6===0?0xf23a32:0xbac0c9)
      pad(.442,-.41+i*.028,.061,.016,-1.5,0xdde2e7)
    }
    for(let i=0;i<5;i++){
      pad(.72,.68+i*.041,.125,.025,-1,0x888f99)
      pad(.74,.68+i*.041,.086,.025,-1.5,0x15181e)
    }
    pad(.92,.915,.044,.044,-1,0xff493d)
  }
  // Repeated logic blocks with narrow bus lanes and a small red core.
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const x=i*.109-.322,z=j*.109-.322
    const core=(i===2||i===3)&&(j===2||j===3)
    rect(x,z,.098,.098,-11.3,core?0xff3129:0x22252e)
    if(!core)for(let k=0;k<3;k++)rect(x+.012,z+.013+k*.026,.074,.011,-11.7,
      (i+j)%3===0?0xe04640:0x959ba7)
  }
  return triangles
}

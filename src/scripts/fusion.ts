import {chipMesh} from './chip'
import vertexSource from './fusion.vert?raw'

const fragmentSource = `#version 300 es
precision highp float;
in vec4 color;
out vec4 pixel;
uniform bool dots;
void main(){
  float alpha=color.a;
  if(dots) alpha*=1.-smoothstep(.33,.5,length(gl_PointCoord-.5));
  pixel=vec4(color.rgb,alpha);
}`

type Position = [number,number,number,number?]
type Paint = [number,number,number,number]
function geometry(){
  const lines:number[]=[], dots:number[]=[]
  const add=(list:number[],[x,z,h,y=0]:Position,paint:Paint)=>list.push(x,z,h,y,...paint)
  const line=(a:Position,b:Position,paint:Paint)=>{
    const steps=Math.max(1,Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))*36))
    let previous=a
    for(let j=1;j<=steps;j++){
      const f=j/steps
      const next:Position=[a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),a[2],a[3]]
      add(lines,previous,paint)
      add(lines,next,paint)
      previous=next
    }
  }
  // Software: sample a continuous surface with fine contour lines.
  for(let i=0;i<=112;i++){
    const x=i/56-1
    for(let j=0;j<=88;j++){
      const z=j/44-1
      const p:Position=[x,z,1]
      add(dots,p,[0,.86,1.85,1])
      if(i && j%4===0)line([x-1/56,z,1],p,[0,.44,1,1])
      if(j && i%8===0)line([x,z-1/44,1],p,[0,.22,1,.4])
    }
  }
  // Middleware: a deterministic triangular network with active junctions.
  let seed=118
  const random=()=>((seed=seed*16807%2147483647)/2147483647-.5)
  const rows:Position[][]=[]
  for(let i=0;i<=15;i++){
    const row:Position[]=[]
    for(let j=0;j<=15;j++){
      const x=i/7.5-1,z=j/7.5-1
      const p:Position=[x+random()*.085,z+random()*.085,0,random()*12]
      const active=(i*7+j*5)%9===0
      row.push(p)
      add(dots,p,[1,1,active?6:3,1])
      if(active)add(dots,p,[1,.17,13,1])
      for(const q of [rows[i-1]?.[j],row[j-1],rows[i-1]?.[j-1]]){
        if(q)line(q,p,[1,.63,1,0])
      }
    }
    rows.push(row)
  }
  // Hardware: parallel traces radiate from a square silicon die.
  for(let side=0;side<4;side++){
    const at=(u:number,v:number,y=0):Position=>{
      for(let n=0;n<side;n++) [u,v]=[-v,u]
      return [u,v,-1,y]
    }
    for(let j=-14;j<=14;j++){
      const v=j/14
      const end=.84+random()*.11
      const path=[at(.5,v*.41,-1),at(.56,v*.41,-1),at(.56+Math.abs(v)*.21,v*.62,-1),at(end,v*.62,-1)]
      const accent=j%6===0?1:0
      for(let i=1;i<path.length;i++)line(path[i-1],path[i],[accent,.96,1,1])
      add(dots,path[3],[accent,1,3,1])
    }
  }
  const faces=chipMesh()
  return {data:new Float32Array(faces.concat(lines,dots)),faceCount:faces.length/8,lineCount:lines.length/8,dotCount:dots.length/8}
}

export function createFusion(){
  const canvas=document.createElement('canvas')
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,depth:true})
  if(!gl)return
  const program=gl.createProgram()!
  for(const [type,source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]] as const){
    const shader=gl.createShader(type)!
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
  gl.useProgram(program)
  const {data,faceCount,lineCount,dotCount}=geometry()
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
  for(const [index,name] of ['vertex','style'].entries()){
    const location=gl.getAttribLocation(program,name)
    gl.enableVertexAttribArray(location)
    gl.vertexAttribPointer(location,4,gl.FLOAT,false,32,index*16)
  }
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA)
  const uniform=(key:string)=>gl.getUniformLocation(program,key)
  const view=uniform('viewport'),pointMode=uniform('dots')
  const params=['time','blend','turn','tilt','night'].map(uniform)
  return (ctx:CanvasRenderingContext2D,w:number,h:number,t:number,blend:number,turn:number,tilt:number,dark:boolean)=>{
    const {width,height}=ctx.canvas
    if(canvas.width!==width || canvas.height!==height){
      canvas.width=width
      canvas.height=height
      gl.viewport(0,0,width,height)
      gl.uniform2f(view,width,height)
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const values=[t,blend,turn,tilt,Number(dark)]
    params.forEach((loc,i)=>gl.uniform1f(loc,values[i]))
    gl.uniform1i(pointMode,0)
    if(blend<.45){
      gl.enable(gl.DEPTH_TEST)
      gl.drawArrays(gl.TRIANGLES,0,faceCount)
      gl.disable(gl.DEPTH_TEST)
    }
    gl.drawArrays(gl.LINES,faceCount,lineCount)
    gl.uniform1i(pointMode,1)
    gl.drawArrays(gl.POINTS,faceCount+lineCount,dotCount)
    ctx.clearRect(0,0,w,h)
    ctx.drawImage(canvas,0,0,w,h)
  }
}

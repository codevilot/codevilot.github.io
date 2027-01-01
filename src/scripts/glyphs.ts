// A single row of point sprites keeps the characters upright as the layers turn.
export function bindGlyphs(gl:WebGL2RenderingContext){
  const atlas=document.createElement('canvas')
  const chars='01+*:=<>'
  atlas.width=32*chars.length
  atlas.height=32
  const ctx=atlas.getContext('2d')!
  ctx.font='bold 30px monospace'
  ctx.textAlign='center'
  ctx.fillStyle='white'
  for(let i=0;i<chars.length;i++)ctx.fillText(chars[i],16+i*32,26)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
}

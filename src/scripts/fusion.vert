#version 300 es
precision highp float;
in vec4 vertex;
in vec4 style;
uniform vec2 viewport;
uniform float time,blend,turn,tilt,night;
out vec4 color;
const float PI = 3.14159265;
mat2 spin(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
vec3 knot(float a){
  float r=122.+51.*cos(3.*a);
  return vec3(r*cos(2.*a),r*sin(2.*a),60.*sin(3.*a));
}
void main(){
  float u=vertex.x, v=vertex.y, level=vertex.z;
  float phase=time*1.6;
  float surface=sin(3.2*u+phase)*cos(2.4*v+phase*.6)*25.+13.*sin(v*3.4+u*2.-phase);
  vec3 p=vec3(u*148.,-level*103.+vertex.w,v*148.);
  if(level<-.5)p.y+=21.;
  if(level>0.5)p.y+=surface;
  if(abs(level)<.5)p.y+=6.*sin(u*3.+v*5.+phase);
  p.xz=spin(.74+sin(time*.7)*.16+turn)*p.xz;
  p.yz=spin(.41+tilt)*p.yz;
  float a=(u+1.)*PI+time*.21;
  vec3 center=knot(a);
  vec3 tangent=normalize(knot(a+.001)-knot(a-.001));
  vec3 n=normalize(cross(tangent,vec3(0,0,1)));
  vec3 b=cross(n,tangent);
  float phi=v*1.03+level*2.094+a*2.+phase;
  vec3 tube=center+(n*cos(phi)+b*sin(phi))*(19.+vertex.w*.3);
  tube.xz=spin(tilt+.23*sin(time))*tube.xz;
  tube.xy=spin(turn+time*.36)*tube.xy;
  float burst=sin(blend*PI);
  p=mix(p,tube,blend);
  p.xy=spin(burst*(.65+.28*level))*p.xy;
  p.z+=burst*26.*sin(6.*v+u*9.);
  float perspective=1500./(1500.+p.z);
  float scale=min(viewport.x/550.,viewport.y/524.);
  gl_Position=vec4((p.xy*perspective+vec2(0.,-6.))*vec2(2.,-2.)*scale/viewport,p.z*perspective/500.,1.);
  if(style.z<0.){
    color=vec4(style.x,style.y,style.w,1.-smoothstep(.0,.45,blend));
    return;
  }
  float light=smoothstep(-180.,160.,p.z);
  vec3 ink=mix(vec3(.065),vec3(.96),night);
  if(level<-.5)ink=mix(vec3(.86,.90,.96),ink,blend);
  vec3 red=mix(vec3(.91,.075,.065),vec3(1.,.24,.2),night);
  float signal=pow(max(0.,cos(phase*2.4-u*3.6-v*2.3-level*1.7)),24.);
  float accent=max(style.x,signal*style.w);
  if(level<-.5)accent=mix(accent,.92,blend);
  color=vec4(mix(ink,red,accent),style.y*(.44+.56*light)*(1.-.4*burst));
  if(level<-.5)color.a*=1.-.72*blend;
  if(abs(level)<.5)color.a*=1.-.25*blend;
  gl_PointSize=max(1.,style.z*scale*perspective*(.85+.32*light+signal*.5*style.w));
}

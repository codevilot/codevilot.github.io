#version 300 es
precision highp float;
in vec4 vertex;
in vec4 style;
uniform vec2 viewport;
uniform vec3 scan;
uniform float time,blend,turn,tilt,night;
out vec4 color;
flat out float glyph;
flat out vec3 fade;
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
  float burst=0.;
  if(blend>0.){
    float a=(u+1.)*PI+time*.21;
    vec3 center=knot(a);
    vec3 tangent=normalize(knot(a+.001)-knot(a-.001));
    vec3 n=normalize(cross(tangent,vec3(0,0,1)));
    vec3 b=cross(n,tangent);
    float phi=v*1.03+level*2.094+a*2.+phase;
    vec3 tube=center+(n*cos(phi)+b*sin(phi))*(19.+vertex.w*.3);
    tube.xz=spin(tilt+.23*sin(time))*tube.xz;
    tube.xy=spin(turn+time*.36)*tube.xy;
    burst=sin(blend*PI);
    p=mix(p,tube,blend);
    p.xy=spin(burst*(.65+.28*level))*p.xy;
    p.z+=burst*26.*sin(6.*v+u*9.);
  }
  float perspective=1500./(1500.+p.z);
  float scale=min(viewport.x/550.,viewport.y/524.);
  gl_Position=vec4((p.xy*perspective+vec2(0.,-6.))*vec2(2.,-2.)*scale/viewport,p.z*perspective/500.,1.);
  glyph=-1.;
  fade=vec3(0.);
  if(style.z<0.){
    color=vec4(style.x,style.y,style.w,1.-smoothstep(.0,.45,blend));
    return;
  }
  float light=smoothstep(-180.,160.,p.z);
  bool hardware=level<-.5;
  bool character=style.z>=9. && style.z<=14.;
  float signal=pow(max(0.,cos(phase*2.4-u*3.6-v*2.3-level*1.7)),12.);
  float bright=hardware?1.:night;
  vec3 silver=mix(vec3(.065),vec3(.88,.91,.96),bright);
  vec3 red=mix(vec3(.87,.055,.045),vec3(1.,.22,.17),bright);
  vec3 ink=mix(silver,red,max(style.x,signal*style.w));
  float alpha=style.y*(.5+.5*light);
  float size=style.z;
  vec2 delta=(gl_Position.xy-scan.xy)*viewport*.5/scale;
  float reveal=scan.z*(1.-smoothstep(42.,152.,length(delta)));
  if(character){
    float dotSize=max(1.,(hardware?2.:level>.5?2.8:style.z*.38)*scale*perspective);
    if(hardware && vertex.w< -10.)alpha=0.;
    if(reveal>0.){
      float seed=fract(sin(dot(vertex.xy,vec2(41.3,73.7)))*1743.);
      glyph=mod(floor(seed*8.)+floor(time*1.6+seed),8.);
      if(hardware)glyph=mod(glyph,2.);
      size=max(size*scale,8.*min(1.,scale*1.6));
      fade=vec3(reveal,dotSize/(size*perspective),alpha/(.55+.45*light));
      alpha=.55+.45*light;
    }else size=dotSize/perspective;
  }else{
    size*=scale;
    if(level>.5)alpha*=mix(2.6,1.,reveal);
  }
  color=vec4(ink,alpha*(1.-.4*burst));
  if(hardware)color.a*=1.-.72*blend;
  gl_PointSize=max(1.,size*perspective);
}

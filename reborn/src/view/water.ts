/**
 * Течение: струи и пена бегут вдоль русла, сама картина стоит на месте.
 * flow(вдоль, поперёк, падение) → x: светлые струи, y: пена, z: переливы −1…1.
 */
export const FLOW = `
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
vec3 flow(float s,float a,float fall,float time){
  float v=1.6;
  float bend=vn(vec2(s*1.1-time*.9,a*1.5))*.5;
  float n1=vn(vec2(a*mix(3.,5.,fall)+bend,s*mix(1.7,1.1,fall)-time*v*1.5));
  float n2=vn(vec2(a*mix(5.,9.,fall)-bend+7.,s*mix(3.1,1.7,fall)-time*v*2.3));
  float n3=vn(vec2(a*11.+3.,s*4.-time*v*3.6));
  float strand=smoothstep(.52,.86,n1*.55+n2*.45)+.55*smoothstep(.72,.95,n2)*n3;
  float froth=smoothstep(.38,.75,vn(vec2(a*4.+time*.5,s*5.-time*1.6))*.6+vn(vec2(a*7.-time*.7,s*8.-time*2.4))*.4);
  return vec3(strand,froth,n1*1.3+n2*.7-1.);
}`;

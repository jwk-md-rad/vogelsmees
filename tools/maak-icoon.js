// Tekent het app-icoon van Vogelspot: een koolmees in echt 3D (raymarching in WebGL), zon en wolken.
// Gebruik: node maak-icoon.js <uit.png> <maat> [monsters per as] [zoom; groter = meer ruimte eromheen]
const fs = require('fs'), { chromium } = require('playwright');
const [uit, maat = 512, aa = 2, zoom = .98] = process.argv.slice(2);
const FS = `#version 300 es
precision highp float; out vec4 kleur; uniform float M; uniform vec2 J; uniform float Z;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float ell(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float kegel(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 ba=b-a;float l2=dot(ba,ba),rr=r1-r2,a2=l2-rr*rr,il2=1./l2;vec3 pa=p-a;float y=dot(pa,ba),z=y-l2;vec3 q=pa*l2-ba*y;float x2=dot(q,q),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;
 if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;return(sqrt(x2*a2*il2)+y*rr)*il2-r1;}
const vec3 HK=vec3(0.,.34,.12);
vec3 lijfP(vec3 p){p.xy*=rot(-.05);p.xz*=rot(.13);return p;}
vec3 kopP(vec3 p){p=lijfP(p);p-=vec3(0.,-.1,0.);p.xy*=rot(.13);p.xz*=rot(.09);p.yz*=rot(-.03);return p+vec3(0.,-.1,0.);}
// een vleugel: vier dikke veren als een zwaaiende hand
float vleugel(vec3 p,float s,out float langs){p.x*=s;p-=vec3(.60,-.66,-.22);p.xy*=rot(s>0.?-.10:-.12);
 float d=1e9;langs=length(p.xy);
 for(int i=0;i<4;i++){float f=float(i),h=1.02-f*.30,l=1.04-abs(f-.9)*.11;vec2 r=vec2(cos(h),sin(h));
  vec3 e=vec3(r*l,.10-.05*f);d=smin(d,kegel(p*vec3(1.,1.,1.25),vec3(0.),e*vec3(1,1,1.25),.15,.175)*.86,.045);}
 return d;}
// materiaal: 1 kop 2 wang 3 lijf 4 vleugel 5 snavel 6 oog 7 knipoog 8 wolk 9 mond
vec2 mn(vec2 a,vec2 b){return a.x<b.x?a:b;}
float gLangs;
vec2 kaart(vec3 w){
 vec3 p=lijfP(w),h=kopP(w),q=h-HK;
 float kop=ell(q,vec3(.93,.80,.80));
 kop=smin(kop,kegel(h,vec3(.02,1.02,.0),vec3(-.13,1.33,-.06),.13,.05),.16);
 kop=smin(kop,kegel(h,vec3(-.02,1.02,-.04),vec3(.10,1.25,-.10),.11,.045),.12);
 float lijf=ell(p-vec3(0.,-1.02,0.),vec3(.96,.92,.80));
 vec3 c=q;c.x=abs(c.x);c-=vec3(.47,-.27,.43);c.xz*=rot(.55);c.xy*=rot(-.15);
 float wang=ell(c,vec3(.375,.275,.27));
 float naad=smin(kop,lijf,.09);
 vec2 r=vec2(naad,kop<lijf?1.:3.);
 r=mn(r,vec2(smin(wang,naad+.02,.03),wang<naad?2.:r.y));
 float a,b,l1,l2;a=vleugel(p,1.,l1);b=vleugel(p,-1.,l2);gLangs=a<b?l1:l2;
 r=mn(r,vec2(min(a,b),4.));
 // snavel, een beetje open: hij zingt
 vec3 s=q;s.y=s.y;float boven=kegel(s*vec3(.86,1.,1.),vec3(0.,-.07,.72),vec3(0.,-.07,1.20),.175,.035);
 float onder=kegel(s*vec3(.9,1.,1.),vec3(0.,-.23,.68),vec3(0.,-.37,.96),.135,.045);
 r=mn(r,vec2(min(boven,onder)*.9,5.));
 r=mn(r,vec2(ell(s-vec3(0.,-.20,.76),vec3(.12,.09,.16)),9.));
 // rechts een groot glimmend oog, links de knipoog
 vec3 o=q-vec3(.36,.19,.665);o.xz*=rot(.40);o.yz*=rot(.22);
 r=mn(r,vec2(ell(o,vec3(.225,.265,.13)),6.));
 vec3 k=q-vec3(-.37,.13,.70);k.xz*=rot(-.40);k.yz*=rot(.2);
 vec2 kb=vec2(abs(k.x),k.y);float bo=length(kb)-.20;if(k.y<0.)bo=length(kb-vec2(.20,0.));
 r=mn(r,vec2(length(vec2(bo,k.z*.7))-.058,7.));
 return r;}
float bol(vec3 p,vec3 c,float r){return length(p-c)-r;}
float wolk(vec3 p){p.y-=.22;float d=bol(p,vec3(-1.55,-1.72,.35),.62);
 d=smin(d,bol(p,vec3(-.88,-1.66,.75),.50),.10);d=smin(d,bol(p,vec3(-.25,-1.86,1.0),.50),.10);
 d=smin(d,bol(p,vec3(.42,-1.80,.95),.54),.10);d=smin(d,bol(p,vec3(1.08,-1.62,.70),.52),.10);d=smin(d,bol(p,vec3(1.72,-1.70,.3),.62),.10);
 d=smin(d,bol(p,vec3(-1.95,-1.30,-.7),.50),.1);d=smin(d,bol(p,vec3(1.98,-1.25,-.7),.52),.1);
 return smin(d,p.y+2.05,.2);}
vec2 veld(vec3 p){return mn(kaart(p),vec2(wolk(p),8.));}
vec3 nrm(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*veld(p+e.xyy).x+e.yyx*veld(p+e.yyx).x+e.yxy*veld(p+e.yxy).x+e.xxx*veld(p+e.xxx).x);}
float schaduw(vec3 o,vec3 d){float r=1.,t=.04;for(int i=0;i<40;i++){float h=veld(o+d*t).x;r=min(r,9.*h/t);t+=clamp(h,.03,.25);if(r<.005||t>5.)break;}r=clamp(r,0.,1.);return r*r*(3.-2.*r);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=0;i<5;i++){float h=.02+.09*float(i);o+=(h-veld(p+n*h).x)*s;s*=.8;}return clamp(1.-1.15*o,0.,1.);}
vec3 hex(int c){vec3 v=vec3(float((c>>16)&255),float((c>>8)&255),float(c&255))/255.;return pow(v,vec3(2.2));}
vec3 lucht(vec2 u){ // u: -1..1
 vec2 z=u-vec2(0.,.06);float r=length(z),a=atan(z.y,z.x);
 vec3 c=mix(hex(0x0768dc),hex(0x0347b5),smoothstep(.3,1.55,length(u-vec2(0.,.0))));
 float st=smoothstep(-.10,.10,sin(a*14.+.25));c=mix(c,mix(hex(0x2fa8fa),c,smoothstep(.7,1.7,r)),st*.7);
 c=mix(c,hex(0xe8fbff),exp(-max(r-.82,0.)*9.)*.6);
 float ring=smoothstep(.835,.825,r);
 vec3 zon=mix(hex(0xffe23a),hex(0xff8a00),smoothstep(-.75,.95,-z.y*.8+r*.55));
 zon+=vec3(.5,.42,.12)*smoothstep(.09,0.,abs(r-.775))*smoothstep(-.2,.8,z.y);
 return mix(c,zon,ring);}
vec3 omg(vec3 d){ // spiegelbeeld: studiolampen
 vec3 c=mix(hex(0x1c5fb0),hex(0xbfe8ff),smoothstep(-.3,.9,d.y))*.55;
 vec3 l=normalize(vec3(-.55,.75,.62));float a=max(abs(dot(d,normalize(cross(l,vec3(0,1,0))))),abs(dot(d,normalize(cross(l,cross(l,vec3(0,1,0)))))));
 c+=vec3(3.2)*smoothstep(.27,.19,a)*step(0.,dot(d,l));
 c+=hex(0xffc540)*.8*smoothstep(.75,.98,dot(d,normalize(vec3(.8,.25,-.45))));
 return c;}
void main(){
 vec2 u=((gl_FragCoord.xy+J)/M*2.-1.)*Z;
 vec3 ro=vec3(0.,.04,6.4),rd=normalize(vec3(u.x*1.60,u.y*1.60+.02,-6.4));
 float t=3.;vec2 h;bool raak=false;
 for(int i=0;i<150;i++){h=veld(ro+rd*t);if(h.x<.0008){raak=true;break;}t+=h.x*.8;if(t>10.)break;}
 vec3 c=lucht(u);
 if(raak){
  vec3 p=ro+rd*t,n=nrm(p);float m=veld(p).y;kaart(p);float la=gLangs;
  vec3 b=lijfP(p),q=kopP(p)-HK;vec3 al=vec3(1.);float glans=.35,ruw=1.,sss=0.;
  if(m==1.){al=hex(0x15183a);glans=1.15;}
  if(m==2.){al=hex(0xffffff);glans=.25;sss=.25;}
  if(m==3.){float s=b.x;float v=b.z-.36;
   al=mix(hex(0x62a81c),hex(0xffab00),smoothstep(-.02,.03,v));
   al=mix(al,hex(0x15183a),smoothstep(.02,-.02,abs(s)-.105-.10*smoothstep(-.55,-.05,b.y)-.05*smoothstep(-.9,-1.3,b.y))*step(0.,b.z));
   al=mix(al,hex(0x15183a),smoothstep(-.42,-.38,b.y+.16*b.x*b.x*2.));sss=.22;}
  if(m==4.){al=mix(hex(0x7dba30),hex(0x2f8fe0),smoothstep(.44,.48,la));al=mix(al,vec3(1.),smoothstep(.02,-.0,abs(la-.62)-.055));al=mix(al,hex(0x1a5fc4),smoothstep(.90,1.18,la));sss=.2;glans=.4;}
  if(m==5.){al=mix(hex(0xff8a00),hex(0xffb21e),smoothstep(-.2,.05,q.y));glans=.6;sss=.3;}
  if(m==9.){al=hex(0xb3152c);glans=.2;}
  if(m==7.){al=vec3(1.);sss=.5;glans=.2;}
  float ster=0.;
  if(m==6.){vec3 o=q-vec3(.36,.19,.665);o.xz*=rot(.40);o.yz*=rot(.22);al=vec3(1.);
   vec2 e=o.xy-vec2(-.02,-.012);float r=length(e/vec2(.165,.20));al=mix(al,hex(0x0a0b1c),smoothstep(1.04,.96,r));
   al=mix(al,hex(0x1f6fe0),smoothstep(.95,.6,r)*smoothstep(.02,-.09,e.y)*.8);
   ster=max(smoothstep(1.08,.92,length((e-vec2(-.055,.08))/vec2(.062,.072))),smoothstep(1.15,.85,length(e-vec2(.065,-.075))/.030));glans=.7;}
  if(m==8.){al=mix(hex(0x7fc0ff),vec3(.86,.92,.98),smoothstep(-.45,.75,n.y));glans=.03;sss=.2;}
  vec3 L=normalize(vec3(-.55,.85,.75)),v=-rd;float o=ao(p,n);float s=schaduw(p+n*.01,L);
  float d=max(dot(n,L),0.);float w=max((dot(n,L)+.4)/1.4,0.);
  vec3 licht=vec3(1.,.95,.86)*1.75*mix(d,w*.8,sss)*mix(s,1.,sss*.35);
  licht+=mix(hex(0x5aa0e8),hex(0xdff3ff),n.y*.5+.5)*.55*o;
  licht+=hex(0xffd070)*.30*max(-n.y,0.)*o;
  c=al*licht;
  float f=pow(1.-max(dot(n,v),0.),4.);
  vec3 R=reflect(rd,n);
  c+=omg(R)*(.045+.75*f)*glans*o*(m==8.?.3:1.);
  // warme rand van de zon achter hem
  float rand=pow(1.-max(dot(n,v),0.),2.6)*smoothstep(-.1,.7,n.y*.45+abs(n.x)*.75);
  bool zw=m==1.||(m==3.&&al.r<.05);
  if(zw){c+=hex(0x3f9bff)*pow(1.-max(dot(n,v),0.),3.2)*.55*o+hex(0xffd070)*pow(1.-max(dot(n,v),0.),7.)*1.1*o;}
  else c+=hex(0xffcf55)*rand*(m==8.?.10:.55)*o;
  c=mix(c,vec3(1.6),ster);
  if(m==8.)c=mix(c,hex(0x9fd4ff)*1.0,smoothstep(-1.15,-2.0,p.y)*.45);
 }
 c=c*(2.51*c*.82+.03*.9)/(c*(2.43*c*.72+.59*.72)+.14);
 c=pow(clamp(c,0.,1.),vec3(1./2.2));c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.06);
 kleur=vec4(clamp(c,0.,1.),1.);}`;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu-watchdog'] });
  const p = await b.newPage(); p.setDefaultTimeout(0);
  const url = await p.evaluate(async ({ FS, M, A, Z }) => {
    const S = M * A, cv = document.createElement('canvas'); cv.width = cv.height = S;
    const g = cv.getContext('webgl2', { preserveDrawingBuffer: true }), P = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [g.FRAGMENT_SHADER, FS]]) { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) return 'FOUT ' + g.getShaderInfoLog(x); g.attachShader(P, x); }
    g.linkProgram(P); g.useProgram(P); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(g.getAttribLocation(P, 'a'), 2, g.FLOAT, false, 0, 0);
    g.viewport(0, 0, S, S); g.uniform1f(g.getUniformLocation(P, 'M'), S); g.uniform1f(g.getUniformLocation(P, 'Z'), Z); g.enable(g.SCISSOR_TEST);
    const T = 128, px = new Uint8Array(4);
    for (let y = 0; y < S; y += T) for (let x = 0; x < S; x += T) { g.scissor(x, y, T, T); g.drawArrays(g.TRIANGLES, 0, 3); g.readPixels(x, y, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); await new Promise(r => setTimeout(r)); }
    const k = document.createElement('canvas'); k.width = k.height = M; const c = k.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, M, M);
    return k.toDataURL('image/png');
  }, { FS, M: +maat, A: +aa, Z: +zoom });
  if (url.startsWith('FOUT')) { console.log(url); process.exitCode = 1; } else fs.writeFileSync(uit, Buffer.from(url.split(',')[1], 'base64'));
  await b.close();
})();

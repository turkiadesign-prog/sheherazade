/* Our story: the hoopoe, brought to life. The drawing is never redrawn: every frame is the same engraving, softly bent.
   All bends are wide and gradual, and every movement eases in and out, so no part ever looks cut or jerks.
   Units are the drawing's own, 900 x 1173. Without motion or WebGL people see the still drawing. */
// each bird lives on its own: the one on the right is the mirrored drawing and starts with other movements
document.querySelectorAll('.perch').forEach((box,twin)=>{
const img=box.querySelector('img'), off=matchMedia('(prefers-reduced-motion:reduce)'), PAD=.09;
// outline that lifts the bird off the branch, drawn through empty space; only the legs cross it, and they never move
const BIRD=[[60,300],[72,190],[155,110],[225,75],[320,75],[385,112],[424,140],[438,190],[436,222],[424,262],[398,300],[440,312],[490,335],[532,372],[530,390],[470,365],[404,348],[392,380],[414,440],[420,500],[408,560],[372,618],[330,655],[292,680],[262,694],[236,706],[205,738],[182,772],[168,835],[150,890],[136,950],[112,1024],[60,1024],[-5,1004],[-5,955],[30,870],[66,802],[30,800],[40,735],[72,640],[98,555],[136,476],[208,418],[230,372],[150,368],[80,340]];
let gl,cv,U={},seen=false,raf=0,last=0;
let art,made,tries=0,checked=0;
const make=async()=>{
  try{await img.decode()}catch(e){return false}
  cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:false});if(!gl)return false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o}, p=gl.createProgram();
  // the picture file is 939.3 x 1212.5 units with a clear margin of 19.6 on every side
  gl.attachShader(p,sh(gl.VERTEX_SHADER,`#version 300 es
uniform float pad;out vec2 v;void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=(vec2(q.x,1.-q.y)*(1.+2.*pad)-pad)*vec2(939.3,1212.5)-19.64;gl_Position=vec4(q*2.-1.,0,1);}`));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;uniform sampler2D art,cut;out vec4 o;
uniform float sway,nod,lean,head,crest,tail,breath,lid,time;
vec2 turn(vec2 p,vec2 c,float a){float s=sin(-a),k=cos(a);p-=c;return c+vec2(k*p.x-s*p.y,s*p.x+k*p.y);} // turns the picture clockwise by a
float near(vec2 p,vec2 c,float r){vec2 d=(p-c)/r;return exp(-dot(d,d));}
float ease(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*x*(x*(6.*x-15.)+10.);}
// four sharp readings inside every screen pixel instead of one soft one keep the engraved lines crisp
vec4 fine(vec2 p,sampler2D m,float keep){vec2 x=dFdx(p),y=dFdy(p);vec4 s=vec4(0);
  for(int i=0;i<4;i++){vec2 k=i==0?vec2(.125,.375):i==1?vec2(-.375,.125):i==2?vec2(.375,-.125):vec2(-.125,-.375);vec2 u=(p+x*k.x+y*k.y+19.64)/vec2(939.3,1212.5);float c=texture(m,u).a;s+=texture(art,u,-1.25)*mix(1.-c,c,keep);}
  return s*.25;}
void main(){
  float h=1.-v.y/1173.;vec2 p=turn(v,vec2(45.,1165.),sway*(.35*h+.65*h*h)); // the branch bends more towards its end
  vec2 q=turn(p,vec2(575.,520.),nod*near(p,vec2(735.,260.),330.));
  q=vec2(730.,300.)+(q-vec2(730.,300.))/(1.+.35*nod*near(q,vec2(730.,280.),230.));
  vec4 back=fine(q,cut,0.);
  float free=1.-near(p,vec2(275.,700.),70.); // the feet hold on
  vec2 b=turn(p,vec2(300.,705.),lean*free);
  b=turn(b,vec2(178.,740.),tail*ease(-40.,330.,dot(b-vec2(165.,745.),vec2(-.381,.925))));
  b=vec2(290.,560.)+(b-vec2(290.,560.))/(1.+breath*free*near(b,vec2(290.,545.),240.));
  b+=near(b,vec2(170.,620.),170.)*vec2(sin(b.y*.022-time*1.25),.5*cos(b.x*.026-time*1.05))*1.5; // air in the wing feathers
  b=turn(b,vec2(290.,480.),head*ease(660.,300.,b.y));
  vec2 d=b-vec2(300.,300.);float r=length(d), a=atan(d.y,d.x);if(a<1.2)a+=6.2831853;
  float m=(a-4.36)/1.6;a+=crest*(a-4.36)*exp(-m*m*m*m*m*m)*ease(30.,190.,r);b=vec2(300.,300.)+r*vec2(cos(a),sin(a)); // the crest opens and closes like a fan
  b.y=312.+(b.y-312.)*(1.+1.7*lid*near(b,vec2(337.,312.),23.)); // the eye narrows softly
  vec4 bird=fine(b,cut,1.);
  o=bird+back*(1.-bird.a);
}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(gl.getShaderInfoLog(gl.getAttachedShaders(p)[1]));return false}
  gl.useProgram(p);['pad','art','cut','sway','nod','lean','head','crest','tail','breath','lid','time'].forEach(n=>U[n]=gl.getUniformLocation(p,n));
  art=picture(gl,0,img,Math.max(1200,Math.round(box.clientWidth*Math.min(devicePixelRatio||1,3)*1.3)));if(!art)return false;
  const m=document.createElement('canvas');m.width=939;m.height=1212;const x=m.getContext('2d');x.beginPath();BIRD.forEach(([a,b],i)=>i?x.lineTo(a+19.64,b+19.64):x.moveTo(a+19.64,b+19.64));x.fill();if(!picture(gl,1,m))return false;
  gl.uniform1i(U.art,0);gl.uniform1i(U.cut,1);gl.uniform1f(U.pad,PAD);cv.addEventListener('webglcontextlost',()=>drop(true));box.append(cv);checked=t;return true;
};
// a movement never starts or stops suddenly: the target is smoothed first, then followed without overshoot
const part=(s,x=0)=>({to:x,m:x,x,v:0,s}), P={head:part(2.6),lean:part(2),crest:part(2.2),tail:part(2.3),nod:part(1.5)};
const calm=(o,dt)=>{o.m+=(o.to-o.m)*(1-Math.exp(-dt*o.s*2));const a=(o.m-o.x)*o.s*o.s*4-o.v*o.s*4;o.v+=a*dt;o.x+=o.v*dt};
let t=twin*4.3,queue=[],lid=0,blink=2.5+twin*6,look=0,lookTo=0,lookT=-9;
const at=(s,f)=>queue.push([t+s,f]), rnd=(a,b)=>a+Math.random()*(b-a);
const ACTS={
  look(){P.head.to=-.055;P.crest.to=.03;at(2.3,()=>{P.head.to=.035;P.crest.to=0});at(4.4,()=>P.head.to=0);return 5.6},
  smell(){P.lean.to=.026;P.head.to=.07;P.crest.to=-.07;at(1.3,()=>P.nod.to=.03);at(2.6,()=>P.head.to=.045);at(3.5,()=>{P.head.to=.075;P.nod.to=.012});at(5,()=>{P.lean.to=0;P.head.to=-.025;P.crest.to=.06;P.nod.to=0});at(7,()=>{P.head.to=0;P.crest.to=0});return 8.4},
  crest(){P.crest.to=-.09;P.head.to=.03;at(1.5,()=>{P.crest.to=.08;P.head.to=-.045;P.tail.to=.03});at(3.9,()=>{P.crest.to=0;P.head.to=0;P.tail.to=0});return 5.2},
  tail(){P.tail.to=-.05;P.head.to=.02;at(1.3,()=>P.tail.to=.03);at(2.7,()=>{P.tail.to=0;P.head.to=0});return 3.8}
};
const ORDER=['crest','look','smell','tail','look','crest','smell'];let n=twin*3,nextAct=t+1+twin*1.7;
const play=k=>{queue=[];nextAct=t+ACTS[k]()+rnd(.4,1.6)};
const live=dt=>{
  t+=dt;queue=queue.filter(([s,f])=>s>t||(f(),false));if(t>nextAct)play(ORDER[n++%ORDER.length]);
  for(const o of Object.values(P)){calm(o,dt/2);calm(o,dt/2)}
  look+=((t-lookT<3?lookTo:0)-look)*(1-Math.exp(-dt*1.6));
  if(t>blink+.36)blink=t+rnd(2.4,6);const b=(t-blink)/.36;lid=b>0&&b<1?Math.sin(b*Math.PI)**2:0;
};
const paint=()=>{
  const W=box.clientWidth*(1+2*PAD), d=Math.min(devicePixelRatio||1,3,1700/W), w=Math.round(W*d), h=Math.round(box.clientHeight*(1+2*PAD)*d);
  if(cv.width!==w||cv.height!==h||cv.dataset.x!==String(innerWidth)){ // sits exactly on the screen's own pixels, so nothing is softened
    const r=box.getBoundingClientRect(), edge=twin?-r.right:r.left, x=edge-box.clientWidth*PAD, y=r.top+scrollY-box.clientHeight*PAD;
    cv.width=w;cv.height=h;cv.dataset.x=innerWidth;cv.style.cssText=`width:${w/d}px;height:${h/d}px;left:${Math.round(x*d)/d-edge}px;top:${Math.round(y*d)/d-r.top-scrollY}px`}
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
  const wind=Math.sin(t*.55)*.013+Math.sin(t*.93+1)*.007, late=Math.sin(t*.55-.8)*.013+Math.sin(t*.93)*.007; // the flower, tail and crest answer the wind a moment later
  const set={sway:wind,nod:P.nod.x+late*1.5,lean:P.lean.x-wind*.3,head:P.head.x+look-late*.45,crest:P.crest.x+Math.sin(t*.8)*.012,tail:P.tail.x+late*.8,breath:Math.sin(t*1.9)*.011+.004,lid,time:t};
  for(const k in set)gl.uniform1f(U[k],set[k]);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);box.classList.add('live');
};
// back to the still drawing: when the phone takes the memory away, or when the visitor has gone to another page
const drop=again=>{
  cancelAnimationFrame(raf);raf=0;last=0;box.classList.remove('live');const old=gl, c=cv;gl=cv=art=made=undefined;
  c?.remove();if(!again)old?.getExtension('WEBGL_lose_context')?.loseContext();
  if(again&&seen&&tries++<3)setTimeout(run,900);
};
const run=async()=>{if(!seen||off.matches||document.hidden)return;const m=made??=make();if(!await m){if(made===m){cv?.remove();gl?.getExtension('WEBGL_lose_context')?.loseContext();gl=cv=undefined}return}if(made===m&&seen&&!raf)raf=requestAnimationFrame(loop)};
const loop=ms=>{if(!seen||off.matches){raf=0;last=0;return}if(t>checked+4){checked=t;if(!picture.good(gl,art))return drop(true)}live(Math.min(.04,last?(ms-last)/1000:.016));last=ms;paint();raf=requestAnimationFrame(loop)};
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)run();else if(!box.offsetWidth&&gl)drop()}).observe(box);
document.addEventListener('visibilitychange',()=>{checked=-9;run()});
off.addEventListener('change',()=>box.classList.remove('live'));
addEventListener('pointermove',e=>{if(!seen||e.pointerType==='touch')return;const r=box.getBoundingClientRect(), x=e.clientX-(r.left+r.width*(twin?.63:.37)), y=e.clientY-(r.top+r.height*.27);lookTo=Math.max(-.045,Math.min(.05,Math.atan2(y,Math.max(160,Math.abs(x)))*.09));lookT=t},{passive:true});
box.addEventListener('click',()=>{if(raf)play('crest')});
});

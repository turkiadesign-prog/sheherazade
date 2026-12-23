/* Home page: the fern grows from the footer, behind the photos of the gallery, up into the indigo section.
   Its picture is the brand drawing with eight more of its own leaf pairs added along the stem. The drawing is laid on a strip that follows its stem, and only the turning of the stem
   and a light wave through the leaves are animated. Without motion or WebGL people see the still drawing. */
(()=>{
const band=document.getElementById('band'), box=document.getElementById('frond'), img=box.firstElementChild, off=matchMedia('(prefers-reduced-motion:reduce)');
// the stem, traced on the drawing (543 x 1828), with how far the leaves reach on its outer and inner side
const raw=[[328,1828,235,215],[337,1759,235,215],[347,1691,232,205],[341,1622,230,215],[330.0,1553,230,212],[314.5,1436,230,212],[299.0,1319,230,212],[283.5,1202,230,212],[268.0,1085,230,212],[252.5,968,230,212],[237.0,851,230,212],[221.5,734,230,212],[206,617,230,215],[196,549,225,205],[192,480,215,190],[196,412,205,170],[205,343,195,140],[222,274,180,108],[246,206,165,92],[277,151,150,76],[318,106,125,56],[363,85,100,46],[403,88,88,34],[447,104,80,32],[482,137,66,34],[502,180,40,34],[494,217,38,32],[468,243,34,32],[437,244,32,28.5],[410,226,30,24],[399,203,30,20],[407,184,28,17],[424,181,26,14],[437,192,24,12],[435,204,20,8]];
const N=320, M=6, cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const fine=[];for(let i=0;i<raw.length-1;i++)for(let k=0;k<30;k++)fine.push(raw[0].map((_,q)=>cr((raw[i-1]||raw[i])[q],raw[i][q],raw[i+1][q],(raw[i+2]||raw[i+1])[q],k/30)));
// the strip stops where the small eye of the curl begins; the eye itself is one solid piece on its end
fine.length=fine.reduce((b,q,i)=>i>fine.length*.6&&Math.hypot(q[0]-399,q[1]-203)<Math.hypot(fine[b][0]-399,fine[b][1]-203)?i:b,fine.length-1)+1;
const EYE=[[420,181],[369,221],[399,206.5],[419,197],[424,207],[427,214.5],[441,216.5],[450,211],[456.5,197],[455,174],[425,154],[380,161],[365,195]];
const acc=[0];for(let i=1;i<fine.length;i++)acc.push(acc[i-1]+Math.hypot(fine[i][0]-fine[i-1][0],fine[i][1]-fine[i-1][1]));
const LEN=acc[acc.length-1], ds=LEN/N, S=[];
for(let i=0,k=0;i<=N;i++){const l=Math.min(i*ds,LEN);while(k<acc.length-2&&acc[k+1]<l)k++;const f=(l-acc[k])/(acc[k+1]-acc[k]||1);S.push(fine[k].map((v,q)=>v+(fine[k+1][q]-v)*f))}
const ang=[];for(let i=0;i<=N;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(N,i+1)];let t=Math.atan2(b[1]-a[1],b[0]-a[0]);if(i)while(t<ang[i-1]-Math.PI)t+=2*Math.PI;ang.push(t)}
const seg=[];for(let i=0;i<N;i++)seg.push(Math.atan2(S[i+1][1]-S[i][1],S[i+1][0]-S[i][0]));for(let i=1;i<N;i++)while(seg[i]<seg[i-1]-Math.PI)seg[i]+=2*Math.PI;
let U=0;while(U<N&&seg[U]<-.12)U++; // from here the stem can roll
const turn=seg.map((a,i)=>i?a-seg[i-1]:a);
const clamp=t=>Math.max(0,Math.min(1,t)), io=t=>(t=clamp(t),t*t*t*(t*(6*t-15)+10));
const cols=2*M+1, strip=(N+1)*cols, verts=new Float32Array((strip+EYE.length)*4), idx=[];
for(let i=0;i<N;i++)for(let j=0;j<cols-1;j++){const a=i*cols+j,b=a+cols;idx.push(a,b,a+1,a+1,b,b+1)}
for(let i=1;i<EYE.length;i++)idx.push(strip,strip+i,strip+(i%(EYE.length-1))+1);
let gl,cv,R,W=0,H=0,left=0,top=0,k=1,seen=false,raf=0,last=0,t=0,made,art,tries=0,checked=0;
const make=async()=>{
  try{await img.decode()}catch(e){return false}
  cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:true});if(!gl)return false;
  const sh=(y,s)=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);return o}, p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;in vec2 u;uniform vec2 r;out vec2 v;void main(){v=u;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0,1);}`));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;uniform sampler2D t;out vec4 o;void main(){if(v.x<.001||v.x>.999||v.y<.0003||v.y>.9998)discard;o=texture(t,v,-.5);}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);R=gl.getUniformLocation(p,'r');
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());[['a',0],['u',8]].forEach(([n,o])=>{const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,16,o)});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  art=picture(gl,0,img,Math.max(800,Math.round(box.offsetWidth*Math.min(devicePixelRatio||1,2)*1.3)));if(!art)return false;
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);cv.addEventListener('webglcontextlost',()=>drop(true));box.append(cv);size();checked=t;return true;
};
const size=()=>{if(!cv||!band.clientWidth)return;const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;k=box.offsetWidth/543;left=box.offsetWidth*.14;top=box.offsetHeight*.04;cv.width=Math.round(W*d);cv.height=Math.round(H*d)};
const paint=()=>{
  // on arrival the curl rolls up from half open; afterwards it opens and closes a little, like breathing
  const roll=.55+.45*io((t-.2)/3.4), breath=io((t-2.6)/3)*(.5-.5*Math.cos((t-2.6)*.78)), wind=.6*Math.sin(t*.72)+.4*Math.sin(t*1.16+1.2), wide=band.clientWidth>860, sway=wide?.115:.082, wave=wide?2.7:2.9, curl=wide?.58:.46;
  let x=left+S[0][0]*k, y=top+S[0][1]*k, a=0, prev=0, o=0;
  for(let i=0;i<=N;i++){
    let next=prev;const s=i/N;
    if(i<N){let f=1;if(i>U){const r=(i-U)/(N-U);f=roll+(1-roll)*.35*(1-r)-curl*breath*(.35+.65*r)}a+=turn[i]*f;next=a+sway*wind*Math.min(1,i/U)**1.6+.034*Math.sin(t*1.2-s*8)*s}
    const an=i?i<N?(prev+next)/2:prev:next, nx=Math.sin(an), ny=-Math.cos(an), rx=Math.sin(ang[i]), ry=-Math.cos(ang[i]);
    const calm=1-io((i/U-.74)/.3); // the leaves wave one after the other up the stem; the thick curl does not
    for(let j=0;j<cols;j++){const e=(j-M)/M, d=e<0?e*S[i][3]:e*S[i][2], w=calm*e*e*wave*(5.5*Math.sin(t*1.45-s*17+(e<0?1.6:0))+2.5*Math.sin(t*.85+s*26));
      verts[o++]=x+(nx*d+Math.cos(an)*w)*k;verts[o++]=y+(ny*d+Math.sin(an)*w)*k;verts[o++]=(S[i][0]+rx*d)/543;verts[o++]=(S[i][1]+ry*d)/1828}
    if(i<N){x+=Math.cos(next)*ds*k;y+=Math.sin(next)*ds*k;prev=next}
  }
  const w=prev-ang[N], c=Math.cos(w)*k, n=Math.sin(w)*k;
  for(const [u,v] of EYE){const p=u-S[N][0], q=v-S[N][1];verts[o++]=x+p*c-q*n;verts[o++]=y+p*n+q*c;verts[o++]=u/543;verts[o++]=v/1828}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(R,W,H);
  gl.bufferData(gl.ARRAY_BUFFER,verts,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);band.classList.add('live');
};
// back to the still drawing: when the phone takes the memory away, or when the visitor has gone to another page
const drop=again=>{
  cancelAnimationFrame(raf);raf=0;last=0;band.classList.remove('live');const old=gl, c=cv;gl=cv=art=made=undefined;
  c?.remove();if(!again)old?.getExtension('WEBGL_lose_context')?.loseContext();
  if(again&&seen&&tries++<3)setTimeout(run,900);
};
const run=async()=>{if(!seen||off.matches||document.hidden)return;const m=made??=make();if(!await m){if(made===m){cv?.remove();gl?.getExtension('WEBGL_lose_context')?.loseContext();gl=cv=undefined}return}if(made===m&&seen&&!raf){size();raf=requestAnimationFrame(loop)}};
const loop=now=>{if(!seen||off.matches){raf=0;last=0;return}if(t>checked+4){checked=t;if(!picture.good(gl,art))return drop(true)}t+=last?Math.min(.04,(now-last)/1000):0;last=now;paint();raf=requestAnimationFrame(loop)};
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)run();else if(!box.offsetWidth&&gl)drop()},{threshold:.06}).observe(box);
document.addEventListener('visibilitychange',()=>{checked=-9;run()});
new ResizeObserver(size).observe(box);off.addEventListener('change',()=>band.classList.remove('live'));
})();

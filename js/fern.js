/* Reservations. The fern keeps its exact drawing at rest. When the card opens, its curl unrolls,
   sweeps over the top of the card and rolls up again around it, the way a real fern does.
   The drawing is laid on a strip that follows its stem; only the turning of the stem is animated. */
(()=>{
const $=i=>document.getElementById(i), bk=$('bk'), card=$('bk-card'), img=$('fern'), poster=$('poster'), layers=[$('fern-back'),$('fern-front')], cv=$('wrap');
const still=matchMedia('(prefers-reduced-motion:reduce)'), OPEN=3000, SHUT=1900, UP=150; // UP: room above the section for the leaf tips
// the stem, traced on the drawing (533.4 x 892), with how far the leaves reach on its outer and inner side
const raw=[[204,892,235,215],[213,823,235,215],[223,755,232,205],[217,686,230,215],[206,617,230,215],[196,549,225,205],[192,480,215,190],[196,412,205,170],[205,343,195,140],[222,274,180,108],[246,206,165,92],[277,151,150,76],[318,106,125,56],[363,85,100,46],[403,88,88,34],[447,104,80,32],[482,137,66,34],[502,180,40,34],[494,217,38,32],[468,243,34,32],[437,244,32,28.5],[410,226,30,24],[399,203,30,20],[407,184,28,17],[424,181,26,14],[437,192,24,12],[435,204,20,8]];
const N=170, M=6, cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
const fine=[];for(let i=0;i<raw.length-1;i++)for(let k=0;k<30;k++)fine.push(raw[0].map((_,q)=>cr((raw[i-1]||raw[i])[q],raw[i][q],raw[i+1][q],(raw[i+2]||raw[i+1])[q],k/30)));
// the strip stops where the small eye of the curl begins; the eye itself is one solid piece on its end
fine.length=fine.reduce((b,q,i)=>i>fine.length*.6&&Math.hypot(q[0]-399,q[1]-203)<Math.hypot(fine[b][0]-399,fine[b][1]-203)?i:b,fine.length-1)+1;
const EYE=[[420,181],[369,221],[399,206.5],[419,197],[424,207],[427,214.5],[441,216.5],[450,211],[456.5,197],[455,174],[425,154],[380,161],[365,195]];
const acc=[0];for(let i=1;i<fine.length;i++)acc.push(acc[i-1]+Math.hypot(fine[i][0]-fine[i-1][0],fine[i][1]-fine[i-1][1]));
const LEN=acc[acc.length-1], ds=LEN/N, S=[];
for(let i=0,k=0;i<=N;i++){const l=Math.min(i*ds,LEN);while(k<acc.length-2&&acc[k+1]<l)k++;const f=(l-acc[k])/(acc[k+1]-acc[k]||1);S.push(fine[k].map((v,q)=>v+(fine[k+1][q]-v)*f))}
const ang=[];for(let i=0;i<=N;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(N,i+1)];let t=Math.atan2(b[1]-a[1],b[0]-a[0]);if(i)while(t<ang[i-1]-Math.PI)t+=2*Math.PI;ang.push(t)}
const seg=[];for(let i=0;i<N;i++)seg.push(Math.atan2(S[i+1][1]-S[i][1],S[i+1][0]-S[i][0]));for(let i=1;i<N;i++)while(seg[i]<seg[i-1]-Math.PI)seg[i]+=2*Math.PI;
let U=0;while(U<N&&seg[U]<-.12)U++; // from here the stem lies over the card and can roll
const turn=seg.map((a,i)=>i?a-seg[i-1]:a);
const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.max(0,Math.min(1,t)), io=t=>(t=clamp(t),t*t*t*(t*(6*t-15)+10)), out=t=>1-Math.pow(1-clamp(t),3);

let gl,prog,L={},ok=false,geo,p=0,raf=0;
const cols=2*M+1, strip=(N+1)*cols, verts=new Float32Array((strip+EYE.length)*4), idx=[];
for(let i=0;i<N;i++)for(let j=0;j<cols-1;j++){const a=i*cols+j,b=a+cols;idx.push(a,b,a+1,a+1,b,b+1)}
for(let i=1;i<EYE.length;i++)idx.push(strip,strip+i,strip+(i%(EYE.length-1))+1);
const start=()=>{
  if(ok||gl===null)return ok;
  gl=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:true});if(!gl)return gl=null,false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;in vec2 u;uniform vec2 r;out vec2 v;out vec2 x;void main(){v=u;x=a;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0,1);}`));
  // everything on the drawing below the cut between two leaves passes behind the card, the curl stays in front
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;in vec2 x;uniform sampler2D t;uniform vec4 c;out vec4 o;
void main(){if(v.x<.001||v.x>.999||v.y<.0006||v.y>.9994)discard;if(v.y>.3458&&x.x>c.x&&x.x<c.z&&x.y>c.y&&x.y<c.w)discard;o=texture(t,v);}`));
  gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return gl=null,false;
  gl.useProgram(prog);['r','c'].forEach(n=>L[n]=gl.getUniformLocation(prog,n));
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());[['a',0],['u',8]].forEach(([n,o])=>{const l=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,16,o)});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);return ok=true;
};
// the drawing is 533.4 x 892: its stem runs left of x 243, its curl hangs down to y 268
const measure=()=>{
  const W=bk.clientWidth, phone=W<=860, side=phone?Math.max(30,(W-600)/2):0, k=phone?Math.min(1,(W-side-10)/290):1, cw=phone?W-2*side:Math.min(590,W-283), left=phone?side-243*k:Math.max(10,(W-243-cw)/2+(W>1000?-20:0)), top=phone?0:-34; // on phones the card sits exactly in the middle
  const cl=left+243*k, ct=top+150*k;
  bk.style.setProperty('--curl',(268-150)*k+'px');
  card.style.cssText+=`;left:${cl}px;top:${ct}px;width:${cw}px`;
  layers.forEach(l=>l.style.cssText+=`;left:${left}px;top:${top}px;width:${533.4*k}px;height:${892*k}px`);
  const b=bk.getBoundingClientRect(), i=img.getBoundingClientRect(), k0=i.height/892;
  const shutH=poster.offsetTop+poster.offsetHeight+parseFloat(getComputedStyle(bk).paddingBottom), openH=Math.max(ct+card.offsetHeight,top+892*k)+(phone?64:80);
  geo={W,H:Math.max(shutH,openH)+UP,shutH,openH,k0,k1:k,b0:[i.left-b.left+S[0][0]*k0,i.top-b.top+S[0][1]*k0+UP],b1:[left+S[0][0]*k,top+S[0][1]*k+UP],c:[cl,ct+UP,cw,card.offsetHeight]};
  const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*d);cv.height=Math.round(geo.H*d);cv.style.cssText=`top:${-UP}px;width:${W}px;height:${geo.H}px`;
};
const draw=()=>{
  const g=geo, m=io(p/.42), k=mix(g.k0,g.k1,m), sway=Math.sin(Math.PI*clamp(p/.5))*-.2+Math.sin(Math.PI*clamp((p-.42)/.5))*.075;
  let x=mix(g.b0[0],g.b1[0],m), y=mix(g.b0[1],g.b1[1],m), t=0, o=0, prev=0;
  for(let i=0;i<=N;i++){
    let next=prev;
    if(i<N){
      let f=1;if(i>U){const r=(i-U)/(N-U), a=io((p-.13*(1-r))/.3), c=clamp((p-.44-.2*r)/.34);f=1-.93*a*(1-io(c))+.05*Math.sin(Math.PI*out(c))*c}
      t+=turn[i]*f;next=t+sway*Math.min(1,i/U)**1.5;
    }
    const an=i?i<N?(prev+next)/2:prev:next, nx=Math.sin(an), ny=-Math.cos(an), rx=Math.sin(ang[i]), ry=-Math.cos(ang[i]);
    for(let j=0;j<cols;j++){const e=(j-M)/M, d=e<0?e*S[i][3]:e*S[i][2];verts[o++]=x+nx*d*k;verts[o++]=y+ny*d*k;verts[o++]=(S[i][0]+rx*d)/533.4;verts[o++]=(S[i][1]+ry*d)/892}
    if(i<N){x+=Math.cos(next)*ds*k;y+=Math.sin(next)*ds*k;prev=next}
  }
  const w=prev-ang[N], cs=Math.cos(w)*k, sn=Math.sin(w)*k;
  for(const [u,v] of EYE){const a=u-S[N][0], b=v-S[N][1];verts[o++]=x+a*cs-b*sn;verts[o++]=y+a*sn+b*cs;verts[o++]=u/533.4;verts[o++]=v/892}
  const [cx,cy,cw,ch]=g.c, q=io((p-.3)/.5);
  card.style.clipPath=p>=1?'none':`inset(0 0 ${(1-q)*100}% 0)`;card.style.setProperty('--in',io((p-.66)/.24));
  if(!ok)return;
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform2f(L.r,g.W,g.H);gl.uniform4f(L.c,cx,cy,cx+cw,cy+ch*q);
  gl.bufferData(gl.ARRAY_BUFFER,verts,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
};
const go=(to,done)=>{
  cancelAnimationFrame(raf);const from=p, T=still.matches||!ok?0:(to?OPEN:SHUT)*Math.abs(to-from);let t0;bk.classList.remove('set');
  const step=t=>{t0??=t;p=T?mix(from,to,clamp((t-t0)/T)):to;draw();if(p!==to)raf=requestAnimationFrame(step);else done()};
  raf=requestAnimationFrame(step);
};
const top=()=>scrollTo({top:0,behavior:still.matches?'auto':'smooth'});
$('bk-open').addEventListener('click',async()=>{
  try{await Promise.all([img,...layers.map(l=>l.firstElementChild)].map(i=>i.decode()))}catch(e){}
  if(bk.classList.contains('open'))return;
  start();measure();bk.style.height=geo.shutH+'px';bk.offsetHeight;draw();
  bk.classList.add('open','bent');bk.style.height=geo.openH+'px';$('bk-open').setAttribute('aria-expanded','true');
  top();$('bk-h').focus({preventScroll:true});go(1,()=>bk.classList.add('set')); // at rest the untouched drawing takes over
});
$('bk-shut').addEventListener('click',()=>{
  measure();draw();bk.classList.remove('open');bk.style.height=geo.shutH+'px';$('bk-open').setAttribute('aria-expanded','false');top();
  go(0,()=>{bk.classList.remove('bent');bk.style.height='';$('bk-open').focus({preventScroll:true})});
});
const refit=()=>{if(bk.classList.contains('open')&&bk.clientWidth){measure();bk.style.height=geo.openH+'px';if(p>=1)draw()}};
new ResizeObserver(refit).observe(card);addEventListener('resize',refit);
})();

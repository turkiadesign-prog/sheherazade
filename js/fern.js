/* Reservations. The fern waits on the poster with a soft movement, always the exact drawing. When the card opens, its curl unrolls,
   sweeps over the top of the card and rolls up again around it, the way a real fern does.
   While it wraps the card a new stem, made of its own leaf pairs, grows up from the footer and carries it.
   The drawing is laid on a strip that follows its stem; only the turning of the stem and a light wave in the leaves are animated. */
(()=>{
const $=i=>document.getElementById(i), bk=$('bk'), card=$('bk-card'), img=$('fern'), poster=$('poster'), layers=[$('fern-back'),$('fern-front')], view=bk.closest('[data-view]');
let cv=$('wrap');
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
const mix=(a,b,t)=>a+(b-a)*t, clamp=t=>Math.max(0,Math.min(1,t)), io=t=>(t=clamp(t),t*t*t*(t*(6*t-15)+10)), out=t=>1-Math.pow(1-clamp(t),3), ease2=t=>(t=clamp(t),t*(2-t));

let gl,art,arm,prog,L={},ok=false,off=false,geo,p=0,raf=0,last=0,t=0,run=null,seen=false,checked=0;
// the carrying stem: the long drawing below the point where both drawings are the same (y 617), traced from there down
const J=S.findIndex(q=>q[1]<=617), R=140, LOW=[], low0=[[222,734,230,212],[206,617,230,215],[221.5,734,230,212],[330,1553,230,212],[341,1622,230,215],[347,1691,232,205],[337,1759,235,215],[328,1828,235,215]];
{const P=[S[J]];for(const q of low0.slice(2)){const a=P[P.length-1];if(q[1]>a[1])P.push(q)}
 const A=[0];for(let i=1;i<P.length;i++)A.push(A[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));LOW.push(...[P,A])}
const LMAX=LOW[1][LOW[1].length-1];
const lowAt=l=>{const [P,A]=LOW;let k=0;while(k<A.length-2&&A[k+1]<l)k++;const f=(l-A[k])/(A[k+1]-A[k]);return P[k].map((v,q)=>v+(P[k+1][q]-v)*f)};
const cols=2*M+1, strip=(N+1)*cols, F=5, verts=new Float32Array((strip+EYE.length)*F), vlow=new Float32Array((R+1)*cols*F), idx=[], ilow=[];
for(let i=0;i<N;i++)for(let j=0;j<cols-1;j++){const a=i*cols+j,b=a+cols;idx.push(a,b,a+1,a+1,b,b+1)}
for(let i=1;i<EYE.length;i++)idx.push(strip,strip+i,strip+(i%(EYE.length-1))+1);
for(let i=0;i<R;i++)for(let j=0;j<cols-1;j++){const a=i*cols+j,b=a+cols;ilow.push(a,b,a+1,a+1,b,b+1)}
const long=new Image(), fetchLong=()=>{if(!long.src)long.src='img/fern-long.webp'};
const start=()=>{
  if(ok&&!picture.good(gl,art))drop();
  if(ok||off)return ok;
  gl=cv.getContext('webgl2',{premultipliedAlpha:true,antialias:true});if(!gl){off=true;return false}
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};prog=gl.createProgram();
  gl.attachShader(prog,sh(gl.VERTEX_SHADER,`#version 300 es
in vec2 a;in vec2 u;in float f;uniform vec2 r;out vec2 v;out vec2 x;out float q;void main(){v=u;x=a;q=f;gl_Position=vec4(a.x/r.x*2.-1.,1.-a.y/r.y*2.,0,1);}`));
  // everything on the drawing below the cut between two leaves passes behind the card, the curl stays in front
  gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;in vec2 v;in vec2 x;in float q;uniform sampler2D t;uniform vec4 c;uniform float cut,floor_;out vec4 o;
void main(){if(x.y>floor_||v.x<.001||v.x>.999||v.y<.0006||v.y>.9994)discard;if(v.y>cut&&x.x>c.x&&x.x<c.z&&x.y>c.y&&x.y<c.w)discard;o=texture(t,v)*q;}`));
  gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS)){off=true;return false}
  gl.useProgram(prog);['r','c','cut','floor_'].forEach(n=>L[n]=gl.getUniformLocation(prog,n));
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());[['a',2,0],['u',2,8],['f',1,16]].forEach(([n,k,o])=>{const l=gl.getAttribLocation(prog,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,F*4,o)});
  const all=new Uint16Array([...idx,...ilow]);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,all,gl.STATIC_DRAW);
  art=picture(gl,0,img);if(!art){drop();off=true;return false}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);checked=t;return ok=true;
};
// the long drawing joins once it has arrived; without it the fern simply wraps as before
const addLong=()=>{if(ok&&!arm&&long.complete&&long.naturalWidth)arm=picture(gl,0,long)||undefined};
// gives the memory back, with a fresh sheet for the next time; until then people see the still drawing
const drop=()=>{
  cancelAnimationFrame(raf);raf=0;last=0;const g=gl;ok=false;gl=art=arm=undefined;bk.classList.remove('alive');
  const n=cv.cloneNode();cv.replaceWith(n);cv=n;g?.getExtension('WEBGL_lose_context')?.loseContext();watch();
};
const watch=()=>cv.addEventListener('webglcontextlost',e=>{if(e.target===cv&&ok){drop();if(run)finish();else if(p>=1)bk.classList.add('set');else setTimeout(wake,900)}});watch();
// the drawing is 533.4 x 892: its stem runs left of x 243, its curl hangs down to y 268
const measure=open=>{
  const W=bk.clientWidth, phone=W<=860, side=phone?Math.max(30,(W-600)/2):0, k=phone?Math.min(1,(W-side-10)/290):1, cw=phone?W-2*side:Math.min(590,W-283), left=phone?side-243*k:Math.max(10,(W-243-cw)/2+(W>1000?-20:0)), top=phone?0:-34; // on phones the card sits exactly in the middle
  const cl=left+243*k, ct=top+150*k;
  bk.style.setProperty('--curl',(268-150)*k+'px');
  card.style.cssText+=`;left:${cl}px;top:${ct}px;width:${cw}px`;
  layers.forEach(l=>l.style.cssText+=`;left:${left}px;top:${top}px;width:${533.4*k}px;height:${892*k}px`);
  const b=bk.getBoundingClientRect(), i=img.getBoundingClientRect(), k0=i.height/892;
  const shutH=poster.offsetTop+poster.offsetHeight+parseFloat(getComputedStyle(bk).paddingBottom), openH=Math.max(ct+card.offsetHeight,top+892*k)+(phone?118:120);
  geo={W,H:(open?Math.max(shutH,openH):shutH)+UP,shutH,openH,k0,k1:k,phone,b0:[i.left-b.left+S[0][0]*k0,i.top-b.top+S[0][1]*k0+UP],b1:[left+S[0][0]*k,top+S[0][1]*k+UP],c:[cl,ct+UP,cw,card.offsetHeight]};
  const d=Math.min(devicePixelRatio||1,2), w=Math.round(W*d), h=Math.round(geo.H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  cv.style.cssText=`top:${-UP}px;width:${W}px;height:${geo.H}px`;
};
const draw=()=>{
  const g=geo, [cx,cy,cw,ch]=g.c, q=io((p-.3)/.5);
  card.style.clipPath=p>=1?'none':`inset(0 0 ${(1-q)*100}% 0)`;card.style.setProperty('--in',io((p-.66)/.24));
  if(!ok)return;addLong();
  const m=io(p/.42), k=mix(g.k0,g.k1,m), rest=still.matches?0:1-io(p/.3), alive=still.matches?0:1; // rest: how much it moves like on the poster
  const wind=.6*Math.sin(t*.66)+.4*Math.sin(t*1.07+1.2), breath=.5-.5*Math.cos(t*.7);
  const sway=Math.sin(Math.PI*clamp(p/.5))*-.2+Math.sin(Math.PI*clamp((p-.42)/.5))*.075+rest*.036*wind;
  const gone=arm?io((p-.18)/.1):0; // the short foot of the stem hands over to the long one
  let x=mix(g.b0[0],g.b1[0],m), y=mix(g.b0[1],g.b1[1],m), a=0, o=0, prev=0, jx,jy,ja,jd;const x0=x, y0=y;
  for(let i=0;i<=N;i++){
    let next=prev;
    if(i<N){
      let f=1;if(i>U){const r=(i-U)/(N-U), a=io((p-.13*(1-r))/.3), c=clamp((p-.44-.2*r)/.34);f=1-.93*a*(1-io(c))+.05*Math.sin(Math.PI*out(c))*c-rest*.2*breath*(.35+.65*r)}
      a+=turn[i]*f;next=a+sway*Math.min(1,i/U)**1.5;
    }
    const an=i?i<N?(prev+next)/2:prev:next, nx=Math.sin(an), ny=-Math.cos(an), rx=Math.sin(ang[i]), ry=-Math.cos(ang[i]), s=i/N, calm=alive*(.35+.65*rest)*(1-io((i/U-.74)/.3));
    if(i===J){jx=x;jy=y;ja=an;jd=ang[i]}
    for(let j=0;j<cols;j++){const e=(j-M)/M, d=e<0?e*S[i][3]:e*S[i][2], w=calm*e*e*(7*Math.sin(t*1.3-s*12+(e<0?1.6:0))+3*Math.sin(t*.75+s*19));
      verts[o++]=x+(nx*d+Math.cos(an)*w)*k;verts[o++]=y+(ny*d+Math.sin(an)*w)*k;verts[o++]=(S[i][0]+rx*d)/533.4;verts[o++]=(S[i][1]+ry*d)/892;verts[o++]=i<J?1-gone:1}
    if(i<N){x+=Math.cos(next)*ds*k;y+=Math.sin(next)*ds*k;prev=next}
  }
  const w=prev-ang[N], cs=Math.cos(w)*k, sn=Math.sin(w)*k;
  for(const [u,v] of EYE){const a=u-S[N][0], b=v-S[N][1];verts[o++]=x+a*cs-b*sn;verts[o++]=y+a*sn+b*cs;verts[o++]=u/533.4;verts[o++]=v/892;verts[o++]=1}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  const foot=bk.offsetHeight+UP; // the edge of the footer, which moves down while the card opens
  gl.uniform2f(L.r,g.W,g.H);gl.uniform4f(L.c,cx,cy,cx+cw,cy+ch*q);gl.uniform1f(L.floor_,p>0?foot:1e5);
  if(arm&&p>.02){ // the carrying stem, laid from its joint with the fern down to the footer
    const len=Math.max(300,(Math.max(foot,g.openH+UP)-jy)/k+70), dl=len/R, sc=Math.min(1,LMAX/len), front=mix(len,-470,out((p-.02)/.36)**1.3), lean=g.phone?.125:.012, foot0=Math.atan2(jy-y0,jx-x0), up=mix(foot0,-Math.PI/2-lean,io((p-.3)/.3)); // it first follows the foot it takes over from, then stands up
    let X=jx,Y=jy,n=0;const row0=S[J];
    for(let i=0;i<=R;i++){
      const l=i*dl, z=lowAt(l*sc), e0=io(l/230), aa=mix(ja,up,e0)+.012*Math.sin(l/len*Math.PI)*wind*alive, ta=mix(jd,-1.7026,io(l/90)), nx=Math.sin(aa), ny=-Math.cos(aa), rx=Math.sin(ta), ry=-Math.cos(ta), grow=ease2((l-front)/460), s=J/N-l/LEN;
      for(let j=0;j<cols;j++){const e=(j-M)/M, d=e<0?e*z[3]:e*z[2], w=alive*(.35+.65*rest)*e*e*(7*Math.sin(t*1.3-s*12+(e<0?1.6:0))+3*Math.sin(t*.75+s*19));
        vlow[n++]=X+(nx*d*grow+Math.cos(aa)*w*grow)*k;vlow[n++]=Y+(ny*d*grow+Math.sin(aa)*w*grow)*k;vlow[n++]=(z[0]+rx*d)/543;vlow[n++]=(z[1]+ry*d)/1828;vlow[n++]=grow>0?1:0}
      X-=Math.cos(aa)*dl*k;Y-=Math.sin(aa)*dl*k;
    }
    gl.bindTexture(gl.TEXTURE_2D,arm);gl.uniform1f(L.cut,0);gl.bufferData(gl.ARRAY_BUFFER,vlow,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,ilow.length,gl.UNSIGNED_SHORT,idx.length*2);
  }
  gl.bindTexture(gl.TEXTURE_2D,art);gl.uniform1f(L.cut,.3458);gl.bufferData(gl.ARRAY_BUFFER,verts,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);
};
// one clock for everything: the soft movement on the poster, the wrapping, and the light wave afterwards
const finish=()=>{const r=run;run=null;p=r.to;draw();r.done()};
const tick=now=>{
  raf=0;const dt=last?Math.min(.04,(now-last)/1000):0;last=now;t+=dt;
  if(!run&&(!seen||!ok||still.matches||!bk.offsetWidth)){last=0;return}
  if(ok&&t>checked+4){checked=t;if(!picture.good(gl,art)){drop();if(run)finish();else if(p>=1)bk.classList.add('set');return}}
  if(run){run.t0??=now;p=run.T?mix(run.from,run.to,clamp((now-run.t0)/run.T)):run.to;if(p===run.to){finish();if(!raf)raf=requestAnimationFrame(tick);return}}
  draw();raf=requestAnimationFrame(tick);
};
const go=(to,done)=>{bk.classList.remove('set');run={from:p,to,done,T:still.matches||!ok?0:(to?OPEN:SHUT)*Math.abs(to-p)};if(!raf){last=0;raf=requestAnimationFrame(tick)}};
const wake=async()=>{
  if(!seen||still.matches||document.hidden)return;fetchLong();
  try{await Promise.all([img.decode(),document.fonts.ready])}catch(e){return}
  if(!seen||raf||!bk.offsetWidth||!start())return;
  if(p>0){if(p>=1)bk.classList.remove('set')}else{measure(false);draw();bk.classList.add('alive')}
  last=0;raf=requestAnimationFrame(tick);
};
const top=()=>scrollTo({top:0,behavior:still.matches?'auto':'smooth'});
$('bk-open').addEventListener('click',async()=>{
  fetchLong();try{await Promise.all([img,...layers.map(l=>l.firstElementChild)].map(i=>i.decode()));await Promise.race([long.decode(),new Promise(r=>setTimeout(r,1200))])}catch(e){}
  if(bk.classList.contains('open'))return;
  start();measure(true);bk.style.height=geo.shutH+'px';bk.offsetHeight;draw();
  bk.classList.add('open','bent');bk.style.height=geo.openH+'px';$('bk-open').setAttribute('aria-expanded','true');
  top();$('bk-h').focus({preventScroll:true});go(1,()=>{if(!ok)bk.classList.add('set')}); // without the moving fern the untouched drawing takes over
});
$('bk-shut').addEventListener('click',()=>{
  measure(true);draw();bk.classList.remove('open');bk.style.height=geo.shutH+'px';$('bk-open').setAttribute('aria-expanded','false');top();
  go(0,()=>{bk.classList.remove('bent');bk.style.height='';if(ok&&!still.matches){measure(false);draw();bk.classList.add('alive')}$('bk-open').focus({preventScroll:true})});
});
const refit=()=>{if(!bk.clientWidth)return;if(bk.classList.contains('open')){measure(true);bk.style.height=geo.openH+'px';if(p>=1)draw()}else if(ok&&!run&&p===0){measure(false);draw()}};
new ResizeObserver(refit).observe(card);addEventListener('resize',refit);
new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen)wake();else if(!bk.offsetWidth&&ok&&!run){const open=p>=1;drop();if(open)bk.classList.add('set')}}).observe(bk);
document.addEventListener('visibilitychange',wake);still.addEventListener('change',()=>{if(p===0)bk.classList.toggle('alive',ok&&!still.matches);wake()});
})();

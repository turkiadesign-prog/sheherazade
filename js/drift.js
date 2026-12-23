/* Light blue section: the peacocks stay pinned in the middle while the photos float up past them, each at its own speed. */
(()=>{
const box=document.getElementById('drift'), figs=[...box.querySelectorAll('.fl')], calm=matchMedia('(prefers-reduced-motion:reduce)');
const SPEED=[0,0,.22,-.04,.2,-.12,.22,0]; // the first two and the last sit still in the section, so they arrive and leave together with it
let on=false,raf=0,at=[];
const measure=()=>at=figs.map(f=>[f.offsetTop,f.offsetHeight]);
const soft=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
const paint=()=>{
  raf=0;const top=box.getBoundingClientRect().top, H=innerHeight;
  figs.forEach((f,i)=>{
    const mid=top+at[i][0]+at[i][1]/2-H/2, y=mid*SPEED[i], seen=i<2?1:soft((H/2+at[i][1]*.35-(mid+y))/(H*.34)); // appears as it comes in from below
    f.style.transform=`translate3d(0,${y.toFixed(1)}px,0) scale(${(.9+.1*seen).toFixed(3)})`;f.style.opacity=seen.toFixed(3);
  });
};
const ask=()=>{if(on&&!raf&&!calm.matches)raf=requestAnimationFrame(paint)};
const reset=()=>{measure();if(calm.matches)figs.forEach(f=>f.style.cssText='');else ask()};
new IntersectionObserver(([e])=>{on=e.isIntersecting;box.classList.toggle('on',on);if(on)reset()},{rootMargin:'20% 0px'}).observe(box);
addEventListener('scroll',ask,{passive:true});addEventListener('resize',reset);calm.addEventListener('change',reset);
})();

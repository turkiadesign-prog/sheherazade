/* Puts a drawing into a WebGL texture, safely. Phones that are short of memory sometimes hand back a solid black picture;
   so the drawing goes in at the size it is really shown, the result is looked at, and if it is not right the page keeps the still drawing. */
const picture=(gl,unit,src,maxW=1e4)=>{
  const w0=src.naturalWidth||src.width, h0=src.naturalHeight||src.height;
  for(let go=0;go<3;go++){
    const s=Math.min(1,maxW/w0)*(go===2?.6:1), c=document.createElement('canvas');c.width=Math.round(w0*s);c.height=Math.round(h0*s);
    const x=c.getContext('2d');if(!x)continue;x.imageSmoothingQuality='high';x.drawImage(src,0,0,c.width,c.height);
    while(gl.getError()&&!gl.isContextLost());
    const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const bad=gl.getError();t.w=c.width;t.h=c.height;c.width=c.height=0;
    if(!bad&&picture.good(gl,t))return t;
    gl.deleteTexture(t);if(gl.isContextLost())break;
  }
  return null;
};
// every drawing has clear corners and something solid across its middle; a failed one has neither
picture.good=(gl,t)=>{
  if(gl.isContextLost())return false;
  const f=gl.createFramebuffer(), px=new Uint8Array(4), row=new Uint8Array(t.w*4);let ok=true;gl.bindFramebuffer(gl.FRAMEBUFFER,f);
  for(const l of[0,2]){gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,l);
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){ok=false;break}
    gl.readPixels(1,1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(px[3]>9)ok=false;
    if(!l){gl.readPixels(0,t.h>>1,t.w,1,gl.RGBA,gl.UNSIGNED_BYTE,row);let any=false;for(let i=3;i<row.length;i+=4)if(row[i]>200){any=true;break}if(!any)ok=false}}
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(f);return ok&&!gl.getError();
};

{
for(const q of document.querySelectorAll('.liq'))q.addEventListener('pointermove',e=>{const r=q.getBoundingClientRect();q.style.setProperty('--x',e.clientX-r.left+'px');q.style.setProperty('--y',e.clientY-r.top+'px')});
const tb=document.querySelector('.tabs'),ta=[...tb.querySelectorAll('a')],ln=tb.querySelector('.lens'),base=Math.max(0,ta.findIndex(a=>a.hasAttribute('aria-current')));let on=base;
const slide=i=>{if(i===on)return;on=i;ln.style.setProperty('--i',i);ta.forEach((a,k)=>a.classList.toggle('at',k===i));ln.classList.remove('go');void ln.offsetWidth;ln.classList.add('go')};
ta.forEach((a,i)=>{a.addEventListener('pointerenter',()=>slide(i));a.addEventListener('focus',()=>slide(i))});
tb.addEventListener('pointerleave',()=>slide(base));tb.addEventListener('focusout',e=>{if(!tb.contains(e.relatedTarget))slide(base)});
// Chromium bends what is behind the lens; other browsers keep the plain glass
const bend=()=>{const w=ln.offsetWidth,h=ln.offsetHeight,R=24,B=9,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-w/2+R,qy=Math.abs(py)-h/2+R,ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),e=-(l+Math.min(Math.max(qx,qy),0)-R);
  let nx=0,ny=0;if(l>0){nx=ax/l;ny=ay/l}else if(qx>qy)nx=1;else ny=1;const m=e<B&&e>0?(1-e/B)**2:0,o=(j*w+i)*4;
  d.data[o]=128-127*m*nx*Math.sign(px);d.data[o+1]=128-127*m*ny*Math.sign(py);d.data[o+2]=128;d.data[o+3]=255}
 x.putImageData(d,0,0);const f=document.getElementById('bendmap');f.setAttribute('href',c.toDataURL());f.setAttribute('width',w);f.setAttribute('height',h);ln.style.backdropFilter='url(#bend)'};
if(window.chrome&&CSS.supports('backdrop-filter','url(#bend)')){bend();addEventListener('resize',bend)}

if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('video').forEach(v=>{v.removeAttribute('autoplay');v.pause();v.controls=true});
// full-size image viewer
const lb=document.getElementById('lb');
if(lb){const im=lb.querySelector('img');
 document.querySelectorAll('[data-zoom]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();im.src=a.dataset.zoom;im.alt=a.querySelector('img').alt;lb.showModal()}));
 lb.addEventListener('click',()=>lb.close())}
}

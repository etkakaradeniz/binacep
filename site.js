const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const menu=q('#menu'),nav=q('nav'),lang=q('.lang')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>{
 if(!lang.contains(e.target))lang.open=false
 toggle(menu.contains(e.target)&&!nav.classList.contains('open'))
})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(lang.open)lang.querySelector('summary').focus();if(nav.classList.contains('open'))menu.focus();toggle(false);lang.open=false}})
const gallery=q('.gallery'),modal=q('dialog')
if(gallery){
 const shots=all('.shot'),tabs=all('.tabs [aria-pressed]')
 let index=0
 tabs.forEach(tab=>tab.onclick=()=>{
 tabs.forEach(t=>t.setAttribute('aria-pressed',t===tab))
 gallery.classList.toggle("tablet",tab.textContent==="iPad")
 shots.forEach((s,i)=>s.firstElementChild.src=''+tab.textContent+(i+1)+'.webp')
 })
 function show(n){
 index=(n+shots.length)%shots.length
 const img=shots[index].firstElementChild
 modal.querySelector('img').src=img.src
 modal.querySelector('img').alt=modal.querySelector('b').textContent=img.alt
 if(!modal.open)modal.showModal()
 }
 shots.forEach((s,i)=>s.onclick=()=>show(i))
 q('.close').onclick=()=>modal.close()
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 for(const [cls,d] of [['.prev',-1],['.next',1]]){
 q('dialog '+cls).onclick=()=>show(index+d)
 q('.tabs '+cls).onclick=()=>{
 const x=gallery.scrollLeft,end=gallery.scrollWidth-gallery.clientWidth
 gallery.scrollTo({left:d>0&&x>=end-1?0:d<0&&x<1?end:x+d*(shots[1].offsetLeft-shots[0].offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 }
 modal.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)}

 let touch
 modal.addEventListener('touchstart',e=>{
   touch=e.touches.length===1 ? e.touches[0] : null
 },{passive:true})
 modal.addEventListener('touchend',e=>{
   if(!touch || e.touches.length || window.visualViewport?.scale>1)return
   const dx=e.changedTouches[0].clientX-touch.clientX
   const dy=e.changedTouches[0].clientY-touch.clientY
   if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5)show(index+(dx<0?1:-1))
   touch=null
 },{passive:true})
}

const up=q('.to-top')
const links=all('nav a[href^="#"]')
const alternate=lang.querySelector('a')
const target=alternate.getAttribute('href')
let current
function updatePosition(){
 up.classList.toggle('shown',window.scrollY>260)
 if(!links.length||lang.open)return
 const active=links.filter(a=>q(a.hash).getBoundingClientRect().top<=145).pop()
 const hash=q('#contact').getBoundingClientRect().top<=145?'#contact':active?.hash
 if(hash===current)return
 current=hash
 links.forEach(a=>a.hash===hash?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 alternate.setAttribute('href',target+(hash && hash!=='#home'?hash:''))
}
window.addEventListener('scroll',updatePosition,{passive:true})
window.addEventListener('resize',updatePosition)
window.addEventListener('pageshow',updatePosition)
document.addEventListener('focusin',e=>{
 if(!lang.contains(e.target))lang.open=false
 if(!nav.contains(e.target)&&!menu.contains(e.target))toggle(false)
})
updatePosition()
lang.addEventListener('toggle',()=>{if(!lang.open)updatePosition()})

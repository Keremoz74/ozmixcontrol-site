const frames=['1_mixer','2_eq','7_sends','8_monfx','9_regain','3_personal','5_setlist','10_settings']
// preload every tour image so the tablet and phone change together
const tourCache={}
function tourImg(src){if(!tourCache[src]){const im=new Image();im.src=src;tourCache[src]=im.decode?im.decode().catch(()=>{}):Promise.resolve()}return tourCache[src]}
addEventListener('load',()=>setTimeout(()=>frames.forEach(f=>{tourImg('tablet_'+f+'.png');tourImg('phone_'+f+'.webp')}),400))
let tourSeq=0
function tour(i){
 const tabs=document.querySelectorAll('.tabs button')
 tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)))
 const pad='tablet_'+frames[i]+'.png',mob='phone_'+frames[i]+'.webp',seq=++tourSeq
 Promise.all([tourImg(pad),tourImg(mob)]).then(()=>{
  if(seq!==tourSeq)return
  $('pad').src=pad
  $('mobile').src=mob
  $('pad').alt=tabs[i].textContent
  document.querySelector('.gear').classList.toggle('phoneRight',frames[i]==='2_eq')
 })
}
function featureZoom(b){
 const img=b.querySelector('img')
 modal(esc(img.alt),'<img style="width:100%;max-height:72dvh;object-fit:contain" src="'+img.getAttribute('src')+'" alt="">',true)
}
function zoomTour(){featureZoom(document.querySelector('.gear'))}
function restorePage(){
 const i=pages.indexOf(location.hash.slice(1))
 tab=i<0?4:i
 reset()
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',restorePage)
if(location.hash)restorePage()

const frames=['1_mixer','2_eq','7_sends','8_monfx','9_regain','3_personal','5_setlist','10_settings']
function tour(i){
 const tabs=document.querySelectorAll('.tabs button')
 tabs.forEach((b,n)=>b.setAttribute('aria-pressed',String(i===n)))
 $('pad').src='tablet_'+frames[i]+'.png'
 $('pad').alt=document.querySelectorAll('.tabs button')[i].textContent
 $('mobile').src='phone_'+frames[i]+'.webp'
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

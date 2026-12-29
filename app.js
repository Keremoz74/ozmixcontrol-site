const files=[
  "tablet_6_gain.png",
  "tablet_5_setlist.png",
  "tablet_3_personal.png",
  "tablet_2_eq.png",
  "tablet_1_mixer.png",
  "phone_5_setlist.webp",
  "phone_3_personal.webp",
  "phone_2_eq.webp",
  "phone_1_mixer.webp",
  "Windows_4_fx_rack.webp"
];
const $=id=>document.getElementById(id),icons=['M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z','M3 5h18M3 12h18M3 19h18','M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5','M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5','M10 3a7 7 0 1 0 .01 0M15 15l6 6','M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6','M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4','M5 3v9m0 4v5m7-18v3m0 4v11m7-18v11m0 4v3M2 14h6m1-6h6m1 8h6','M9 4H3v16h6zM15 4h6v16h-6z','M4 4l16 16M20 4 4 20','M4 4h16v16H4zM4 17l6-6 4 4 2-2 4 4M15 8h1']
const ic=i=>'<svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>',esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),slug=x=>x.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,90)||'ozmix'
const models=products.map(p=>({b:p.brand,s:p.series,n:p.model,f:p.family,spec:p.spec,u:'Mikser seçimi'}))
const uses=['Tablet','Telefon','Windows','Mikser seçimi','Simge','Tanıtım','Web'],names=['','Mikser','Kanal EQ','Kişisel mix','FX Rack','Setlist','Gain asistanı']
let data=[4,3,9,2,8,7,6,5,1,0].map(i=>{let src=files[i],k=src.split('_')[1];return {src,n:names[k],b:k==1?'Behringer':'OzMix Control',s:k==1?'X32':'Genel',u:uses[i<5?0:i==9?2:1],ext:src.split('.')[1]}})
const catalog=products.map(p=>({b:p.brand,s:p.series,n:p.model,u:'Mikser seçimi',src:p.path,ext:p.ext,source:p.source,productId:p.path}))
function mergeCatalog(items){for(const x of items){const current=catalog.find(c=>c.productId===x.productId);if(current)x.s=current.s}
 for(const item of items)if(item.b==='PreSonus'&&item.s==='StudioLive')item.s='StudioLive 32S'
return items.concat(catalog.filter(p=>!items.some(x=>x.productId===p.productId||x.src===p.src)))}
data=mergeCatalog(data)
let tab=4,list=false,shown=[]
const brands=[...new Set([...models.map(x=>x.b),'OzMix Control'])],options=(arr,value)=>arr.map(x=>'<option '+(value===x?'selected':'')+'>'+esc(x)+'</option>').join(''),filter=(id,title,arr)=>$(id).innerHTML='<option value="">'+title+'</option>'+options(arr)
filter('brand','Tüm markalar',brands);filter('use','Kullanım alanı',uses)
function seriesOptions(b){return [...models.filter(x=>!b||x.b===b).map(x=>x.s),...(!b||b==='OzMix Control'?['Genel']:[])]}
function modelOptions(b){
 const all=models.filter(m=>!b||m.b===b)
 return [...new Set(all.flatMap(m=>[m.f,m.s]))]
}
function reset(){preKind=0;focusIndex=0;desk=0;q.value=brand.value=use.value='';filter('series','Tüm seriler ve modeller',tab===1?modelOptions(''):seriesOptions(''));draw()}
brand.onchange=()=>{preKind=0;filter('series','Tüm seriler ve modeller',tab===1?modelOptions(brand.value):seriesOptions(brand.value));draw()}
q.oninput=series.onchange=use.onchange=()=>{preKind=0;draw()}
const pages=['library','mixers','faq','guide','home','apps','contact']
const pageNames=['Uygulama Görselleri','Desteklenen Mikserler','Sıkça Sorulan Sorular','Kullanım Kılavuzu','Ana Sayfa','Apps','İletişim']
const menuButton=$('menuButton')
function menuOpen(open){nav.classList.toggle('opened',open);menuButton.setAttribute('aria-expanded',String(open))}
menuButton.onclick=()=>menuOpen(!nav.classList.contains('opened'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('opened')){menuOpen(false);menuButton.focus()}})
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target)&&!menuButton.contains(e.target))menuOpen(false)})
function go(i){if(location.hash!=='#'+pages[i])history.pushState(null,'','#'+pages[i]);tab=i;reset();window.scrollTo(0,0)}
const promos=[
 ['Türkçe · 1:00','promo-tr.mp4?v=2','tr'],
 ['English · 1:00','promo-en.mp4?v=2','en'],
 ['Sessiz demo · 0:20','ozmix-control.mp4','tr']
]
const bg=$('backdrop')
let stopped=matchMedia('(prefers-reduced-motion: reduce)').matches
bg.muted=true
function motionLabel(){
 const label=bg.paused?'Arka plan videosunu oynat':'Arka plan videosunu duraklat'
 $('motion').title=label
 $('motion').setAttribute('aria-label',label)
 $('motion').textContent=bg.paused?'▶':'Ⅱ'
}
bg.onpause=bg.onplaying=motionLabel
function syncMotion(){
 if(stopped||tab!==4||document.hidden||dlg.open||scrollY>innerHeight*.8)bg.pause()
 else bg.play().catch(motionLabel)
 motionLabel()
}
function toggleMotion(){stopped=!bg.paused;syncMotion()}
// the background only plays while the top of the page is in view (lighter scrolling on phones)
let heroIn=scrollY<=innerHeight*.8
addEventListener('scroll',()=>{const now=scrollY<=innerHeight*.8;if(now!==heroIn){heroIn=now;syncMotion()}},{passive:true})
document.addEventListener('visibilitychange',syncMotion)
const guides={
 tr:[['Bölüm 1','Başlarken','Bağlanma, mikser ekranı ve monitör mixleri','1:45','videos/OzMix-rehber-1-baslarken'],
     ['Bölüm 2','Kanal ve ses','EQ, dinamikler, efektler, gain ve metreler','1:47','videos/OzMix-rehber-2-kanal-ve-ses'],
     ['Bölüm 3','Sahne araçları','Snapshot, setlist, kişisel monitör ve fazlası','1:35','videos/OzMix-rehber-3-sahne-araclari']],
 en:[['Part 1','Getting started','Connecting, the mixer screen and monitor mixes','1:41','videos/OzMix-guide-1-getting-started'],
     ['Part 2','Channels and sound','EQ, dynamics, effects, gain and meters','1:38','videos/OzMix-guide-2-channels-and-sound'],
     ['Part 3','Show tools','Snapshots, setlists, personal monitoring and more','1:32','videos/OzMix-guide-3-show-tools']]
}
let videoSection=0,guideLang='tr'
function movie(){
 bg.pause()
 guideLang=locale==='tr'?'tr':'en'
 modal('Tanıtım videoları','<div class="vsec" role="tablist"><button role="tab" onclick="showSection(0)">Kısa tanıtım</button><button role="tab" onclick="showSection(1)">Kullanım rehberi</button></div><div id="vbody"></div><video controls playsinline preload="metadata"></video><div id="vparts"></div>',true)
 dlg.onclose=()=>{const player=dlg.querySelector('video');if(player){player.pause();player.removeAttribute('src');player.load()}dlg.onclose=null;syncMotion()}
 showSection(videoSection)
}
function showSection(n){
 videoSection=n
 dlg.querySelectorAll('.vsec button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(n===j));b.setAttribute('aria-selected',String(n===j))})
 const body=$('vbody'),parts=$('vparts')
 if(n===0){
  body.innerHTML='<div class="promos">'+promos.map(([label],i)=>'<button onclick="playPromo('+i+')">'+label+'</button>').join('')+'</div>'
  parts.innerHTML=''
  playPromo(locale==='tr'?0:1)
 }else{
  body.innerHTML='<div class="promos"><button onclick="showGuide(\'tr\')">Türkçe</button><button onclick="showGuide(\'en\')">English</button></div>'
  showGuide(guideLang)
 }
}
function showGuide(l){
 guideLang=l
 dlg.querySelectorAll('#vbody .promos button').forEach((b,j)=>b.setAttribute('aria-pressed',String(['tr','en'][j]===l)))
 $('vparts').innerHTML='<div class="vparts">'+guides[l].map(([n,t,d,len,f],i)=>'<button class="vpart" lang="'+l+'" onclick="playGuide('+i+')"><img src="'+f+'.jpg" alt="" loading="lazy"><span><small translate="no">'+n+' · '+len+'</small><b translate="no">'+t+'</b><em translate="no">'+d+'</em></span></button>').join('')+'</div>'
 playGuide(0,false)
}
function playGuide(i,autoplay=true){
 const player=dlg.querySelector('video')
 const [n,t,,,f]=guides[guideLang][i]
 dlg.querySelectorAll('.vpart').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 player.lang=guideLang
 player.setAttribute('aria-label',n+' · '+t)
 if(player.getAttribute('src')!==f+'.mp4?v=2'){player.src=f+'.mp4?v=2';player.poster=f+'.jpg'}
 if(autoplay)player.play().catch(()=>{})
}
function playPromo(i){
 const player=dlg.querySelector('video')
 dlg.querySelectorAll('#vbody .promos button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 const [label,src,lang]=promos[i]
 player.lang=lang
 player.setAttribute('aria-label',label)
 player.removeAttribute('poster')
 if(player.getAttribute('src')!==src)player.src=src
 player.play().catch(()=>{})
}
icons.push('M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14')
lens.innerHTML=ic(4)
function draw(){
document.body.dataset.room=tab
$('duo').hidden=tab!==1
brand.hidden=true
if(tab!==1)$('duo').innerHTML=''
if(tab>1){
 $('studio').hidden=true
 $('studio').innerHTML=''
 grid.innerHTML=''
 meta.innerHTML=''
 shown=[]
}
series.hidden=tab===0
use.hidden=tab===1
q.placeholder=tab===0?'Görsel ara…':'Marka, seri veya görsel ara…'
use.querySelector('option[value=""]').textContent='Kullanım alanı'
for(let opt of use.options)opt.hidden=tab===0&&opt.value==='Mikser seçimi'

$('home').hidden=tab!==4;syncMotion()
$('stores').hidden=tab!==5;document.querySelector('.title').hidden=tab>=4
menuOpen(false)
$('faq').hidden=tab!==2
$('contact').hidden=tab!==6
nav.innerHTML=[4,5,0,1,3,2,6].map(i=>'<button class="'+(tab===i?'on':'')+'" onclick="go('+i+')">'+pageNames[i]+'</button>').join('')
$('lessons').hidden=tab!==3&&tab!==4; $('guides').hidden=tab!==3
for(const item of [grid,meta,document.querySelector('.bar')])item.hidden=tab>=2
nav.querySelector('.on').setAttribute('aria-current','page')
document.querySelector('.title').hidden=tab>=4||tab===2
if(tab>=4||tab===2)return
if(tab===3){
heading.textContent='Kullanım Kılavuzu'
desc.textContent='OzMix Control kılavuzunu istediğin dilde aç veya indir.'
return
}
heading.textContent=pageNames[tab]
desc.textContent=tab?'Bağlantı ve kontrol seçeneklerini model bazında karşılaştır.':''
views.innerHTML=['Izgara','Liste'].map((x,i)=>'<button title="'+x+'" class="icon '+(i==list?'on':'')+'" onclick="list='+i+';draw()">'+ic(i)+'</button>').join('')
let a=tab===1?models.flatMap(m=>{let v=data.filter(x=>x.b===m.b&&x.s===m.s&&x.u==='Mikser seçimi');return v.length?v:[m]}):data.filter(x=>x.u!=='Mikser seçimi')
shown=a.filter(x=>(tab!==1||!preKind||(preKind===2)===x.s.endsWith("R"))&&(!brand.value||x.b===brand.value)&&(!series.value||x.s===series.value||(tab===1&&models.some(m=>m.s===x.s&&m.f===series.value)))&&(!use.value||x.u===use.value)&&(tab?[x.b,x.s,x.n,x.u,models.find(m=>m.s===x.s)?.f||""]:[x.n,x.u]).flatMap(v=>[v,tx(v)]).join(' ').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9а-я一-鿿ぁ-ヿ]/g,'').includes(q.value.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9а-я一-鿿ぁ-ヿ]/g,'')))
renderStudio()
meta.innerHTML='<b>'+shown.length+' '+(tab===1?'kart':'görsel')+'</b>'
if(tab===1)renderDuo()







grid.className=list?'list':''
if(!shown.length){
 grid.innerHTML='<div class="noResults"><p>Sonuç bulunamadı.</p><button onclick="reset()">Filtreleri sıfırla</button></div>'
 return
}
grid.innerHTML=shown.map((x,i)=>!x.src?plate(x,i):tab===1?productCard(x,i):`<article><button class="art" onclick="preview(shown[${i}])"><img alt="${esc(x.n)}" src="${x.src}"></button><div class="row info"><div><b>${esc(x.n)}</b><p style="--dot:#49dcff">${x.u}</p></div><button class="end icon" title="Büyüt" onclick="preview(shown[${i}])">${ic(5)}</button></div></article>`).join('')
}


function modal(t,h,w=false){dlg.className=w?'wide':'';dlg.innerHTML='<div class="row"><h2>'+esc(t)+'</h2><button class="icon end" title="Kapat" onclick="dlg.close()">'+ic(9)+'</button></div>'+h;dlg.showModal()}
function preview(x){modal(x.n,'<img src="'+x.src+'"><p>'+(x.u==='Mikser seçimi'?x.b+' · '+x.s+' · ':'')+x.u+'</p>'+(x.source?'<p><a style="color:#54dfff" target="_blank" rel="noopener" href="'+esc(x.source)+'">Görsel kaynağı ↗</a></p>':''),true)}
reset()

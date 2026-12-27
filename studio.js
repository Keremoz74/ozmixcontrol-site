let preKind=0,focusIndex=0
const shades=['#b499ff','#ffce59','#ff924c','#36e1ce','#ff7587','#5cbaff']
const palette=['#39e5ce','#b499ff','#57adff','#ffbd4c','#69e1d2','#f98194']
function spectrum(seed){
 let path=''
 for(let i=0;i<98;i++){
 const t=i/98,h=2+Math.sin(t*Math.PI)**1.5*(12+23*Math.sin(t*9+seed)**2)*(0.3+0.7*Math.abs(Math.cos(i*13.1+seed*19)))
 path+='M'+(2+i*4)+' '+(40-h)+'v'+h*2
 }
 return '<svg aria-hidden="true" class="wave" viewBox="0 0 392 80" preserveAspectRatio="none"><path d="'+path+'"/></svg>'
}
function brandPick(i){q.value=series.value="";brand.value=brands[i]||'';brand.onchange()}
function shiftFocus(step){focusIndex=(focusIndex+step+shown.length)%shown.length;renderStudio()}
let groups=[],activeGroup=0,desk=0,other=4
const captions=['','Kanal seviyelerini ve ana çıkışı aynı ekranda izle.','Vokalden bas gitara, her kanalın frekans dengesini ayarla.','Sahnede kendi kulaklık miksini oluştur.','Reverb, delay ve kompresör ayarlarını tek panelden yönet.','Sıradaki şarkıyı, tempoyu ve sahne notlarını takip et.','Ölçülen giriş seviyeleriyle önerilen kazanç değerlerini karşılaştır.']
function scene(i){focusIndex=shown.indexOf(groups[i][0]);renderStudio()}

function renderStudio(){
 const deck=$('studio')
 deck.hidden=tab>1||(!shown.length&&tab===0)
 if(deck.hidden)return
 if(tab===1){renderDesk(deck);return}
 focusIndex%=shown.length
 const buckets=new Map()
 for(let x of shown){
 const k=files.includes(x.src)?x.src.split('_')[1]:x
 if(!buckets.has(k))buckets.set(k,[])
 buckets.get(k).push(x)
 }
 groups=[...buckets.values()]
 activeGroup=groups.findIndex(g=>g.includes(shown[focusIndex]))
 const g=groups[activeGroup],x=g[0],i=activeGroup
 const k=files.includes(x.src)?x.src.split('_')[1]:0
 deck.innerHTML=`<div class="showcase" style="--accent:${palette[i%6]}"><div class="story">
 <div class="mono">OZMIX CONTROL　/　${String(i+1).padStart(2,"0")}</div><h2>${esc(x.n)}</h2>
 <p>${captions[k]||esc(x.u)}</p>

 </div><div class="pair">${g.map((v,j)=>`<button class="device ${v.u==='Telefon'?'mobile':''}" onclick="preview(groups[activeGroup][${j}])" aria-label="${v.u} görünümünü büyüt"><img src="${v.src}" alt="${esc(v.n)}"><span>${v.u}　↗</span></button>`).join('')}</div></div>
 <div class="rail">${groups.map(([v],j)=>`<button aria-pressed="${i===j}" onclick="scene(${j})" style="--accent:${palette[j%6]}"><img src="${v.src}" alt="">${esc(v.n)}</button>`).join('')}</div>`
}
function profile(m){
 const p=familyProfile(m)
 p[0]=m.s
 p[3]=m.spec
 return p
}
function familyProfile(m){
 let i=brands.indexOf(m.b),s=m.s
 if(m.f==='WING')return [s,'OSC · UDP 2223 / TCP 2222','40 ch · 6-band EQ · 16 DCA',m.spec,'Setup → Remote → Remote Lock OFF']
 if(i===3)s=m.f
 if(i===1||i===2)s=m.f==='M32'?'M':m.f
 if(i===0)return [s==='DM'?'DM3 ve DM7':'Yamaha '+s,'For Mixer Control IP · TCP 49280','4 bant EQ, gate, kompresör ve CUE','Sahne çağırma ve kaydetme','Efekt türü ve parametreleri mikserden ayarlanır.']
 if(i===3)return [s==='dLive'?'dLive MixRack':s,'MIDI · TCP 51325',s==='Qu'?'PAFL, kanal adları, fader ve mute':s==='SQ'?'Fader, mute, DCA ve FX gönderimleri':'Gain, +48 V, HPF ve 4 bant EQ','Sahne çağırma',s==='SQ'?'MIDI fader ayarını Linear Taper olarak seç.':'Seviye göstergeleri ve sahne kaydı sunulmaz.']
 if(i===4)return [s,'Ember+ · TCP 9000','40 kanal, 4 bant EQ, gate ve kompresör','128 snapshot çağırma','Analog giriş eşlemesi 1–'+s.slice(-2)+' olarak varsayılır.']
 if(i===5)return [s+' · '+(s.endsWith('R')?'Rack':'Konsol'),'UCNet · TCP 53000','4 bant EQ, gate, kompresör ve DCA','Sahneler ve projeler gösterilmez','EQ ve dinamik ayarları yüzde olarak gösterilir.']
 const big=['X32','M'].includes(s),model=s==='M'?'M32':s==='MR'?'MR18':s==='XR'?'XR18':s
 return [model,'Otomatik keşif veya IP adresi',big?'Kanal, bus, DCA ve matrix':'Kanal, bus ve monitör gönderimleri',model+' demo modu',big?'Matrix sekmesinden çıkış mikslerini düzenle.':'Monitör miksini ayarlamak için Main LR menüsünden bir bus seç.']
}
const labels=['Model ve seri','Bağlantı','Kontroller','OzMix Control','Kullanım notu']
function chooseDesk(i){desk=i;if(other===i)other=(i+1)%models.length;renderStudio()}
function preFilter(i){preKind=i;q.value=series.value='';draw()}
function renderDesk(deck){
 if(shown.length&&!shown.some(v=>v.s===models[desk].s))desk=models.findIndex(m=>m.s===shown[0].s)
 if(other===desk)other=(desk+1)%models.length
 const m=models[desk],v=profile(m),bi=brands.indexOf(m.b)
 const photoAt=shown.findIndex(x=>x.src&&x.b===m.b&&x.s===m.s)
 deck.innerHTML=`<div class="banks">${['Tümü',...brands.slice(0,6)].map((b,i)=>`<button style="--accent:${shades[i-1]||'#48e4ff'}" aria-pressed="${brand.value===(i?b:'')}" onclick="brandPick(${i-1})">${b}<small>${i?seriesOptions(b).length:models.length}</small></button>`).join('')}</div>${brand.value==='PreSonus'?'<div class="formats">'+['Tümü · 10','Konsol · 7','Rack · 3'].map((t,j)=>'<button aria-pressed="'+(preKind===j)+'" onclick="preFilter('+j+')">'+t+'</button>').join('')+'</div>':''}`+(shown.length?`<div class="rack ${photoAt>=0?'pictured':''}" style="--accent:${shades[bi]}">
 <div class="face">${spectrum(desk+1)}<div class="mono">${m.b.toUpperCase()}</div><h2>${m.s.replace('StudioLive ','')}</h2><div class="seriesKeys">${models.map((o,i)=>o.b===m.b&&(!preKind||(preKind===2)===o.s.endsWith('R'))?`<div class="keybox">${checkSeries(i,true)}<button aria-pressed="${i===desk}" onclick="series.value='';q.value='';desk=${i};draw()">${o.s.replace('StudioLive ','')}</button></div>`:'').join('')}</div></div>
 ${photoAt<0?'':`<button class="deskShot" onclick="preview(shown[${photoAt}])"><img src="${shown[photoAt].src}" alt="${esc(shown[photoAt].n)}"><span>${esc(shown[photoAt].n)} ↗</span></button>`}
 <div class="routing"><div class="mono">OZMIX CONTROL　 /　 ${v[0]}</div><h3>${v[3]}</h3><p>${v[2]}</p><p>${v[1]}</p><p>${v[4]}</p><div class="row">${checkSeries(desk)}<button onclick="go(3)">Kılavuz ↗</button></div></div></div>`:'')
}
const chosen=[]
function checkSeries(n,compact=false){
 const yes=chosen.includes(n)
 return `<label class="pin ${yes?'pinned':''}"><input aria-label="${models[n].n} modelini karşılaştır" type="checkbox" ${yes?'checked':''} onchange="pin(${n})">${compact?'':yes?'Seçildi':'Karşılaştır'}</label>`
}
function pin(n){
 const j=chosen.indexOf(n)
 if(j!==-1)chosen.splice(j,1)
 else if(chosen.length<2)chosen.push(n)
 else {
 draw()
 modal('Hangi seriyi değiştirelim?',`<p>${models[n].n} ile değiştirmek istediğin seriyi seç.</p><div class="row">${chosen.map((v,i)=>`<button onclick="chosen[${i}]=${n};dlg.close();draw()">${models[v].n}</button>`).join('')}</div>`)
 return
 }
 draw()
}
function renderDuo(){
 $('duo').innerHTML=[0,1].map(i=>{
 const n=chosen[i],m=models[n]
 return m?`<button class="slot filled" style="--accent:${shades[brands.indexOf(m.b)]}" aria-label="${m.n} seçimini kaldır" onclick="pin(${n})"><b>${i?'B':'A'}</b><span>${m.n}</span>${ic(9)}</button>`:`<div class="slot"><b>${i?'B':'A'}</b><span>${i?'İkinci':'İlk'} modeli seç</span></div>`
 }).join('')+`<button class="primary" ${chosen.length!==2?'disabled':''} onclick="matchDesk()">${ic(8)} Karşılaştır (${chosen.length}/2)</button>`
}
function matchDesk(){
 const picker=i=>`<select aria-label="${i?'İkinci':'İlk'} seri" style="border-color:${shades[brands.indexOf(models[chosen[i]].b)]}" onchange="chosen[${i}]=Number(this.value);draw();matchDesk()">${models.map((m,j)=>`<option value="${j}" ${j===chosen[i]?'selected':''} ${j===chosen[1-i]?'disabled':''}>${m.n}</option>`).join('')}</select>`
 modal('Model karşılaştırması',`<div class="match">${picker(0)}${picker(1)}${labels.map((l,i)=>`<b>${l}</b>${chosen.map(n=>'<span>'+profile(models[n])[i]+'</span>').join('')}`).join('')}</div><p>Kaynak · OzMix Control kullanım kılavuzu v0.87.1</p>`,true)
}
function plate(x,i){
 const n=models.indexOf(x)
 return `<article class="plate ${chosen.includes(n)?'marked':''}" style="--accent:${shades[brands.indexOf(x.b)]}"><button class="unit" onclick="chooseDesk(${n});$('studio').scrollIntoView({block:'start',behavior:'smooth'})"><span class="serial">${String(n+1).padStart(2,'0')}</span><span class="idplate"><b>${x.b}</b><span class="series">${x.s}</span></span><span class="signal" aria-hidden="true">${spectrum(n+1)}</span><span class="jump">↗</span></button><div class="specLine">${models[n].spec}</div><div class="foot">${checkSeries(n)}</div></article>`
}
function productCard(x,i){
 const n=models.findIndex(m=>m.b===x.b&&m.s===x.s)
 if(n<0)return ''
 return `<article class="product" style="--accent:${shades[brands.indexOf(x.b)]}">
 <div class="row model"><button onclick="chooseDesk(${n});$('studio').scrollIntoView({behavior:'smooth'})"><b>${esc(x.n)}</b> ↗</button></div>
 <button class="photo" aria-label="${esc(x.n)} fotoğrafını büyüt" onclick="preview(shown[${i}])"><img loading="lazy" alt="${esc(x.n)}" src="${x.src}"></button>
 <div class="specLine">${models[n].spec}</div><div class="foot">${checkSeries(n)}</div></article>`
}

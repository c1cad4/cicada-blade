/* Catalog addresses are stable, including #zeus and #bee0. Material and edge travel in the link. */
const knives=[...ids.slice(0,17),zeus]
const isKnife=i=>knives.includes(i), profileID=i=>i===zeus?17:i, shape=i=>shapes6[profileID(i)]
const typeName=i=>i===6?'Нож-топорик':mono(i)?'Цельнометаллический нож':i===15||i===16?'Складной нож':'Фиксированный клинок'
const scenery=[0,3,2,1,0,2,3,0,3,1,0,1,2,2,1,0,2,2]
const sceneName=['Кедр','Побережье','Парусина','Река']
const customNames=['Оливковая микарта · оранжевый лайнер','Янтарная микарта № 59','Чёрный рельефный G10','Акрил с абалоном','Углеродный композит','Оливковая микарта · оранжевый лайнер','Микарта № 59 · янтарь','Песочная микарта · оранжевый лайнер','Микарта № 70 · малина','Графит с люминесцентной вставкой','Микарта № 59 · янтарь','Акрил с абалоном','Рельефный G10 · бордо','Цельный металл','Цельный металл · графит','Микарта № 70 · ягода','Графит со светлой вставкой']
const descriptions=[
'Плавная дуга клинка и закруглённый торец рукояти. Вдоль накладок проходит тонкая цветная линия.',
'Почти прямая спинка клинка переходит в чуть выпуклую рукоять. У тыльника нижний край мягко поднимается.',
'Длинная прямая кромка и выраженный упор. На нижней стороне рукояти одна плавная выемка.',
'Широкий клинок с двумя разными дугами и округлённый тыльник. В базовой отделке абалон переливается от синего к цвету морской волны.',
'Узкий длинный клинок с продольным долом. У «Кедра» тыльник заметно полнее, чем у парной «Гадюки».',
'Тот же профиль клинка, что у «Кедра». Спинка рукояти ровнее, а задняя часть уже.',
'Самый широкий силуэт в коллекции. У ножа-топорика прямая передняя грань и длинная рукоять со скруглёнными углами.',
'Самый длинный нож в коллекции. На боковом виде особенно хорошо виден плавный переход от широкой середины рукояти к тыльнику.',
'Короткий широкий клинок и небольшая выемка у переднего края рукояти. Имя модели дала река Кема.',
'Почти прямая кромка заканчивается округлённым носиком. В базовом исполнении по графитовой рукояти проходит светлая полоса.',
'Короткий клинок с округлой нижней дугой. Рукоять занимает больше половины длины ножа.',
'Вторая версия «Окуня» с теми же габаритами. У «Ручья» почти прямая нижняя линия и чуть более выпуклая спинка.',
'Плоский профиль с симметричной передней частью. Тёмно-красные накладки продолжают мотив морской серии.',
'Цельный металлический силуэт с коротким косым срезом. Поверхность клинка переходит в рукоять без накладок.',
'Самая короткая модель коллекции. Весь корпус выполнен из металла, у широкого переднего участка выраженный угол.',
'Компактная складная модель с широким клинком и округлой рукоятью. Размеры приведены в раскрытом виде.',
'Складная модель с удлинённым клинком. В базовой версии тонкая светлая полоса подчёркивает дугу рукояти.',
'Удлинённый клинок с продольным долом. Под ладонью проходит одна плавная дуга, торец рукояти закруглён.'
]
const finishes6=['Stonewash','Stonewash','Blackwash','Сатин','Stonewash','Blackwash','Stonewash','Сатин','Сатин','Blackwash','Сатин','Матовая','Сатин','Stonewash','Blackwash','Сатин','Матовая','Stonewash']
let mainSlide=0, homeFilter=0, homeMore=false, sceneChoice=-1
let route='',params=new URLSearchParams(), linkTone=null
toneZ=Number(readKey('cicadaZeus',0));if(!zFinishes[toneZ])toneZ=0
Object.assign(paths,{menu:'M3 5h18M3 12h18M3 19h18',arr:'M5 19L19 5M6 5H19V18',close:'M4 4L20 20M20 4L4 20',expand:'M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5',down:'M6 9l6 6 6-6',plus:'M4 12h16M12 4v16',check:'M4 13l5 5L20 6',ruler:'M2 7h20v10H2zM6 7v5m4-5v3m4-3v5m4-5v3'})
const selectedTone=i=>(i===idx&&linkTone!=null)?linkTone:(i===zeus?toneZ:(styles[i]??0))
const material=(i,j=selectedTone(i))=>i===zeus?'Микарта · '+zFinishes[j][0]:mono(i)||j===baseStyles[i]?customNames[i]:mats[j]
const isS=i=>edgeModels.includes(i)&&(route===url(i).slice(1)+'-s'||route==='id'+(i+1)+'-s')
const modelURL=(i,s,t)=>url(i)+(s?'-s':'')+(mono(i)?'':'?tone='+t)
const preferences={fav:{...readKey('cicadaLooksFav',{})},cmp:{...readKey('cicadaLooksCmp',{})}}
function version6(key,i){
 const [t,s]=Array.isArray(preferences[key][i])?preferences[key][i]:[]
 return [Number.isInteger(t)&&t>=0&&t<(i===zeus?5:7)?t:selectedTone(i),!!s&&edgeModels.includes(i)]
}
function remember6(key,i,t,s){
 preferences[key][i]=[t,s]
 putKey(key==='fav'?'cicadaLooksFav':'cicadaLooksCmp',preferences[key])
}
const art=(i,quality=0,s=false,j=selectedTone(i))=>Studio6.model(profileID(i),j,s,quality)
const label=i=>data[i][3]
const num6=i=>String(profileID(i)+1).padStart(2,'0')
function updateCatalog(){
 for(const i of knives){
  const k=profileID(i),p=shape(i)
  if(i<17){handles[i]=customNames[i];stories[i]=descriptions[k];steelFinish[i]=finishes6[k]}
  data[i][3]=p.name;data[i][4]=material(i);data[i][5]=descriptions[k]
  spec[i]=[p.len+' мм','Уточняется']
 }
}
function stage(i,f=0,override=null){
 if(!isKnife(i))return originalArt(i,f)
 return `<span class="artwork ${f===1?'closeGrip':''}">${art(i,0,false,override??selectedTone(i))}</span>`
}
const look=(i,s=0)=>'field sc'+(s<0?scenery[profileID(i)]:s)
function head(){
 const blade=route==='knives'||route==='s-series'||/^c[1-4]$/.test(route)||knives.some(i=>url(i).slice(1)===route||isS(i))
 const active=blade?'blade':['all','c0'].includes(route)?'all':['apiary','c6'].includes(route)||route.startsWith('bee')?'bee':['c5','c7'].includes(route)?'gear':route==='materials'?'finish':route==='about'?'about':''
 document.querySelectorAll('.mast nav a').forEach(l=>l.classList.toggle('current',l.dataset.nav===active))
 $('tools').innerHTML=btn('search','Поиск','searchBox()')+`<a aria-label="Сравнение" title="Сравнение" href="#compare">${icon('bars')}${cmp.length?'<b>'+cmp.length+'</b>':''}</a><a href="#fav" title="Избранное" aria-label="Избранное">${icon('heart')}${fav.length?'<b>'+fav.length+'</b>':''}</a>`+btn('menu','Открыть меню','menu6()','mob-menu')
}
function menu6(){
 popup(`<div class="menu6">${[['home','Главная'],['all','Весь каталог'],['knives','Ножи'],['s-series','Серия S'],['c5','Инструменты'],['apiary','Пасека'],['materials','Материалы'],['about','Мастерская'],['files','Каталоги и макеты'],['en','English'],['zh','中文']].map(([x,y])=>`<a href="#${x}" onclick="modal.close()">${y}${icon('arr')}</a>`).join('')}</div>`)
}
function star(i,list='fav',ser=false,tone=0){
 const chosen=(list==='fav'?fav:cmp).includes(i)
 const title=(list==='fav'?(chosen?'Убрать из избранного':'В избранное'):(chosen?'Убрать из сравнения':'Сравнить'))+' · '+label(i)
 return `<button type="button" class="corner icon6 ${list}" title="${title}" aria-label="${title}" aria-pressed="${chosen}" data-${list}="${i}" data-s="${+ser}" data-tone="${tone}" onclick="toggle('${list}',${i},${ser},${tone})">${icon(list==='fav'?'heart':'bars')}</button>`
}
function toggle(k,i,ser=isS(i),tone=selectedTone(i)){
 let l=k==='fav'?fav:cmp
 if(l.includes(i))l.splice(l.indexOf(i),1);else{l.push(i);if(isKnife(i))remember6(k,i,tone,ser)}
 const saved=putKey(k,l)
 if(route==='compare'||route==='fav'||!isKnife(i))render()
 else{
  head()
  document.querySelectorAll('[data-'+k+'="'+i+'"]').forEach(el=>{el.outerHTML=star(i,k,!!+el.dataset.s,+el.dataset.tone)})
  if($('save6')&&idx===i)$('save6').innerHTML=saveButtons(i)
 }
 if(saved)notice(l.includes(i)?(k==='fav'?'В избранном':'Добавлено в сравнение'):'Удалено из списка')
}
function norm6(s){return String(s).toLowerCase().replaceAll('ё','е').replace(/[-—·,./]/g,' ').replace(/\s+/g,' ').trim()}
function searchable(i,q){
 const msg=[label(i),sku(i),category(i),...data[i].slice(2),...spec[i]]
 if(isKnife(i))msg.push('нож ножи AUS-10',typeName(i),shape(i).edge||'',i===6?'топорик':finishes6[profileID(i)],edgeModels.includes(i)?'серия s полусеррейтор серрейтор':'')
 if(i===31)msg.push('дегустатор ложечка ложка брелок ключи мёд капля')
 if(i>=24&&i<44)msg.push('медосбор пасечный пчеловод')
 const hay=norm6(msg.join(' '))
 return norm6(q).split(' ').every(v=>hay.includes(v))
}
function searchBox(){
 popup('<input type="search" aria-label="Поиск" placeholder="Модель, материал или размер" oninput="results(this.value)"><div id="res"></div>');results('');modal.querySelector('input').focus()
}
function results(q){
 const list=ids.filter(i=>searchable(i,q))
 $('res').innerHTML=list.length?list.map(i=>`<a class="flex line" onclick="modal.close()" href="${url(i)}"><b>${label(i)}</b><small>${category(i)} · ${spec[i][0]}</small></a>`).join(''):'<p>Ничего не найдено. Попробуйте другое название или размер.</p>'
}
function tiles(arr,s=false){
 return '<div class="grid galleryGrid">'+arr.map(i=>{
  const knife=isKnife(i),favorite=route==='fav'&&knife
  const [tone,savedEdge]=favorite?version6('fav',i):[knife?selectedTone(i):0,false]
  const ser=savedEdge||s&&edgeModels.includes(i)
  const picture=knife?`<div class="photo6 ${look(i,-1)}"><span class="cardknife">${art(i,0,ser,tone)}</span></div>`:pic(i)
  const summary=knife?(shape(i).len+' мм　·　'+(mono(i)?'Цельная сталь':material(i,tone).split(' · ')[0])):spec[i][0]+'　·　'+data[i][2]
  return `<article class="card6"><a class="tile" href="${favorite?modelURL(i,ser,tone):url(i)+(ser?'-s':'')}">${picture}<div class="ttl6"><h3>${label(i)}${ser?' S':''}</h3>${icon('arr')}</div><span class="sub6">${summary}</span></a>${star(i,'fav',ser,tone)}${star(i,'cmp',ser,tone)}${knife?'<small class="tag6">'+(ser?'СЕРИЯ S':data[i][2])+'</small>':''}</article>`
 }).join('')+'</div>'
}
// Home, spotlight and filters
const featured=[0,3,zeus,1,15]
const headlines=[
 'Походный нож с плавной линией клинка и округлой рукоятью.',
 'Широкий клинок и плавные дуги, вдохновлённые побережьем Приморья.',
 'Удлинённый клинок с продольным долом. Пять оттенков микарты.',
 'Лесной нож с прямым обухом и плавным изгибом рукояти.',
 'Компактная складная модель с коротким широким клинком.'
]
const frontOrder=[0,1,3,zeus,2,4,6,8,5,7,9,10,11,12,13,14,15,16]
const filters6=['Все','Походные','Лагерные','Компактные','Складные','Серия S']
function hero6(d=0){
 mainSlide=(mainSlide+d+featured.length)%featured.length
 const i=featured[mainSlide],p=shape(i),k=mainSlide
 const dot=(x,title,word)=>`<button class="hint6" style="left:${x}%" title="${title}" aria-expanded="false" onclick="flipHint(this)" aria-label="${title} · ${word}">${icon('plus')}<span>${title}<b>${word}</b></span></button>`
 $('spot6').innerHTML=`<div class="heroInner wrap">
 <div class="heroText"><div class="kicker"><i></i>Приморье　/　Коллекция 2027</div>
 <h1>${label(i).replace(' · ',' ')}</h1>
 <p>${headlines[k]}</p>
 <a class="act6" href="${url(i)}">Смотреть модель ${icon('next')}</a></div>
 <div class="focus6"><a class="showKnife" href="${url(i)}" aria-label="Открыть ${label(i)}">${art(i,1)}</a>${dot(20,'Клинок',p.edge+' мм · AUS-10')}${dot(71,'Рукоять',material(i))}</div>
 <div class="move6">${btn('prev','Предыдущая модель','hero6(-1)')}${btn('next','Следующая модель','hero6(1)')}<span>0${k+1}</span><div class="steps6">${featured.map((f,j)=>`<button title="${label(f)}" aria-label="${label(f)}" aria-current="${k===j}" onclick="hero6(${j-k})"></button>`).join('')}</div>0${featured.length}</div>
 <div class="heroNumbers"><b>AUS-10</b><i></i>Клинок ${p.edge} мм<i></i>Длина ${p.len} мм</div>
 </div>`
}
function flipHint(e){const on=e.getAttribute('aria-expanded')==='true';document.querySelectorAll('.hint6').forEach(a=>a.setAttribute('aria-expanded','false'));e.setAttribute('aria-expanded',!on)}
function shelf6(t=0,more=false){
 homeFilter=t;homeMore=more
 let a=t===5?edgeModels:t?frontOrder.filter(i=>+data[i][0]===t):frontOrder
 $('shelf6').innerHTML=`<div class="section6"><h2>Коллекция ножей<sup>${a.length}</sup></h2>
 <div class="chips6">${filters6.map((v,j)=>`<button aria-pressed="${j===t}" onclick="shelf6(${j})">${v}</button>`).join('')}</div></div>
 ${tiles(more?a:a.slice(0,8),t===5)}
 <div class="extra6">${a.length>8&&!more?'<button class="outline6" onclick="shelf6(0,true)">Показать ещё '+(a.length-8)+' '+icon('plus')+'</button>':''}<a class="textLink" href="#knives">К подбору ножа ${icon('arr')}</a></div>`
}
function home6(){
 document.title='CICADA — Ножи и инструменты Приморья'
 main.innerHTML=`<section class="spot6" id="spot6" aria-label="Избранные модели"></section><section id="shelf6"></section>
 <div class="promos6">
 <a href="#materials" class="matBanner"><small>Отделка</small><h2>Материалы рукоятей</h2>${icon('arr')}</a>
 <a href="#map" class="shoreBanner"><small>Пластун · Приморский край</small><h2>Между тайгой и морем</h2>${icon('arr')}</a>
 </div><div class="section6"><h2>Мастерская и пасека</h2><a href="#all" class="textLink">Весь каталог ${icon('arr')}</a></div>${tiles([22,26,30,31])}`
 hero6();shelf6(homeFilter,homeMore)
 swipe6($('spot6'),hero6)
}
function swipe6(el,fn){
 let start
 el.addEventListener('touchstart',e=>{start=e.touches[0]},{passive:true})
 el.addEventListener('touchend',e=>{if(!start)return;let a=e.changedTouches[0];if(Math.abs(a.clientX-start.clientX)>55&&Math.abs(a.clientY-start.clientY)<40)fn(a.clientX<start.clientX?1:-1);start=null},{passive:true})
}


// Product page
function palette6(i,j){
 const slot=i===zeus?[6,6,0,5,6][j]:j
 let style=`--sx:${slot%2?99:1}%;--sy:${Math.floor(slot/2)*100/3}%;--tone:${i===zeus?zFinishes[j][1]:'#'+tones[j]};--tint:${i===zeus?.50:(i===12&&j===2?.62:0)}`
 if(i===12&&j===2)style+=';--tone:#8d1b32'
 return `<i class="sw6" style="${style}"></i>`
}
const views6=['Общий вид','Рукоять','Клинок','Профиль','Клеймо','На светлом фоне','Коробка']
function galleryArt6(i,f,quality=1){
 const k=profileID(i),s=shape(i)
 const surface=f===0?look(i,sceneChoice):f===5?'ivory':f===6?'giftScene':'studioScene'
 const x=f===2||f===4?(f===2?100*(.5-s.cx/s.len/2):100*(.5-s.mark[0]/s.len)):f===1?-50*(s.cx/s.len):0
 return `<span class="viewport6 ${surface} f${f}"><span class="pose6" style="--dx:${x}%;--dy:${f===4?(s.y1+s.y2-2*s.mark[1])*50/(s.y2-s.y1+4):0}%">${art(i,quality,isS(i))}</span></span>`
}
function showFrame6(n){
 frame=(n+views6.length)%views6.length
 const i=idx
 $('gallery6').innerHTML=`<div class="bigArt">
 <button class="max6" aria-label="Увеличить изображение" onclick="lightbox6(0)">${galleryArt6(i,frame)}<i>${icon('expand')}</i></button>
 <span class="picCount">0${frame+1}　/　07</span>
 <div class="btnnav6">${btn('prev','Предыдущее изображение','showFrame6(frame-1)')}${btn('next','Следующее изображение','showFrame6(frame+1)')}</div>
 </div>
 <div class="thumbnav6">${views6.map((name,j)=>`<button aria-label="${name}" title="${name}" aria-current="${frame===j}" onclick="showFrame6(${j})">${galleryArt6(i,j,0)}</button>`).join('')}</div>
 <div class="gallerybar"><span>${views6[frame]}</span>${frame===0?`<div class="scenes">${sceneName.map((v,j)=>`<button title="Фон · ${v}" aria-label="Фон · ${v}" aria-pressed="${(sceneChoice<0?scenery[profileID(i)]:sceneChoice)===j}" onclick="sceneChoice=${j};showFrame6(0)"><i class="field sc${j}"></i></button>`).join('')}</div>`:'<button class="accent" onclick="showFrame6(0)">К общему виду</button>'}</div>`
 swipe6($('gallery6').querySelector('.bigArt'),d=>showFrame6(frame+d))
}
function lightbox6(delta){
 showFrame6(frame+delta)
 popup(`<div class="lightbox6">${galleryArt6(idx,frame,2)}<div class="btnnav6">${btn('prev','Назад','lightbox6(-1)')}<span>${label(idx)}　/　${views6[frame]}</span>${btn('next','Далее','lightbox6(1)')}</div></div>`,true)
 swipe6(modal.querySelector('.lightbox6'),lightbox6)
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.querySelectorAll('.hint6').forEach(x=>x.setAttribute('aria-expanded','false'))
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName))return
 const d=e.key==='ArrowRight'?1:-1
 if(modal.open){if(modal.querySelector('.lightbox6'))lightbox6(d);return}
 if($('gallery6'))showFrame6(frame+d)
 else if($('spot6'))hero6(d)
})
function pickTone(i,j){
 linkTone=null
 if(i===zeus){toneZ=j;putKey('cicadaZeus',j)}else finish(i,j)
 history.replaceState(null,'',modelURL(i,isS(i),j))
 for(const [key,a] of [['cmp',cmp],['fav',fav]])if(a.includes(i))remember6(key,i,j,isS(i))
 updateCatalog();detail6(i)
}
function saveButtons(i){
 return `<button class="act6 ${fav.includes(i)?'kept':''}" onclick="toggle('fav',${i})">${icon('heart')}${fav.includes(i)?'В избранном':'В избранное'}</button>
 <button class="outline6" onclick="toggle('cmp',${i})">${icon(cmp.includes(i)?'check':'bars')}${cmp.includes(i)?'В сравнении':'Сравнить'}</button>
 ${cmp.includes(i)?'<a class="toCmp" href="#compare">Открыть сравнение →</a>':''}`
}
function detail6(i){
 idx=i
 const s=shape(i),k=profileID(i),name=s.name+(isS(i)?' S':''), j=selectedTone(i)
 const edgeUrl=ser=>modelURL(i,ser,j)
 const title=typeName(i)
 document.title=name+' · CICADA 2027'
 const recommendations=[...new Set([...knives.filter(a=>data[a][0]===data[i][0]),...frontOrder])].filter(a=>a!==i).slice(0,4)
 main.innerHTML=`<div class="crumb"><a href="#knives">Ножи</a><span> / </span><a href="#c${data[i][0]}">${category(i)}</a><span> / </span>${name}</div>
 <section class="detail6"><div id="gallery6"></div><article class="facts6">
 <div class="capline"><small>${sku(i)}　/　КОНЦЕПТ 2027</small>${btn('share','Скопировать ссылку с выбранной отделкой','share()','icon6')}</div>
 <h1>${name}</h1>
 <p class="story6">${descriptions[k]}</p>
 <div class="metrics6"><div><small>${data[i][0]==='4'?'В раскрытом виде':'Общая длина'}</small><b>${s.len} <em>мм</em></b></div>${s.edge?`<div><small>Клинок</small><b>${s.edge} <em>мм</em></b></div>`:''}<div><small>Сталь</small><b>AUS-10</b></div></div>
 <div class="configure6"><div class="capline"><span>Рукоять</span>${!mono(i)&&j!==(i===zeus?0:baseStyles[i])?`<button onclick="pickTone(${i},${i===zeus?0:baseStyles[i]})">Сбросить</button>`:''}</div>
 ${!mono(i)?`<div class="samples6">${(i===zeus?zFinishes:mats).map((_,u)=>`<button aria-pressed="${j===u}" aria-label="${material(i,u)}" title="${material(i,u)}" onclick="pickTone(${i},${u})">${palette6(i,u)}</button>`).join('')}</div>`:''}
 <strong>${material(i)}</strong></div>
 ${edgeModels.includes(i)?`<div class="edge6"><small>Кромка</small><a aria-current="${!isS(i)}" href="${edgeUrl(false)}">Гладкая</a><a aria-current="${isS(i)}" href="${edgeUrl(true)}">S · Полусеррейтор</a></div>`:''}
 <div class="save6" id="save6">${saveButtons(i)}</div>
 <details><summary>Характеристики и материалы</summary>
 ${[['Тип',title],['Поверхность',finishes6[k]],['Рукоять',material(i)],['Кромка',isS(i)?'Полусеррейтор':'Гладкая'],['Масса и баланс','После испытаний']].map(([a,b])=>`<div class="param6"><span>${a}</span><b>${b}</b></div>`).join('')}
 <p>Размеры относятся к эскизу. На изображениях показан предполагаемый вид отделки и крепежа. ${mono(i)?'Накладки не предусмотрены.':'Рисунок материала у готового изделия может отличаться.'}</p>
 ${!mono(i)&&i!==zeus?`<p><a class="accent" target="_blank" rel="noopener" href="https://www.ozon.ru/product/${codes[j]}/">Образец материала ↗</a></p>`:''}</details>
 <details><summary>Паспорт модели и каталог</summary><div class="links"><a href="#id${i+1}${isS(i)?'-s':''}?tone=${j}">Паспорт</a><a href="m6/CICADA-2027.pdf#page=${Math.floor(k/3)+1}" target="_blank" rel="noopener">Каталог PDF ↗</a>
 ${i<17?`<a href="files/${num(i)}.svg" download>Маркировка SVG ↓</a>`:''}</div></details>
 <p class="note">Визуализация проекта. Продажи пока закрыты.</p>
 </article></section>
 <div class="section6"><h2>Ещё в коллекции</h2><a class="textLink" href="#knives">Все ножи ${icon('next')}</a></div>${tiles(recommendations)}`
 showFrame6(frame)
}
async function share(action){
 const href=location.href.split('#')[0]+(action||'#'+route+(isKnife(idx)&&!mono(idx)?'?tone='+selectedTone(idx):''))
 try{await navigator.clipboard.writeText(href);notice('Ссылка скопирована')}
 catch{popup('<p>Ссылка для просмотра</p><input id="link" readonly>');$('link').value=href;$('link').select()}
}
function passport6(i){
 idx=i; const q=shape(i)
 main.innerHTML=`<div class="crumb"><a href="${modelURL(i,isS(i),selectedTone(i))}">← Вернуться к модели</a></div><article class="identity6"><small>CICADA　/　КОЛЛЕКЦИЯ 2027　/　${sku(i)}</small><h1>${label(i)}${isS(i)?' S':''}</h1>${art(i,1,isS(i))}<p>${typeName(i)}　·　${q.len} мм${q.edge?'　·　клинок '+q.edge+' мм':''}　·　AUS-10</p><p>${material(i)}　·　${finishes6[profileID(i)]}${isS(i)?'　·　Полусеррейтор':''}</p><p class="note">Проектный паспорт. Параметры предварительные.</p><div class="links"><button onclick="print()">Печать</button><button onclick="share()">Поделиться</button><a href="#cost${i+1}">Расчёт затрат</a></div></article>`
}
// Shared comparisons are read from the URL without replacing the visitor's saved list.
function storedComparison(){return cmp}
function compare6(){
 const shared=new Map()
 for(const v of (params.get('pick')||'').split(',').slice(0,52)){
  const match=/^(\d{1,2})(?:\.(\d)(s)?)?$/.exec(v)
  if(!match)continue
  const i=+match[1]-1,t=+match[2]
  if(!ids.includes(i))continue
  shared.set(i,[t>=0&&t<(i===zeus?5:7)?t:selectedTone(i),!!match[3]&&edgeModels.includes(i)])
 }
 const cmp=shared.size?[...shared.keys()]:storedComparison()
 const style=i=>shared.get(i)||version6('cmp',i)
 const link=i=>isKnife(i)?modelURL(i,style(i)[1],style(i)[0]):url(i)
 const name=i=>label(i)+(style(i)[1]?' S':'')
 const pick=arr=>'#compare?pick='+arr.map(i=>String(i+1)+(isKnife(i)?'.'+style(i)[0]+(style(i)[1]?'s':''):'')).join(',')
 const removeItem=i=>shared.size?"location.hash='"+(cmp.length===1?'#compare':pick(cmp.filter(id=>id!==i)))+"'":"toggle('cmp',"+i+")"
 document.title='Сравнение · CICADA 2027' 
 const a=cmp.filter(isKnife)
 const max=Math.max(...a.map(i=>shape(i).len+4),1)
 main.innerHTML='<h1>Сравнение</h1>'+(cmp.length?`<div class="links"><button onclick="share('${pick(cmp)}')">Скопировать ссылку ${icon('share')}</button>${shared.size?'<a href="#compare">Мой список →</a>':''}</div>`:'')+(a.length?
 `<div class="capline"><h2>В одном масштабе</h2><small>Длина в мм</small></div><div class="scaled6">${a.map(i=>`<div class="row6"><a href="${link(i)}">${name(i)}</a><a href="${link(i)}"><span style="display:block;width:${100*(shape(i).len+4)/max}%">${art(i,1,style(i)[1],style(i)[0])}</span></a><b>${shape(i).len}</b>${btn('close','Убрать '+name(i),removeItem(i),'icon6')}</div>`).join('')}</div>${a.length===1?'<p>Добавьте второй нож, чтобы сравнить длину и форму.</p>':''}`:'')+
 (cmp.length?`<div class="sheet"><table>${['Модель','Габарит','Клинок','Категория','Материал рукояти / корпуса','Описание',''].map((title,r)=>'<tr><th>'+title+'</th>'+cmp.map(i=>`<td>${[`<a class="accent" href="${link(i)}">${isKnife(i)?'':pic(i)}${name(i)}</a>`,spec[i][0],isKnife(i)&&shape(i).edge?shape(i).edge+' мм':'—',category(i),isKnife(i)?material(i,style(i)[0]):data[i][4],data[i][5],`<button onclick="${removeItem(i)}">Убрать ×</button>`][r]}</td>`).join('')+'</tr>').join('')}</table></div>`:'<p>Отметьте модели в каталоге кнопкой «Сравнить». Здесь можно сопоставить их форму и длину.</p>')+'<div class="links"><a href="#knives">Выбрать нож</a><a href="#all">Весь каталог →</a></div>'
}


function catalog6(key){
 const favPage=key==='fav', edgePage=key==='s-series', knifePage=key==='knives'
 const cat=/^c[0-7]$/.test(key)?Number(key.slice(1)):0
 const list=favPage?fav:edgePage?edgeModels:knifePage?knives:cat?ids.filter(i=>+data[i][0]===cat||(cat===7&&i===26)):ids
 const title=favPage?'Избранное':edgePage?'Серия S':knifePage?'Ножи':cat?cats[cat]:'Каталог'
 document.title=title+' · CICADA'
 const links=[['all','Всё'],['knives','Ножи'],...cats.slice(1,5).map((v,j)=>['c'+(j+1),v]),['s-series','Серия S'],['c5','Инструменты'],['c6','Пасека'],['c7','Линейки']]
 const hasKnives=list.some(isKnife)
 main.innerHTML=`<h1>${title}<sup>${list.length}</sup></h1>
 ${edgePage?'<p>Четыре концепта с двумя вариантами кромки. Выбор доступен в карточке каждой модели.</p>':''}
 ${favPage?'':`<div class="chips6 catalogChips">${links.map(([k,t])=>`<a aria-current="${key===k||(key==='c0'&&k==='all')}" href="#${k}">${t}</a>`).join('')}</div>`}
 ${cat===6?'<a class="textLink" href="#apiary">Серия «Медосбор» и проверка комплекта →</a>':''}
 ${list.length?`<div class="search6">
 <input id="q3" type="search" aria-label="Поиск в разделе" placeholder="Название, размер или материал">
 ${hasKnives&&!edgePage?'<select id="edge27" aria-label="Кромка"><option value="">Все кромки</option><option value="plain">Гладкая</option><option value="s">S · Полусеррейтор</option></select>':''}
 ${hasKnives?'<select id="size6" aria-label="Длина ножа"><option value="">Длина ножа</option><option value="1">До 180 мм</option><option value="2">181–240 мм</option><option value="3">От 241 мм</option></select>':''}
 <select id="sort3" aria-label="Сортировка"><option value="">По артикулу</option><option value="name">По названию</option><option value="size">По длине ↑</option><option value="long">По длине ↓</option></select>
 </div><div id="out3"></div>`:'<p>Нажмите на сердце в каталоге, чтобы добавить модель.</p><a class="textLink" href="#knives">Открыть коллекцию →</a>'}`
 if(!list.length)return
 const controls=Array.from(document.querySelectorAll('.search6>*'))
 function show(){
  const q=$('q3').value, e=$('edge27')?.value, size=+$('size6')?.value, sort=$('sort3').value
  let found=list.filter(i=>searchable(i,q)&&(!e||(e==='s'?edgeModels.includes(i):isKnife(i)))&&(!size||(isKnife(i)&&(shape(i).len<=180?1:shape(i).len<=240?2:3)===size)))
  if(sort==='name')found.sort((a,b)=>label(a).localeCompare(label(b),'ru'))
  else if(sort){const f=i=>parseFloat(spec[i][0])||(sort==='size'?99999:0);found.sort((a,b)=>(f(a)-f(b))*(sort==='long'?-1:1))}
  else found.sort((a,b)=>a-b)
  $('out3').innerHTML=`<div class="capline"><small role="status">Найдено · ${found.length}</small>${controls.some(el=>el.value)?'<button id="reset6">Сбросить фильтры</button>':''}</div>`+(found.length?tiles(found,edgePage||e==='s'):'<p>Совпадений нет. Измените условия поиска.</p>')
  if($('reset6'))$('reset6').onclick=()=>{controls.forEach(t=>t.value='');show()}
 }
 controls.forEach(t=>t.oninput=show);show()
}
function samples6(){
 main.innerHTML=`<h1>Материалы рукоятей</h1><p class="intro">У 15 моделей можно выбрать один из семи материалов. У «Зевса» своя палитра, а «Мышь» и «Графит» выполнены целиком из металла. Цвет и фактура на экране ориентировочные.</p>
 <div class="grid sampleList">${mats.map((m,j)=>`<article>${palette6(0,j)}<h3>${m}</h3><div class="links"><a href="#1?tone=${j}">На «Пластуне» ↗</a></div></article>`).join('')}</div>
 <div class="section6"><h2>Палитра коллекции</h2></div>${tiles(knives)}`
}
function render(){
 route=location.hash.slice(1).split('?')[0]||'home'
 params=new URLSearchParams(location.hash.split('?')[1]||'')
 linkTone=null
 const key=route.replace(/-s$/,'')
 const selected=key==='zeus'?zeus:/^(id)?[0-9]+$/.test(key)?Number(key.replace('id',''))-1:-1
 if(isKnife(selected)&&params.has('tone')){
  const p=+params.get('tone')
  if(Number.isInteger(p)&&p>=0&&p<(selected===zeus?5:7))linkTone=p
 }
 idx=selected;updateCatalog();head()
 document.body.classList.toggle('isHome',route==='home')
 document.title='CICADA · Коллекция 2027'
 if(route==='home')return home6()
 if(route==='compare')return compare6()
 if(route==='materials')return samples6()
 if(route==='apiary'){apiary();main.innerHTML+='<h2>Осмотр и учёт ульев</h2>'+tiles(ids.slice(32,44));return}
 if(/^bee[0-7]$/.test(route)){recordView(24+Number(route[3]));return apiary(+route[3])}
 if(route==='files')return library6()
 if(route==='map')return mapView()
 if(route==='pack'){packs();main.innerHTML+='<h2>Подарочные серии</h2><div class="links"><a href="#custom">Собрать комплект →</a></div>';return}
 if(route==='custom')return custom3()
 if(route==='work')return costs(31)
 if(/^cost[0-9]+$/.test(route)&&ids.includes(+route.slice(4)-1))return costs(+route.slice(4)-1)
 if(['en','zh'].includes(route))return international(route)
 if(route.startsWith('line-')&&series.includes(route.slice(5))){main.innerHTML='<h1>'+route.slice(5)+'</h1>'+tiles(ids.filter(i=>series[i]===route.slice(5)));return}
 if(route==='about'){
  main.innerHTML=`<section class="about6"><small>Пластун · Приморье</small><h1>Между тайгой<br>и морем</h1><p>Пластун, Терней, Амгу и Ольга дали имена ножам CICADA. Цвета коллекции подсказало побережье. Оливковый кедр, мокрый камень, янтарная смола и холодная вода у скал.</p><a href="#map" class="act6">Открыть карту ${icon('next')}</a></section><div class="prose"><h2>Коллекция 2027</h2><p>В мастерской мы проектируем ножи для походов и лагеря, инструменты для пасеки и линейки. В каталоге можно сопоставить профили и выбрать материал рукояти. Визуализации показывают замысел. Массу, баланс и окончательную комплектацию определим на прототипах.</p><a href="#all" class="textLink">Весь каталог →</a></div>`;return
 }
 if(ids.includes(selected)){
  recordView(selected)
  if(route.startsWith('id'))return isKnife(selected)?passport6(selected):sheet3(selected,true)
  if(isKnife(selected))return detail6(selected)
  if(selected>=32)return sheet3(selected)
  if(selected>=24)return apiary(selected-24)
  return originalTool(selected)
 }
 return catalog6(route)
}
onhashchange=()=>{
 const next=location.hash.slice(1).split('?')[0],stay=next.replace(/-s$/,'')===route.replace(/-s$/,'')
 if(stay&&next!==route&&edgeModels.includes(idx)){
  for(const [key,a] of [['cmp',cmp],['fav',fav]])if(a.includes(idx))remember6(key,idx,selectedTone(idx),next.endsWith('-s'))
 }
 modal.close()
 if(!stay){frame=0;sceneChoice=-1}
 render()
 if(!stay)window.scrollTo(0,0)
}
render()


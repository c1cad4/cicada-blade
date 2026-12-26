const zeus=data.length
const zFinishes=[
 ['Гром','#41434a','#ff792c'],['Шторм','#747a80','#ccd2d5'],['Тайфун','#596142','#151617'],
 ['Молния','#aa2943','#ff8525'],['Полярный','#ced2ca','#23bab9']
]
data.push(['1','','Туристический','Зевс','Микарта','AUS-10 · Stonewash. Плавная спинка и овальные накладки.'])
spec.push(['270 мм','185 г (образец)'])
series.push('Zeus')
additions.push(['Зевс','Zeus','宙斯'])
const edgeModels=[zeus,2,1,16]
let toneZ=0
function drawing(detail=false){
 const [name,color,accent]=zFinishes[toneZ]
 return `<svg role="img" aria-label="Зевс · ${name}" viewBox="${detail?'445 0 510 210':'0 0 960 210'}" style="width:100%;display:block;height:auto">
 <defs>
 <linearGradient id="steelZ" x2="0" y2="1"><stop stop-color="#fafafa"/><stop offset=".45" stop-color="#b9bdbf"/><stop offset="1" stop-color="#737a82"/></linearGradient>
 <linearGradient id="shadeZ" x2="0" y2="1"><stop stop-color="white" stop-opacity=".5"/><stop offset=".26" stop-opacity="0"/><stop offset=".68" stop-opacity=".08"/><stop offset="1" stop-opacity=".76"/></linearGradient>
 <pattern id="grainZ" width="48" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><path d="M0 4 Q12 0 24 4T48 4 M0 7 Q12 3 24 7T48 7" fill="none" stroke="#fff" opacity=".16"/></pattern></defs>
 <path fill="url(#steelZ)" d="M25 136L139 58H495L506 150H455Q441 150 430 165H202Q109 165 25 136"/>
 <path fill="#ffffff85" d="M25 136L145 88H424L455 150L424 86H148L139 58Z"/>
 <path d="M25 136Q109 165 202 165H430" stroke="#fff" stroke-width="3" fill="none"/>
 <rect x="166" y="67" width="194" height="13" rx="7" fill="#707478" stroke="#eee"/>
 <image href="Cicada.svg" x="368" y="61" width="33" height="23"/><text x="404" y="78" fill="black" font-size="12" letter-spacing="2">ЗЕВС</text>
 <path id="gripZ" d="M472 56Q643 29 791 45Q871 52 917 38Q947 58 928 131Q923 154 898 151Q840 131 761 147Q696 162 621 143Q533 117 508 160L476 151Q461 107 472 56Z" fill="${color}" stroke="${accent}" stroke-width="5"/>
 ${['grainZ','shadeZ'].map(id=>'<path fill="url(#'+id+')" d="M472 56Q643 29 791 45Q871 52 917 38Q947 58 928 131Q923 154 898 151Q840 131 761 147Q696 162 621 143Q533 117 508 160L476 151Q461 107 472 56Z"/>').join('')}
 ${[543,812,898].map(x=>'<circle cx="'+x+'" cy="93" r="'+(x===898?14:9)+'" stroke="url(#steelZ)" stroke-width="5" fill="#151619"/>').join('')}</svg>`
}
function frontZ(){
 main.innerHTML=`<section class="launch"><div><small>CICADA　 /　 КОЛЛЕКЦИЯ 2027</small><h1>Зевс</h1><p>Пять оттенков микарты. Матовая сталь AUS-10.</p><a class="cta" href="#zeus">Смотреть модель　↗</a></div><a href="#zeus">${drawing()}</a></section>
 <div class="flex"><h2>Серия S</h2><a href="#all" class="accent">Весь каталог →</a></div>
 <p>Четыре модели с выбором гладкой или комбинированной кромки.</p>${tiles(edgeModels)}
 <h2>Коллекция</h2><div class="filters">${cats.map((c,i)=>'<a href="#c'+i+'">'+c+'</a>').join('')}</div>${tiles([0,3,6,15,22,26,30,31])}`
}
function edgeChoice(i){
 return edgeModels.includes(i)?`<div class="edge"><small>Кромка · концепт</small><p><a href="${url(i)}" aria-current="${!isS(i)}">Гладкая</a> <a href="${url(i)}-s" aria-current="${isS(i)}">S · Полусеррейтор</a></p>${isS(i)?'<p>Комбинированная кромка для шнура и упаковки. На иллюстрации показана базовая версия.</p>':''}</div>`:''
}
function isS(i){return location.hash===url(i)+'-s'}
function showZ(){
 idx=zeus
 document.title='Зевс'+(isS(idx)?' S':'')+' · CICADA'
 main.innerHTML=`<div class="crumb"><a href="#all">Каталог</a>　 /　 Зевс</div><div class="product"><div><button class="zart" onclick="popup(drawing(),true)" aria-label="Увеличить">${drawing()}</button><details><summary>Рукоять крупным планом</summary>${drawing(true)}</details></div>
 <section><small>КОНЦЕПТ　 /　 2027</small><h1>Зевс${isS(idx)?' S':''}</h1>
 <p>Матовая сталь с продольным долом. У рукояти плавная спинка, скруглённый торец и неглубокая выемка под указательный палец. Рисунок микарты продолжается по всей длине накладок.</p>
 <b>Микарта · ${zFinishes[toneZ][0]}</b><div class="zcolors">${zFinishes.map(([n,c,a],j)=>`<button aria-pressed="${toneZ===j}" onclick="toneZ=${j};showZ()"><i style="background:${c};border-bottom:3px solid ${a}"></i>${n}</button>`).join('')}</div>
 ${edgeChoice(idx)}
 ${[['Сталь','AUS-10 · Stonewash'],['Общая длина','270 мм'],['Клинок','136 мм'],['Обух','4 мм'],['Ножны','Kydex'],['Масса образца','185 г (образец)']].map(([a,b])=>'<div class="flex info"><span>'+a+'</span><b>'+b+'</b></div>').join('')}
 <p class="note">¹ Масса исходного образца. Вес и баланс версии с микартой предстоит проверить на прототипе.</p>
 <div class="actions"><button class="cta" onclick="toggle('cmp',idx)">${cmp.includes(idx)?'Убрать из сравнения':'Сравнить'}</button><button onclick="toggle('fav',idx)">${fav.includes(idx)?'Из избранного':'В избранное'}</button><a href="#compare">Сравнение →</a></div></section></div><h2>Серия S</h2>${tiles(edgeModels.slice(1))}`
}
const num=i=>String(i+1).padStart(2,'0');
const $=s=>document.getElementById(s), main=$('main'),modal=$('modal'),cats=['Все модели','Походные','Лагерные','Компактные','Складные','Инструменты','Пасека','Линейки'],ids=data.map((_,i)=>i),paths={search:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',heart:'M12 21L3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z',bars:'M4 20V10M10 20V3M16 20V7M22 20V14',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2',share:'M12 15V2m-5 5 5-5 5 5M4 10v11h16V10',prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',zoom:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 10h8m-4-4v8'}
const icon=k=>'<svg viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>',btn=(k,t,fn,cls='')=>`<button title="${t}" aria-label="${t}" class="${cls}" onclick="${fn}">${icon(k)}</button>`
let fav=[],cmp=[],idx=0,frame=0,timer
try{fav=JSON.parse(localStorage.fav||'[]');cmp=JSON.parse(localStorage.cmp||'[]');document.body.classList.remove('light')}catch{}
function notice(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2200)}
function head(){$('tools').innerHTML=btn('search','Поиск','searchBox()')+'<a aria-label="Сравнение" href="#compare">'+icon('bars')+'<b>'+ (cmp.length||'')+'</b></a><a aria-label="Избранное" href="#fav">'+icon('heart')+'<b>'+(fav.length||'')+'</b></a>'}
function theme(){let day=document.body.classList.toggle('light');try{localStorage.day=+day}catch{}}
function toggle(k,i){let l=k==='fav'?fav:cmp;if(l.includes(i))l.splice(l.indexOf(i),1);else l.push(i);try{localStorage[k]=JSON.stringify(l)}catch{}render();notice(l.includes(i)?(k==='fav'?'В избранном':'Добавлено в сравнение'):'Удалено из списка')}
const sku=i=>'CB-27-'+String(i+1).padStart(2,'0'),url=i=>i===zeus?"#zeus":i>=32?'#'+(i+1):i>=24?'#bee'+(i-24):'#'+(i+1),img=i=>stage(i),pic=(i,f=0)=>`<div class="pic v${f}">${img(i)}</div>`, category=i=>cats[data[i][0]]
function tiles(arr){return '<div class="grid">'+arr.map(i=>`<a class="tile" href="${url(i)}" onclick="modal.close()">${pic(i)}<small>${"CICADA · "}${sku(i)}　/　${category(i)}</small><h3>${data[i][3]}</h3>${data[i][4]}</a>`).join('')+'</div>'}
function stage(i,f=0){
if(i===zeus)return `<span class="layer zpic">${drawing()}</span>`
if(f===4)return `<span class="layer view4"><img src="files/${num(i)}.svg" alt="Маркировка"></span>`
let src=data[i][1]
return `<span class="layer view${f} ${i>=24||src.startsWith('plate')?'flat':''}"><img src="${src}" alt="${data[i][3]}">${i<17?'<img alt="" src="g'+i+'-'+styles[i]+'.svg">':''}</span>`}
const angles=['Общий вид','Рукоять','Клинок','Профиль','Маркировка · увеличено','На светлом фоне','Коробка · концепт','На побережье · коллаж']
function gallery(){
let i=idx,n=i<17?8:1
$('gallery').innerHTML=`<div class="thumbs">${Array.from({length:n},(_,j)=>`<button class="pic ${frame===j?'on':''}" aria-label="${angles[j]}" title="${angles[j]}" onclick="viewFrame(${j})">${stage(i,j)}</button>`).join('')}</div><div><div class="pic"><button onclick="zoom()" aria-label="Увеличить">${stage(i,frame)}</button></div><p class="note">${angles[frame]} ${refs[i]?'<a class="accent" href="'+refs[i][1]+'" target="_blank" rel="noopener"> · Основа eKnives ↗</a>':''}</p></div>`}
function viewFrame(n){frame=n;gallery()}
function choose(j){finish(idx,j);product(idx)}
function options(i){if(i>=17||mono(i))return '';return `<div class="swatches">${tones.map((c,j)=>`<button style="background:#${c}" aria-label="${gripName(i,j)}" title="${gripName(i,j)}" aria-pressed="${styles[i]===j}" onclick="choose(${j})"></button>`).join('')}</div><p>${gripName(i,styles[i])} · <a class="accent" href="https://www.ozon.ru/product/${codes[styles[i]]}/" target="_blank" rel="noopener">Образец Ozon № ${codes[styles[i]]} ↗</a></p>`}
function popup(body,wide=false){modal.className=wide?'wide':'';modal.innerHTML='<div style="text-align:right"><button onclick="modal.close()">Закрыть ✕</button></div>'+body;modal.showModal()}
function zoom(){popup('<div class=pic>'+stage(idx,frame)+'</div>',true)}
function searchBox(){popup('<input type="search" aria-label="Поиск" placeholder="Название, материал или артикул" oninput="results(this.value)"><div id="res"></div>');results('');modal.querySelector('input').focus()}
function results(q){let a=ids.filter(i=>(sku(i)+' '+category(i)+' '+data[i].slice(2).join(' ')+' '+(i===31?'дегустатор ложечка ложка брелок ключи мёд капля':i>=32?category(i):i>=24?'медосбор пасечный пчеловод '+spec[i][0]:'')).toLowerCase().replaceAll('ё','е').includes(q.trim().toLowerCase().replaceAll('ё','е')));$('res').innerHTML=a.length?a.map(i=>`<a class="flex line" style="padding:12px" onclick="modal.close()" href="${url(i)}">${data[i][3]}<small>${"CICADA · "}${sku(i)}</small></a>`).join(''):'<p>Совпадений нет</p>'}
async function share(){let link=location.href.split('#')[0]+(location.hash.startsWith('#id')?location.hash:url(idx));try{await navigator.clipboard.writeText(link);notice('Ссылка скопирована')}catch{popup('<input id="link" readonly>');$('link').value=link;$('link').select()}}
function product(i){
idx=i;let [cat,file,profile,name,mat,txt]=data[i],same=ids.filter(j=>data[j][0]===cat&&i!==j),related=[i,...same].slice(0,4)
let title=(cat==='5'?'':cat==='4'?'Складной нож ':i===6?'Нож-топорик ':'Нож ')+name
document.title=title+' — CICADA'
main.innerHTML=`<div class="crumb"><a href="#all">Каталог</a><span>›</span><a href="#c${cat}">${category(i)}</a><span>›</span>${name}</div><div class="product"><div class="gallery" id="gallery"></div><section><div class="flex meta"><strong><em>//</em> CICADA · ${series[i]}</strong><div class="actions"><button onclick="toggle('cmp',idx)" class="${cmp.includes(i)?'on':''}">${cmp.includes(i)?'Убрать из сравнения':'Сравнить'}</button>${btn('heart','Избранное',"toggle('fav',idx)",fav.includes(i)?'on':'')+btn('share','Скопировать ссылку','share()')}</div></div><h1>${title}${isS(i)?" S":""}</h1>${edgeChoice(i)}${i===22?'<a class="accent" href="#bee0">Новая версия с вилкой · Пасечник 220 →</a>':""}<div class="flex"><small class="accent">●　Концепт 2027</small><small>Арт. ${sku(i)}</small></div><div class="info"><div><small>${cat==='5'?'Тип':'Профиль / модель'}</small><b>${profile}</b></div><div><small>Отделка</small><b>${mat}</b></div></div>${i<17?`<div class="info"><div><small>Сталь клинка</small><b>AUS-10</b></div><div><small>Поверхность</small><b>${steelFinish[i]}</b></div></div><p class="note">${formats[i]} · ${mono(i)?'Единая деталь без накладок':i>=15?'Складная конструкция':'Фиксированный клинок'}</p>`:''}<div class="info"><div><small>Длина ≈</small><b>${spec[i][0]}</b></div><div><small>Масса ≈</small><b>${spec[i][1]}</b></div></div><p class="note">Проектные ориентиры${i<17?' без ножен. Цикада только на клинке':''}. Обмеров пока нет.</p>${options(i)}${i<17&&!mono(i)?'<div class="links"><button onclick="choose(baseStyles[idx])">Вернуть базовый цвет</button><a href="#materials">Материалы ↗</a></div>':''}<div class="flex"><b>Модели серии</b><a class="accent" href="#c${cat}">Все ${same.length+1} ›</a></div><div class="variants">${related.map(j=>`<a href="${url(j)}" class="variant ${i===j?'active':''}">${pic(j)}${data[j][3]}</a>`).join('')}</div><button class="cta" onclick="toggle('fav',idx)">${fav.includes(i)?'Убрать из избранного':'В избранное'}　${icon('heart')}</button><p class="note">${refs[i]?'Концепт на основе фотографии eKnives. Цвета условные.':'Предварительный эскиз.'} Продажи закрыты.</p><a class="proof" href="files/${num(i)}.svg" download><img src="files/${num(i)}.svg" alt="${name}"></a><a class="accent" download href="files/${num(i)}.svg">Макет надписи SVG ↓</a><p>В PDF представлен базовый вариант.</p><a class="accent" href="CICADA-Generation-II.pdf#page=${i+1}">Лист A4 · ${name} ↓</a>${passport(i)}<details open><summary>Описание</summary><p>${txt}</p></details><details><summary>Характеристики</summary><p>Серия — ${category(i)}<br>Форма — ${profile}<br>Отделка — ${mat}<br>${i<17?'Клинок — AUS-10 · '+steelFinish[i]+'<br>Формат — '+formats[i]+'<br>':''}Ориентиры — ${spec[i].join(" · ")}. Итоговые параметры после обмера.</p></details><details><summary>Сравнение моделей</summary><p>Отметьте нужные модели кнопкой «Сравнить» и <a class="accent" href="#compare">откройте таблицу</a>.</p></details></section></div><h2>Ещё в коллекции</h2>${tiles(ids.filter(j=>!related.includes(j)).slice(0,4))}`
gallery()}
function render(){
head();let h=location.hash.slice(1)||'home';
if(h==='home')return frontZ()
if(['zeus','zeus-s','52','id52'].includes(h))return showZ()
if(h.endsWith('-s')){let n=edgeModels.find(i=>isS(i));if(n!==undefined)return product(n)}
if(h==='custom')return custom3()
if(h==='work')return costs(31)
if(/^cost[0-9]+$/.test(h)&&ids.includes(+h.slice(4)-1))return costs(+h.slice(4)-1)
if(/^id[0-9]+$/.test(h)&&ids.includes(+h.slice(2)-1))return sheet3(+h.slice(2)-1,true)
if(ids.includes(+h-1)){recordView(+h-1);return +h>32?sheet3(+h-1):+h>24?apiary(+h-25):product(+h-1)}
document.title='CICADA · Каталог 2027'
if(h==='apiary'){apiary();main.innerHTML+='<h2>Осмотр и учёт ульев</h2>'+tiles(ids.slice(32,44));return}if(/^bee[0-7]$/.test(h))return recordView(24+Number(h[3])),apiary(+h[3]);
if(h==='map')return mapView()
if(h==='pack'){packs();main.innerHTML+='<h2>Подарочные серии</h2><div class="links"><a href="#custom">Собрать комплект →</a></div>';return}
if(h==='materials')return materials()
if(['en','zh'].includes(h))return international(h)
if(h.startsWith('line-')&&series.includes(h.slice(5))){main.innerHTML='<h1>'+h.slice(5)+'</h1>'+tiles(ids.filter(i=>series[i]===h.slice(5)));return}
if(h==='files'){main.innerHTML=`<h1>Макеты CICADA</h1><a class="accent" href="Kaplya.pdf">Капля · лист PDF ↓</a><p><a class="accent" href="CICADA-III.pdf">Общий каталог · 54 страницы ↓</a></p><a class="accent" href="CICADA-Medosbor.pdf">Медосбор · 10 страниц ↓</a><p>Чёрные линии на прозрачном фоне. Надписи переведены в кривые.</p><div class="downloads"><a class="download" download href="files/CICADA-Black.svg"><img src="files/CICADA-Black.svg" alt="">Цикада · SVG ↓</a><a class="download" download href="files/CICADA-2027.svg"><img src="files/CICADA-2027.svg" alt="">CICADA EST. 2027 · SVG ↓</a><div class="download"><a href="files/CICADA-Proof.pdf">Проба маркировки · 2 страницы ↓</a><a href="CICADA-Generation-II.pdf">Модели и рукояти · 24 страницы ↓</a><small>Пробу печатайте в масштабе 100 %. Листы моделей без масштаба.</small></div></div><h2>Маркировка моделей</h2><div class="downloads">${ids.slice(0,24).map(i=>`<div class="download"><a href="${url(i)}">${sku(i)} · ${data[i][3]}</a><img src="files/${num(i)}.svg" alt=""><div class="flex"><a class="accent" download href="files/${num(i)}.svg">SVG ↓</a><a href="CICADA-Generation-II.pdf#page=${i+1}">Лист A4 ↗</a></div></div>`).join('')}</div>`;return}
if(h==='about'){main.innerHTML='<section class="prose"><h1>Мастерская CICADA</h1><p>Пластун, Терней, Амгу и Ольга дали имена первой коллекции. В цветах рукоятей — кедровая кора, прибрежная галька и метки таёжных троп.</p><img width="100%" src="coast.png" alt="Побережье Приморья"><h2>Коллекция 2027</h2><p>На сайте представлены эскизы. Рукояти можно посмотреть в семи вариантах отделки. Цены, сроки выпуска и характеристики будут известны после испытаний образцов.</p><a class="accent" href="#all">Открыть каталог →</a></section>';return}
if(h==='compare'){main.innerHTML='<h1>Сравнение</h1>'+(cmp.length?'<div class="sheet"><table>'+['Модель','Габарит ≈','Масса ≈','Серия','Профиль / модель','Отделка','Описание',''].map((t,j)=>'<tr><td>'+t+'</td>'+cmp.map(i=>`<td>${['<a href="'+url(i)+'">'+img(i)+'<br>'+data[i][3]+'</a>',...spec[i],category(i),data[i][2],data[i][4],data[i][5],'<button onclick="toggle(\'cmp\','+i+')">Удалить ×</button>'][j]}</td>`).join('')+'</tr>').join('')+'</table></div>':'<p>Нажмите «Сравнить» на странице модели.</p>')+'<p><a href="#all" class="accent">К каталогу →</a></p>';return}
let k=h[0]==='c'?+h.slice(1):0,arr=h==='fav'?fav:ids.filter(i=>!k||+data[i][0]===k||(k===7&&i===26))
if(arr.includes(zeus)&&h!=='fav')arr=[zeus,...arr.filter(i=>i!==zeus)]
main.innerHTML='<h1>'+(h==='fav'?'Избранное':cats[k]||'Каталог')+'</h1><div class="filters">'+cats.map((c,i)=>`<a href="#c${i}" class="${k===i&&h!=='fav'?'active':''}">${c}</a>`).join('')+'</div>'+(k===6?'<a class="accent" href="#apiary">Медосбор · чехол и проверка комплекта →</a>':'')+(arr.length?`<div class="form3"><input id="q3" type="search" placeholder="Поиск по названию, материалу или размеру" aria-label="Поиск в разделе"><select aria-label="Кромка" id="edge27"><option value="">Все кромки</option><option value="plain">Гладкая</option><option value="s">Серия S · Полусеррейтор</option></select><select aria-label="Сортировка" id="sort3"><option value="">По артикулу</option><option value="name">По названию</option><option value="size">По первому габариту</option></select></div><div id="out3">${tiles(arr)}</div>`:'<p>Нажмите на сердце в карточке, чтобы сохранить модель.</p>');if(arr.length){$('edge27').onchange=$('q3').oninput=$('sort3').onchange=()=>{
let e=$('edge27').value
filter3(arr.filter(i=>!e||(e==='s'?edgeModels.includes(i):i<17||i===zeus)))
if(e==='s')$('out3').querySelectorAll('a.tile').forEach(a=>{a.hash+='-s';a.querySelector('h3').textContent+=' S'})
}}}
onhashchange=()=>{modal.close();frame=0;render();scrollTo(0,0)};render()

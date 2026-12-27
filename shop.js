const zeus=data.length
const zFinishes=[
 ['Гром','#41434a','#ff792c'],['Шторм','#747a80','#ccd2d5'],['Тайфун','#596142','#151617'],
 ['Молния','#aa2943','#ff8525'],['Полярный','#ced2ca','#23bab9']
]
data.push(['1','','Туристический','Зевс','Микарта','AUS-10 · Stonewash. Плавная спинка и овальные накладки.'])
spec.push(['270 мм','Уточняется'])
series.push('Zeus')
additions.push(['Зевс','Zeus','宙斯'])
const edgeModels=[zeus,2,1,16]
let toneZ=0
const num=i=>String(i+1).padStart(2,'0');
const $=s=>document.getElementById(s), main=$('main'),modal=$('modal'),cats=['Все модели','Походные','Лагерные','Компактные','Складные','Инструменты','Пасека','Линейки'],ids=data.map((_,i)=>i),paths={search:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',heart:'M12 21L3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z',bars:'M4 20V10M10 20V3M16 20V7M22 20V14',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2',share:'M12 15V2m-5 5 5-5 5 5M4 10v11h16V10',prev:'M20 12H4m7-7-7 7 7 7',next:'M4 12h16m-7-7 7 7-7 7',zoom:'M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M6 10h8m-4-4v8'}
const icon=k=>'<svg viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>',btn=(k,t,fn,cls='')=>`<button title="${t}" aria-label="${t}" class="${cls}" onclick="${fn}">${icon(k)}</button>`
let fav=[],cmp=[],idx=0,frame=0,timer
function storedList(key){
 const list=readKey(key,[])
 return Array.isArray(list)?Array.from(new Set(list.filter(i=>ids.includes(i)))):[]
}
fav=storedList('fav');cmp=storedList('cmp')
function notice(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2200)}
const sku=i=>'CB-27-'+String(i+1).padStart(2,'0'),url=i=>i===zeus?"#zeus":i>=32?'#'+(i+1):i>=24?'#bee'+(i-24):'#'+(i+1),img=i=>stage(i),pic=(i,f=0)=>`<div class="pic v${f}">${img(i)}</div>`, category=i=>cats[data[i][0]]
function originalArt(i,f=0){

if(f===4)return `<span class="layer view4"><img src="files/${num(i)}.svg" alt="Маркировка"></span>`
let src=data[i][1]
return `<span class="layer view${f} ${i>=24||src.startsWith('plate')?'flat':''}"><img src="${src}" alt="${data[i][3]}">${i<17?'<img alt="" src="g'+i+'-'+styles[i]+'.svg">':''}</span>`}
function gallery(){
 $('gallery').innerHTML=`<div class="pic" style="grid-column:1/-1"><button onclick="zoom()" aria-label="Увеличить изображение">${stage(idx,0)}</button></div>`
}
function popup(body,wide=false){modal.className=wide?'wide':'';modal.innerHTML='<div style="text-align:right"><button onclick="modal.close()">Закрыть ✕</button></div>'+body;if(!modal.open)modal.showModal()}
function zoom(){popup('<div class=pic>'+stage(idx,frame)+'</div>',true)}
function originalTool(i){
idx=i;let [cat,file,profile,name,mat,txt]=data[i],same=ids.filter(j=>data[j][0]===cat&&i!==j),related=[i,...same].slice(0,4)
let title=name
document.title=title+' — CICADA'
main.innerHTML=`<div class="crumb"><a href="#all">Каталог</a><span>›</span><a href="#c${cat}">${category(i)}</a><span>›</span>${name}</div><div class="product"><div class="gallery" id="gallery"></div><section><div class="flex meta"><strong><em>//</em> CICADA · ${series[i]}</strong><div class="actions"><button onclick="toggle('cmp',idx)" class="${cmp.includes(i)?'on':''}">${cmp.includes(i)?'Убрать из сравнения':'Сравнить'}</button>${btn('heart','Избранное',"toggle('fav',idx)",fav.includes(i)?'on':'')+btn('share','Скопировать ссылку','share()')}</div></div><h1>${title}</h1>${i===22?'<a class="accent" href="#bee0">Новая версия с вилкой · Пасечник 220 →</a>':""}<div class="flex"><small class="accent">●　Концепт 2027</small><small>Арт. ${sku(i)}</small></div><div class="info"><div><small>${cat==='5'?'Тип':'Профиль / модель'}</small><b>${profile}</b></div><div><small>Отделка</small><b>${mat}</b></div></div><div class="info"><div><small>Длина ≈</small><b>${spec[i][0]}</b></div><div><small>Масса ≈</small><b>${spec[i][1]}</b></div></div><p class="note">Проектные ориентиры. Обмеров пока нет.</p><div class="flex"><b>Модели серии</b><a class="accent" href="#c${cat}">Все ${same.length+1} ›</a></div><div class="variants">${related.map(j=>`<a href="${url(j)}" class="variant ${i===j?'active':''}">${pic(j)}${data[j][3]}</a>`).join('')}</div><button class="cta" onclick="toggle('fav',idx)">${fav.includes(i)?'Убрать из избранного':'В избранное'}　${icon('heart')}</button><p class="note">Предварительный эскиз. Продажи закрыты.</p><a class="proof" href="files/${num(i)}.svg" download><img src="files/${num(i)}.svg" alt="${name}"></a><a class="accent" download href="files/${num(i)}.svg">Макет надписи SVG ↓</a><p>В PDF представлен базовый вариант.</p><a class="accent" href="CICADA-Generation-II.pdf#page=${i+1}">Архивный лист · ${name} ↓</a>${passport(i)}<details open><summary>Описание</summary><p>${txt}</p></details><details><summary>Характеристики</summary><p>Серия — ${category(i)}<br>Форма — ${profile}<br>Отделка — ${mat}<br>Ориентиры — ${spec[i].join(" · ")}. Итоговые параметры после обмера.</p></details><details><summary>Сравнение моделей</summary><p>Отметьте нужные модели кнопкой «Сравнить» и <a class="accent" href="#compare">откройте таблицу</a>.</p></details></section></div><h2>Ещё в коллекции</h2>${tiles(ids.filter(j=>!related.includes(j)).slice(0,4))}`
gallery()}
function library6(){main.innerHTML=`<h1>Каталоги и макеты</h1><div class="links"><a href="m6/CICADA-2027.pdf">Ножи 2027 · новая коллекция PDF ↓</a><a href="#knives">Ножи онлайн →</a></div><a class="accent" href="Kaplya.pdf">Капля · лист PDF ↓</a><p><a class="accent" href="CICADA-III.pdf">Архив · предыдущее издание ↓</a></p><a class="accent" href="CICADA-Medosbor.pdf">Медосбор · 10 страниц ↓</a><p>Чёрные линии на прозрачном фоне. Надписи переведены в кривые.</p><div class="downloads"><a class="download" download href="files/CICADA-Black.svg"><img src="files/CICADA-Black.svg" alt="">Цикада · SVG ↓</a><a class="download" download href="files/CICADA-2027.svg"><img src="files/CICADA-2027.svg" alt="">CICADA EST. 2027 · SVG ↓</a><div class="download"><a href="files/CICADA-Proof.pdf">Проба маркировки · 2 страницы ↓</a><a href="CICADA-Generation-II.pdf">Архив рукоятей · 24 страницы ↓</a><small>Пробу печатайте в масштабе 100 %. Листы моделей без масштаба.</small></div></div><h2>Маркировка моделей</h2><div class="downloads">${ids.slice(0,24).map(i=>`<div class="download"><a href="${url(i)}">${sku(i)} · ${data[i][3]}</a><img src="files/${num(i)}.svg" alt=""><div class="flex"><a class="accent" download href="files/${num(i)}.svg">SVG ↓</a><a href="CICADA-Generation-II.pdf#page=${i+1}">Прежний лист ↗</a></div></div>`).join('')}</div>`;return}

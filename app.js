'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const icon=name=>'<svg class="ico" aria-hidden="true"><use href="#i-'+name+'"></use></svg>';
const destinations=[
 {big:'Сочи',short:'Сочи',country:'Россия',line:'Красная Поляна',area:'Горы и побережье',path:'/info/russia/krasnodarskij-kraj/sochi',more:'/info/sochi/hotels',link:'Отели Сочи',alt:'Красная кабина канатной дороги над горнолыжными склонами Красной Поляны'},
 {big:'Стамбул',short:'Стамбул',country:'Турция',line:'Босфор',area:'Два берега Босфора',path:'/info/turkey/stambul',more:'/info/turkey/stambul/hotels',link:'Отели Стамбула',alt:'Белый паром идёт по Босфору на фоне минаретов Стамбула'},
 {big:'Египет',short:'Египет',country:'Африка',line:'Гиза',area:'Пирамиды Гизы',path:'/info/egypt',more:'/info/egypt/tours/otdyh/plyazhnyj-otdyh',link:'Пляжный отдых в Египте',alt:'Караван у пирамид Гизы'},
 {big:'Япония',short:'Япония',country:'Азия',line:'Фудзи',area:'Сакура и Фудзи',path:'/info/japan',more:'/info/japan/excursions',link:'Экскурсии в Японии',alt:'Пагода и цветущая сакура на фоне вершины Фудзи'},
 {big:'Пхукет',short:'Пхукет',country:'Таиланд',line:'Андаманское море',area:'Андаманское море',path:'/info/thailand/puket',more:'/info/thailand/puket/hotels',link:'Отели Пхукета',alt:'Тайская лодка в бирюзовой бухте у известняковых скал'}
];
const departures=[['Москва',''],['Санкт-Петербург','spb.'],['Казань','kaz.'],['Екатеринбург','ekb.'],['Уфа','ufa.'],['Самара','sam.']];
const paths=["/info/russia/kamchatskij-kraj/petropavlovsk-kamchatskij/excursions/vulkani-kamchatki-4-dn-ru-kamchatka-sbornie-gruppovie-turi-ii","/info/uae/dubaj/dubaj/excursions/premium-package-intourist-ae-oae-ekskursionnie-turi-i","/info/russia/dagestan/mahachkala/excursions/sulakskij-kanjon-premium-viezd-iz-mahachkali-ru-dagestan-odnodnevnie-ekskursii"];
const routes=[
 {title:'Вулканы Камчатки',meta:'Россия · 4 дня',desc:'От чёрного песка Халактырского пляжа до снежных склонов Вилючинского перевала.',alt:'Петропавловск-Камчатский на фоне заснеженного вулкана'},
 {title:'Дубай, Абу-Даби и Оман',meta:'ОАЭ и Оман · 7 дней',desc:'Прогулка на лодке доу по Дубай Марине, мечеть шейха Зайда в Абу-Даби и закат в пустыне.',alt:'Архитектура и каналы Дубая'},
 {title:'Сулакский каньон',meta:'Россия · 1 день',desc:'Из Махачкалы к изгибам реки Сулак. В маршруте — село Зубутли и смотровая площадка над каньоном.',alt:'Изумрудный Сулак течёт между скалистыми склонами'}
];
const paper=[{"file":"01-moscow-bridge.jpg","caption":"Москва, Крымский мост","year":"1938","artist":"Н. Жуков","source":"https://zhukov.eletsmuseum.ru/reklamnye-plakaty-v-sovetskoj-turindustrii-ko-vsemirnomu-dnyu-turizma/","url":"https://zhukov.eletsmuseum.ru/wp-content/uploads/2024/09/москва-крымский-мост-1938-год-.jpg","kind":"poster","width":443,"height":720},{"file":"07-armenia.jpg","caption":"Армения","year":"1935","artist":"С. Игумнов","source":"https://retours.eu/en/39-intourist-USSR-posters/","url":"https://cdn.retours.eu/nl/39-intourist-USSR-posters/enlarge/soviet-armenia-Igumnov.jpg","kind":"poster","width":1420,"height":2048},{"file":"09-central-asia.jpg","caption":"Средняя Азия","year":"ок. 1935","artist":"М. Нестерова","source":"https://retours.eu/en/39-intourist-USSR-posters/","url":"https://cdn.retours.eu/nl/39-intourist-USSR-posters/enlarge/Intourist-soviet-central-asia.jpg","kind":"poster","width":1000,"height":1517},{"file":"03-caucasus.jpg","caption":"Кавказ","year":"1936","artist":"Н. Жуков","source":"https://zhukov.eletsmuseum.ru/ko-vsemirnomu-dnyu-turizma-plakaty-n-n-zhukova-sozdannye-dlya-inturista-v-30-e-gody-20-veka/","url":"https://zhukov.eletsmuseum.ru/wp-content/uploads/2020/09/22.-кавказ.jpg","kind":"poster","width":437,"height":634}];
const digits=n=>String(n).padStart(2,'0');
const dateKey=d=>d.getFullYear()+'-'+digits(d.getMonth()+1)+'-'+digits(d.getDate());
const now=new Date(), min=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
const defaultDate=new Date(now.getFullYear(),now.getMonth()+1,15);
const pretty=s=>new Date(s+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}).replace(/\s*г\.$/,'');
const plural=(v,list)=>list[(v%100>10 && v%100<20)?2:v%10===1?0:[2,3,4].includes(v%10)?1:2];
const nightsLabel=v=>v+' '+plural(v,['ночь','ночи','ночей']);
let dest=0,city=0,date=dateKey(defaultDate),nights=7,adults=2,kids=[],tempAdults,tempKids,route=0,timer;
let loved=[];
try{const f=JSON.parse(localStorage.getItem('intourist.atlas.v1')||'[]');if(Array.isArray(f))loved=f.filter(i=>Number.isInteger(i)&&destinations[i])}catch{}
const place=i=>[0,1,4].includes(i)?destinations[i].big+', '+destinations[i].country:destinations[i].big;
const situation=()=>adults+(adults===1?' взрослый':' взрослых')+(kids.length?', '+kids.length+' '+plural(kids.length,['ребёнок','ребёнка','детей'])+' ('+kids.map(v=>v+' '+plural(v,['год','года','лет'])).join(', ')+')':'');
const sheet=$('#sheet'),body=$('#modalBody');
function openSheet(title,markup){
 $('#modalName').textContent=title;
 body.innerHTML=markup;
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0;$('#modalName').focus({preventScroll:true});
}
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',2500)}
const sochi='<svg class="poster-name" aria-hidden="true" viewBox="0 0 405 154" fill="currentColor"><path d="M92 62H56V45Q56 30 47 30T38 45V109Q38 124 47 124T56 109V89H92V108Q92 154 47 154Q1 154 1 108V46Q1 0 47 0Q92 0 92 46Z"/><path fill-rule="evenodd" d="M100 45Q100 0 147 0T194 45V109Q194 154 147 154T100 109ZM138 44Q138 30 147 30T156 44V110Q156 124 147 124T138 110Z"/><path d="M203 3H240V60Q240 76 251 76L259 75V3H296V151H259V103Q203 114 203 66Z M307 3H342V82L367 3H404V151H369V74L345 151H307Z"/></svg>';
function updatePoster(i,animate=true){
 dest=(i+destinations.length)%destinations.length;
 const d=destinations[dest], sky=$('#sky');
 sky.className='art a'+dest;sky.setAttribute('aria-label',d.alt);
 if(animate){void sky.offsetWidth;sky.classList.add('cross')}
 const placeName=dest?'<svg class="poster-name" viewBox="0 0 400 124" aria-hidden="true"><text x="0" y="115" fill="currentColor" font-family="Oswald" font-weight="700" font-size="134" textLength="400" lengthAdjust="spacingAndGlyphs">'+d.big.toUpperCase()+'</text></svg>':sochi;
 const title=$('#poster');title.className='poster-type d'+dest+(dest?' alt':'');
 title.innerHTML='<div class="region">'+d.country+'</div><span class="sr">'+d.big+'</span>'+placeName+'<span class="caption">'+d.line+'</span>';
 $('#num').textContent=digits(dest+1);$('.counter').style.setProperty('--percent',((dest+1)*20)+'%');
 $('#where').textContent=place(dest);
}
function refresh(){
 $('#city').textContent=departures[city][0];$('#when').textContent=pretty(date);$('#length').textContent=nightsLabel(nights);
 $('#pax').textContent=kids.length?adults+' взр., '+kids.length+' дет.':situation();
}
function updateLoved(){
 $$('.like').forEach(el=>{
 const i=+el.dataset.i, on=loved.includes(i);
 el.setAttribute('aria-pressed',String(on));
 el.setAttribute('aria-label',(on?'Убрать из избранного':'В избранное')+' — '+destinations[i].big);
 });
 const fc=$('.fcount');fc.hidden=!loved.length;fc.textContent=loved.length;$('.fave').setAttribute('aria-label','Избранное, '+loved.length);
}
function printStamps(){
 $('#stamps').innerHTML=[1,3,2,4,0].map(i=>{
 const d=destinations[i];
 return '<div class="envelope"><button class="stamp" data-do="choose" data-i="'+i+'"><span class="stamp-inside"><span class="art a'+i+'" aria-hidden="true"></span><span class="stamp-line"><strong>'+d.big+'</strong><small>'+d.area+'</small></span></span></button><button class="icon like" data-do="like" data-i="'+i+'">'+icon('heart')+'</button></div>'
 }).join('');updateLoved()
}
function showRoute(i){
 route=i;
 $$('.route').forEach((el,k)=>{el.querySelector('.row-head').setAttribute('aria-expanded',String(i===k));el.querySelector('.toggle').innerHTML=icon(i===k?'minus':'plus');el.querySelector('.row-info').hidden=k!==i});
 $$('#photos img').forEach((el,k)=>{el.hidden=k!==i;el.classList.toggle('cross',k===i)});
}
function printRoutes(){
 $('#itinerary').innerHTML=routes.map((r,i)=>'<div class="route"><h3><button data-do="route" class="row-head" data-i="'+i+'" aria-controls="route-'+i+'"><span class="index">'+digits(i+1)+'</span><span class="rt"><span class="row-meta">'+r.meta+'</span><strong>'+r.title+'</strong></span><span class="toggle"></span></button></h3><div class="row-info" id="route-'+i+'"><p>'+r.desc+'</p><a class="route-link" href="https://intourist.ru'+paths[i]+'" rel="noopener" target="_blank">Смотреть программу '+icon('arrow-up-right')+'</a></div></div>').join('');
 showRoute(0);
}
function option(i,what,label,checked,art=''){return '<button class="opt" data-i="'+i+'" data-do="'+what+'" aria-pressed="'+checked+'">'+art+'<span>'+label+'</span>'+icon(checked?'check':'chevron-right')+'</button>'}
function dests(favs=false){
 const ids=favs?loved:destinations.map((x,i)=>i);
 openSheet(favs?'Избранное':'Куда поедем?',ids.map(i=>option(i,'choose',place(i)+'<small>'+destinations[i].area+'</small>',i===dest,'<span class="mini art a'+i+'"></span>')).join('')+(ids.length?'':'<p class="modal-text">Сохраните понравившиеся места с помощью сердца на каждой марке. Здесь появится ваша коллекция.</p><button class="primary" data-do="section" data-id="atlas">К направлениям</button>')+(favs&&loved.length?'<button class="sub" data-do="section" data-id="atlas">Изменить коллекцию</button>':'')+(!favs?external('Все направления Интуриста','https://intourist.ru/info/tours','sub'):''));
}
function count(label,num,what,min,max){
 return '<div class="count"><strong>'+label+'</strong>'+[-1,1].map((v,i)=>(i?'<output aria-live="polite">'+num+'</output>':'')+'<button class="icon" aria-label="'+(i?'Увеличить':'Уменьшить')+' · '+label+'" data-do="'+what+'" data-i="'+v+'" '+((i?num>=max:num<=min)?'disabled':'')+'>'+icon(i?'plus':'minus')+'</button>').join('')+'</div>';
}
function peopleUI(){
 return count('Взрослые',tempAdults,'adult',1,5)+count('Дети',tempKids.length,'child',0,3)+tempKids.map((age,j)=>'<label class="mydate">Возраст ребёнка '+(j+1)+' на дату вылета<select data-child="'+j+'">'+Array.from({length:18},(_,v)=>'<option value="'+v+'" '+(age===v?'selected':'')+'>'+(v===0?'До года':v+' '+plural(v,['год','года','лет']))+'</option>').join('')+'</select></label>').join('')+'<button class="primary" data-do="savePax">Готово</button>';
}
function external(text,url,cls=''){return '<a class="'+cls+'" href="'+url+'" rel="noopener" target="_blank">'+text+icon('arrow-up-right')+'</a>'}
const summary=()=>departures[city][0]+' → '+place(dest)+' · '+pretty(date)+' · '+nightsLabel(nights)+' · '+situation();
function result(){
 const d=destinations[dest],site='https://'+departures[city][1]+'intourist.ru';
 openSheet('Ваша поездка','<div class="art illustration a'+dest+'" role="img" aria-label="'+d.alt+'"></div><p class="summary">'+summary()+'</p><p class="helptext">Откроется страница направления на сайте Интуриста. Проверьте город вылета и укажите дату, число ночей и туристов. Там появятся актуальные цены и свободные места.</p>'+external('Перейти к подбору тура',site+d.path,'primary')+'<div class="plan-controls"><button data-do="copy" class="sub">'+icon('copy')+' Скопировать</button><button data-do="card" class="sub">'+icon('download')+' Скачать открытку</button></div><div class="modal-links">'+external(d.link,'https://intourist.ru'+d.more,'sm')+'<button data-do="close" class="sm">Изменить поездку '+icon('pencil')+'</button></div>');
}
function openMenu(){
 openSheet('Меню','<div class="modal-links">'+[['ticket','Подбор тура'],['atlas','Направления'],['programs','Экскурсии'],['heritage','Об Интуристе']].map(([id,t])=>'<button data-do="section" data-id="'+id+'">'+t+icon('arrow-down')+'</button>').join('')+external('Все туры','https://intourist.ru/info/tours')+external('Отели','https://intourist.ru/info/hotels')+external('Акции','https://intourist.ru/actions.aspx')+'<a href="tel:+74957750000">8 (495) 775-00-00 '+icon('phone')+'</a></div>')
}
function goTo(id){
 sheet.close();const el=$('#'+id);(id==='ticket'?$('.hero'):el).scrollIntoView({block:'start'});el.setAttribute('tabindex','-1');el.focus({preventScroll:true})
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-do]');if(!el)return;
 const i=+el.dataset.i;
 switch(el.dataset.do){
 case 'menu':openMenu();break;
 case 'prev':updatePoster(dest-1);break;
 case 'next':updatePoster(dest+1);break;
 case 'section':goTo(el.dataset.id);break;
 case 'close':sheet.close();break;
 case 'like':{
 const on=loved.includes(i);loved=on?loved.filter(k=>k!==i):[...loved,i];
 try{localStorage.setItem('intourist.atlas.v1',JSON.stringify(loved))}catch{}
 toast(destinations[i].short+(on?' · Убрано из избранного':' · Добавлено в избранное'));
 updateLoved();break}
 case 'favorites':dests(true);break;
 case 'destinations':dests();break;
 case 'choose':updatePoster(i);sheet.close();if($('#ticket').getBoundingClientRect().top<0||$('#ticket').getBoundingClientRect().bottom>innerHeight)goTo('ticket');else $('#where').parentElement.parentElement.focus({preventScroll:true});break;
 case 'cities':openSheet('Город вылета',departures.map((d,k)=>option(k,'city',d[0],k===city)).join(''));break;
 case 'city':city=i;refresh();sheet.close();break;
 case 'nights':openSheet('Количество ночей','<div class="choices">'+Array.from({length:21},(_,j)=>'<button data-do="length" data-i="'+(j+1)+'" aria-label="'+nightsLabel(j+1)+'" aria-pressed="'+(j+1===nights)+'">'+(j+1)+'</button>').join('')+'</div>');break;
 case 'length':nights=i;refresh();sheet.close();break;
 case 'dates':openSheet('Дата вылета','<form id="calendar"><label class="mydate">Когда хотите улететь?<input type="date" name="start" min="'+dateKey(min)+'" required value="'+date+'"></label><button class="primary" type="submit">Выбрать дату</button></form>');break;
 case 'people':tempAdults=adults;tempKids=kids.slice();openSheet('Туристы',peopleUI());break;
 case 'adult':case 'child':{
 if(el.dataset.do==='adult')tempAdults+=i;else if(i>0)tempKids.push(5);else tempKids.pop();
 body.innerHTML=peopleUI();
 const same=body.querySelector('[data-do="'+el.dataset.do+'"][data-i="'+i+'"]');(same.disabled?same.parentElement.querySelector('button:not(:disabled)'):same).focus({preventScroll:true});break}
 case 'savePax':adults=tempAdults;kids=tempKids.slice();refresh();sheet.close();break;
 case 'route':showRoute(route===i?-1:i);if(route===-1)$('#photos img:nth-child('+(i+1)+')').hidden=false;break;
 case 'archive':{const a=paper[i];const img=$$('.print img')[i].cloneNode();img.className='archive-detail';img.loading='eager';
 openSheet(a.caption,'<div class="archive-meta"><span>'+a.artist+' · '+a.year+'</span>'+external('Источник',a.source)+'</div>');body.prepend(img);break}
 case 'card':await exportCard(el);break;
 case 'copy':try{await navigator.clipboard.writeText(summary());el.textContent='Скопировано'}catch{const range=document.createRange();range.selectNodeContents($('.summary'));getSelection().removeAllRanges();getSelection().addRange(range);el.textContent='Текст выделен'}break;
 }
});
document.addEventListener('change',e=>{if(e.target.matches('[data-child]'))tempKids[+e.target.dataset.child]=+e.target.value});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='ticket')result();else if(e.target.id==='calendar'){date=e.target.elements.start.value;refresh();sheet.close()}});
sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});
let pointer;
$('#scene').addEventListener('touchstart',e=>{pointer=e.touches[0]},{passive:true});
$('#scene').addEventListener('touchend',e=>{if(!pointer)return;const t=e.changedTouches[0],dx=t.clientX-pointer.clientX,dy=t.clientY-pointer.clientY;if(Math.abs(dx)>55&&Math.abs(dy)<Math.abs(dx)*.5)updatePoster(dest+(dx<0?1:-1));pointer=null},{passive:true});
updatePoster(0,false);refresh();printStamps();printRoutes();
// Локальная открытка. Никаких запросов с параметрами путешественников.
async function exportCard(btn){
 const i=dest, d=destinations[i], from=departures[city][0], travel=pretty(date), duration=nightsLabel(nights),group=situation(), old=btn.innerHTML;
 btn.disabled=true;
 try{
 const w=1080,h=1350,ink='#082952',blue='#0e0adb',white='#fffdf2',orange='#ff861e';
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d',{alpha:false});
 const readPic=async src=>{const im=new Image();im.src=src;await im.decode();return im};
 const getArt=new URL(i?'./assets/directions.webp':'./assets/sochi.webp',document.baseURI).href;
 const art=await readPic(getArt);
 const logo=await readPic('data:image/svg+xml;charset=utf-8,'+encodeURIComponent($('header .logo svg').outerHTML));
 await document.fonts.load('700 120px Oswald',d.big.toUpperCase());await document.fonts.ready;
 function text(str,x,y,size,weight=500,color=ink,align='left',maxW=960,spacing=0,font='Rubik'){
  ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+font;ctx.textAlign=align;ctx.letterSpacing=spacing+'px';
  ctx.fillText(str,x,y,maxW);
 }
 function line(x1,y1,x2,y2,stroke=ink,wd=2,dash=[]){ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=stroke;ctx.lineWidth=wd;ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.setLineDash([])}
 ctx.fillStyle=white;ctx.fillRect(0,0,w,h);ctx.fillStyle=blue;ctx.fillRect(0,0,w,130);
 ctx.drawImage(logo,52,32,306,66);
 text('ОТКРЫТКА   /   '+digits(i+1),1028,76,27,520,'white','right',550,4);
 if(!i)ctx.drawImage(art,0,130,w,489);
 else ctx.drawImage(art,((i-1)%2)*art.width/2+2,Math.floor((i-1)/2)*art.height/2+2,art.width/2-4,art.height/2-4,0,130,w,489);
 ctx.save();ctx.translate(51,225);ctx.rotate(-.11);
 const wide=i===2?228:(i?310:241);
 text(d.country.toUpperCase(),wide/2,-19,20,650,ink,'center',wide*.64,4);
 line(0,-26,wide*.16,-26);line(wide*.84,-26,wide,-26);
 if(i===0){
 ctx.save();ctx.scale(wide/405,wide/405);ctx.fillStyle=ink;
 ctx.shadowOffsetX=3;ctx.shadowOffsetY=3;ctx.shadowColor='#fff1ce';
 const v=new DOMParser().parseFromString(sochi,'text/html');
 v.querySelectorAll('path').forEach(p=>ctx.fill(new Path2D(p.getAttribute('d')),'evenodd'));
 ctx.restore();text('КРАСНАЯ ПОЛЯНА',wide/2,120,13,670,ink,'center',wide,2);
 }else{text(d.big.toUpperCase(),0,i===2?49:74,i===2?77:101,700,ink,'left',wide,0,'Oswald')}
 ctx.restore();
 text('ПЛАН ПОЕЗДКИ',56,703,26,550,blue,'left',580,5);
 text(from,56,807,80,610,ink,'left',444,-3);
 text(d.big,1024,807,80,610,ink,'right',383,-3);
 const start=Math.min(515,55+ctx.measureText(from).width+44),end=Math.max(597,1024-ctx.measureText(d.big).width-48);
 line(start,782,end,782,orange,7);line(end-24,756,end+2,784,orange,7);line(end-24,808,end+2,780,orange,7);
 line(56,855,1024,855,'#adb9bf',2);
 text('Дата вылета',56,930,28,400,'#4e6076');
 text(travel,56,991,46,560,ink,'left',510,-1);
 text('Длительность',646,930,28,400,'#4e6076');
 text(duration,646,991,46,560,ink,'left',360,-1);
 text('Туристы',56,1068,28,400,'#4e6076');
 text(group,56,1127,46,560,ink,'left',970,-1);
 line(0,1192,w,1192,'#869bb2',2,[16,12]);
 ctx.fillStyle=blue;
 for(const x of [0,w]){ctx.beginPath();ctx.arc(x,1192,27,0,2*Math.PI);ctx.fill()}
 text('Неофициальное демо · Не билет',56,1284,27,450,ink,'left',675);
 ctx.fillStyle=ink;
 for(let x=769;x<1020;x+=7)ctx.fillRect(x,1244,1+((x*41)%5),58);
 canvas.toBlob(blob=>{
 if(!blob){btn.disabled=false;btn.textContent='Повторить';return}
 const a=document.createElement('a');a.download='intourist-'+['sochi','istanbul','egypt','japan','phuket'][i]+'.png';
 const url=URL.createObjectURL(blob);a.href=url;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),20000);
 btn.disabled=false;btn.innerHTML=old;
 },'image/png');
 }catch(e){btn.disabled=false;btn.textContent='Повторить загрузку';console.error(e.message)}
}


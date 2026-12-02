const profile = 'https://www.instagram.com/strona_po_stronie_00/';
const posts = [
  ['Hejterka','Natasza Socha','Powieść','2026-11-27','p/DgQJhxDtSd1'],
  ['Święto Karkonoszy','Sławek Gortych','Kryminał','2026-11-24','reel/DgIgHFONhgF','Karkonoska seria kryminalna'],
  ['Schronisko, które zostało zapomniane','Sławek Gortych','Kryminał','2026-11-21','p/DgAvOAQtKFg','Karkonoska seria kryminalna'],
  ['Schronisko, które spowijał mrok','Sławek Gortych','Kryminał','2026-11-17','p/Df2e9Kst_bA','Karkonoska seria kryminalna'],
  ['Schronisko, które przetrwało','Sławek Gortych','Kryminał','2026-11-14','reel/DfurUtUNUiv','Karkonoska seria kryminalna'],
  ['Schronisko, które przestało istnieć','Sławek Gortych','Kryminał','2026-11-10','p/Dfkt26IN4ob','Karkonoska seria kryminalna'],
  ['Turlututu, gdzie jesteś?','Hervé Tullet','Dla dzieci','2026-11-09','reel/DfiBmTFtBLa'],
  ['Turlututu. Abrakadabra!','Hervé Tullet','Dla dzieci','2026-11-09','reel/DfiBmTFtBLa'],
  ['Kapitan na służbie','Richard Phillips, Stephan Talty','Literatura faktu','2026-11-07','p/DfcbR0ntiSv'],
  ['Filozofia dla zabieganych','Jonny Thomson','Popularnonaukowa','2026-11-03','reel/DfSgNA8N1sR'],
  ['Diabelskie zaklęcia','Maxime Chattam','Thriller','2026-10-31','p/DfJ-IprN6ZR','Trylogia zła'],
  ['W ciemnościach strachu','Maxime Chattam','Thriller','2026-10-26','reel/De9t8bPN3C1','Trylogia zła'],
  ['Otchłań zła','Maxime Chattam','Thriller','2026-10-23','p/De1UoQVNpXg','Trylogia zła'],
  ['Światłoczułość','Jakub Jarno','Powieść','2026-10-20','reel/DeuLNc2tU0c'],
  ['Rozejrzyj się! Fascynujący świat polskiej przyrody','Dariusz Dziektarz','Przyroda','2026-10-17','p/DemOUDgtyh8'],
  ['Czarne morze','Michał Śmielak','Kryminał','2026-10-14','reel/Dee8lSKtO0c'],
  ['Ultraprzetworzeni ludzie','Chris van Tulleken','Popularnonaukowa','2026-10-12','p/DeZwuTntMiy'],
  ['Dzień dobry, potworku','Catherine Gildiner','Literatura faktu','2026-10-09','reel/DeRdFe8td8z'],
  ['Obiekty głębokiego nieba','Jakub Małecki','Powieść','2026-10-06','p/DeKS0hNNQ43'],
  ['Gdzie śpiewają raki','Delia Owens','Powieść','2026-10-02','reel/Dd_SKQUN0ig'],
  ['Upiór','Maciej Siembieda','Kryminał','2026-09-29','p/Dd4P4PbNr4L'],
  ['Chłopki. Opowieść o naszych babkach','Joanna Kuciel-Frydryszak','Literatura faktu','2026-09-26','reel/Ddv47Vetx3Y'],
  ['Limes inferior','Janusz A. Zajdel','Fantastyka','2026-09-24','p/Ddq-AtQN-ZH'],
  ['Pszczoły. Zbrodnia, intryga, miód','Natalia Jakubus','Literatura faktu','2026-09-20','reel/DdgSUAJtId1'],
  ['Wielka samotność','Kristin Hannah','Powieść','2026-09-18','p/DdbLxzaNs13'],
  ['Cały ten błękit','Mélissa Da Costa','Powieść','2026-09-15','reel/DdT2_Cst6Lv'],
  ['Projekt Hail Mary','Andy Weir','Fantastyka','2026-09-12','p/DdLuMI9NK2_'],
  ['Rzeźbiarz łez','Erin Doom','Powieść','2026-09-08','reel/DdCH_YqNCe2'],
  ['Już nikt mnie nie skrzywdzi','Marcel Moss','Thriller','2026-09-04','p/Dc31JI2tIZd'],
  ['Rozdroża','Sabina Waszut','Powieść','2026-09-01','reel/Dcv6MZWtCbE'],
  ['Koniec śmierci','Cixin Liu','Fantastyka','2026-08-29','p/Dcnnqkvt2z0','Wspomnienie o przeszłości Ziemi'],
  ['Ciemny las','Cixin Liu','Fantastyka','2026-08-26','reel/Dcf8trvNro-','Wspomnienie o przeszłości Ziemi'],
  ['Problem trzech ciał','Cixin Liu','Fantastyka','2026-08-24','p/DcbcYfYtU9G','Wspomnienie o przeszłości Ziemi'],
  ['Ballada dla Adeli','Anna Stryjewska','Powieść','2026-08-22','reel/DcWkxiYNgkD'],
  ['Twoja wina','Danuta Awolusi','Powieść','2026-08-20','p/DcRO2UoNjf1'],
  ['Ostatnia zapałka','Marie Vareille','Powieść','2026-08-18','p/DcL7PbFNUM1'],
  ['Przesunąć horyzont','Martyna Wojciechowska','Literatura faktu','2026-08-16','p/DcGFcVPN6Qx'],
  ['Akuszerki','Sabina Jakubowska','Powieść','2026-08-14','p/DcA0BSLNJWW'],
  ['Gołoborze','Maciej Siembieda','Kryminał','2026-08-12','p/Db8msNfN-N_'],
  ['Pani Bovary','Gustave Flaubert','Powieść','2026-08-08','p/DbyhVqbtJrY']
].map(([title,author,genre,date,path,series],index)=>({id:path+'-'+index,title,author,genre,date,href:profile+path+'/',series:series||''}));
const colors={
  'Powieść':['#e9d9c6','#334638','#bd8066'],
  'Kryminał':['#274841','#f9f0d9','#d1a878'],
  'Thriller':['#3a3b42','#f2e8de','#c2745d'],
  'Fantastyka':['#294655','#f2e9d5','#98c2b9'],
  'Literatura faktu':['#d4dbca','#274a3b','#af7050'],
  'Popularnonaukowa':['#e5dfc2','#354939','#b6815c'],
  'Dla dzieci':['#e9bb94','#3b5547','#f2ead4'],
  'Przyroda':['#abc1a6','#274a3d','#ded8a3']
};
const $=s=>document.querySelector(s);
const ui={search:$('#search'),genre:$('#genre'),status:$('#status'),sort:$('#sort'),grid:$('#book-grid'),count:$('#result-count'),favorite:$('#favorites-only'),empty:$('#empty-state')};
const persisted=(key)=>{try{return JSON.parse(localStorage.getItem(key)||'{}')}catch{return {}}};
let statuses=persisted('sps-status-v1'),favorites=persisted('sps-favorites-v1');
let favOnly=false;
const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const norm=s=>s.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const dateLabel=d=>new Intl.DateTimeFormat('pl-PL',{day:'numeric',month:'short',year:'numeric'}).format(new Date(d+'T12:00:00'));

for(const genre of [...new Set(posts.map(p=>p.genre))].sort((a,b)=>a.localeCompare(b,'pl'))){const o=document.createElement('option');o.value=genre;o.textContent=genre;ui.genre.append(o)}

function render(){
  const query=norm(ui.search.value.trim());
  const filtered=posts.filter(p=>(!query||norm(p.title+' '+p.author+' '+p.series).includes(query))&&(ui.genre.value==='all'||p.genre===ui.genre.value)&&(ui.status.value==='all'||(statuses[p.id]||'unmarked')===ui.status.value)&&(!favOnly||favorites[p.id]));
  filtered.sort((a,b)=>ui.sort.value==='title'?a.title.localeCompare(b.title,'pl'):ui.sort.value==='author'?a.author.localeCompare(b.author,'pl'):ui.sort.value==='oldest'?a.date.localeCompare(b.date):b.date.localeCompare(a.date));
  ui.grid.replaceChildren(...filtered.map(card));
  ui.count.textContent=`${filtered.length} ${filtered.length===1?'książka':filtered.length<5?'książki':'książek'} z ${posts.length}`;
  ui.empty.hidden=filtered.length>0;
}
function node(tag,className,text){const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el}
function card(p){
  const item=node('article','book-card');
  const [bg,ink,accent]=colors[p.genre];
  const cover=node('div','cover');cover.style.setProperty('--cover',bg);cover.style.setProperty('--ink',ink);cover.style.setProperty('--accent',accent);
  const inside=node('div','cover-inner');inside.append(node('span','cover-author',p.author),node('span','cover-title',p.title),node('span','cover-symbol','✦'));cover.append(inside);
  const fav=node('button','favorite',favorites[p.id]?'♥':'♡');fav.type='button';fav.setAttribute('aria-label',(favorites[p.id]?'Usuń z zapisanych: ':'Zapisz: ')+p.title);fav.setAttribute('aria-pressed',String(!!favorites[p.id]));fav.addEventListener('click',()=>{favorites[p.id]=!favorites[p.id];save('sps-favorites-v1',favorites);render()});cover.append(fav);
  const content=node('div','card-content');const meta=node('div','card-meta');meta.append(node('span','',p.genre),node('span','',dateLabel(p.date)));content.append(meta,node('h3','',p.title),node('p','author',p.author));
  const bottom=node('div','card-bottom');const source=node('a','', 'Zobacz wpis ↗');source.href=p.href;source.target='_blank';source.rel='noopener noreferrer';source.setAttribute('aria-label',`Zobacz wpis o książce ${p.title} na Instagramie`);
  const status=node('select');status.setAttribute('aria-label','Status czytania: '+p.title);[['unmarked','Oznacz status'],['want','Chcę przeczytać'],['reading','Czytam'],['read','Przeczytane']].forEach(([v,t])=>{const o=node('option','',t);o.value=v;status.append(o)});status.value=statuses[p.id]||'unmarked';status.addEventListener('change',()=>{statuses[p.id]=status.value;save('sps-status-v1',statuses);if(ui.status.value!=='all')render()});bottom.append(source,status);content.append(bottom);item.append(cover,content);return item;
}
function exportCsv(){const rows=[['Tytuł','Autor','Gatunek','Data wpisu','Seria','Status','Zapisane','Instagram'],...posts.map(p=>[p.title,p.author,p.genre,p.date,p.series,({'unmarked':'','want':'Chcę przeczytać','reading':'Czytam','read':'Przeczytane'})[statuses[p.id]||'unmarked'],favorites[p.id]?'Tak':'Nie',p.href])];const csv='\ufeff'+rows.map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='strona-po-stronie-ksiazki.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
for(const id of ['search','genre','status','sort']){$('#'+id).addEventListener(id==='search'?'input':'change',render)}
ui.favorite.addEventListener('click',()=>{favOnly=!favOnly;ui.favorite.setAttribute('aria-pressed',String(favOnly));ui.favorite.textContent=favOnly?'♥ Tylko zapisane':'♡ Tylko zapisane';render()});
$('#reset-filters').addEventListener('click',()=>{ui.search.value='';ui.genre.value='all';ui.status.value='all';favOnly=false;ui.favorite.setAttribute('aria-pressed','false');ui.favorite.textContent='♡ Tylko zapisane';render()});
$('#export-csv').addEventListener('click',exportCsv);
render();

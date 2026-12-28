'use strict';
// Plan na 10 tygodni. Jedyne miejsce z planem: korzysta z niego mapa, strona startowa i lekcja „Plan nauki”.
// Zadania zaznaczają się same, na podstawie zapisanego postępu. Minuty są szacunkowe.
const LMIN={'jak-sie-uczyc':15,maszyna:90,angielski:30,'angielski-gramatyka':45,'podstawy-komputera':45,'dalsze-etapy':20,'sprawa-raport':30};
const zrob=(n,h,ik,min,ok)=>({n,h,ik,min,ok});
const zMisje=n=>zrob(`Terminal: ${n} z ${__misje.length} misji`,'terminal','linux-podstawy',n>10?40:30,()=>Object.keys(S.mis).length>=n);
const zPrzyklad=(id,m=35)=>{const p=przyklad(id);return zrob(id==='z0'?'Pierwsze kroki w maszynie':`Przykład krok po kroku: ${p.tytul}`,`praktyka-${id}-0`,'zarowka',m,()=>S.nau[id]>=p.kroki.length)};
const zSprawa=(id,m=40)=>{const z=DANE.praktyka.find(z=>z.id===id);return zrob(`Sprawa ${id.slice(1)}: ${z.tytul}, co najmniej 7 z 10`,`praktyka-${id}-1`,'informatyka-sledcza',m,()=>Object.keys(S.lab[id]?.ok||{}).length>=7)};
const zPodsieci=n=>zrob(`Trener podsieci: ${n} bezbłędnych zadań`,'podsieci','adresacja-ipv4',50,()=>S.pod.ok>=n);
const angZrob=l=>Object.keys(S.ang||{}).filter(k=>k[0]===l).length;
const zZdania=(n,m=20)=>zrob(`Zdania z luką: ${n} z ${DANE.zdania.length}`,'angielski-zdania','angielski-gramatyka',m,()=>DANE.zdania.filter(q=>S.stat[q.id]).length>=n);
const zTeksty=n=>zrob(`Teksty po angielsku: ${n} z ${DANE.teksty.length}`,'angielski-teksty','angielski',30,()=>angZrob('t')>=n);
const zLuki=n=>zrob(`Luki w tekście: ${n} z ${DANE.luki.length}`,'angielski-luki','angielski',20,()=>angZrob('l')>=n);
const zPisanie=n=>zrob(`Wypowiedzi po angielsku: ${n}`,'angielski-pisanie','angielski',20,()=>angZrob('p')>=n);
const zFiszki=n=>zrob(`Fiszki: ${n} opanowanych`,'angielski-fiszki','angielski',0,()=>Object.values(S.fis).filter(x=>x>=2).length>=n);
const wynikow=(t,wer)=>S.wyn.filter(w=>w.typ===t&&(!wer||w.wer===wer)).length;
const zSprawdzian=n=>zrob(`Teoria na czas: sprawdzian ${n} z ukończonych lekcji`,'egzamin','egzamin',50,()=>wynikow('spr')>=n);
const zPrak=(w,m=150)=>zrob(`Egzamin praktyczny ${w} na czas, potem poprawa błędów`,'egzamin','egzamin',m,()=>wynikow('prak',w)>=1);
// [nazwa tygodnia, lekcje w kolejności mapy, ćwiczenia]
const PLAN=[
 ['Linux od pierwszego dnia',['jak-sie-uczyc','podstawy-komputera','maszyna','linux-podstawy','angielski'],()=>[zMisje(6),zPrzyklad('z0',30),zZdania(10,10)]],
 ['Pliki, które coś ukrywają',['linux-uprawnienia','metadane','szyfrowanie','angielski-gramatyka'],()=>[zMisje(17),zPrzyklad('z1'),zSprawa('z1'),zFiszki(25)]],
 ['Sieci od zera',['tcp-ip','adresacja-ipv4','ipv6-routing','telekomunikacja'],()=>[zPodsieci(10),zZdania(40,30),zTeksty(2),zFiszki(50)]],
 ['Domeny, sieć firmowa i dyski',['domeny-whois','zarzadzanie-siecia','informatyka-sledcza'],()=>[zPrzyklad('z2'),zSprawa('z2'),zTeksty(4),zSprawdzian(1)]],
 ['Bazy danych i kod',['bazy-danych','programowanie','czytanie-kodu'],()=>[zPrzyklad('z3',40),zSprawa('z3',45),zLuki(2),zPisanie(1),zFiszki(100)]],
 ['Oszustwa i włamania',['oszustwa','ataki-obrona','prawo','anonimizacja'],()=>[zPrzyklad('z4'),zPrzyklad('z5'),zPrzyklad('z6'),zZdania(70,20)]],
 ['Pierwszy egzamin praktyczny',['windows','osint'],()=>[zPrak('B'),zSprawdzian(2),zTeksty(6),zFiszki(150)]],
 ['Windows, telefon i pamięć',['slady-windows','telefony','malware-ram','kryptowaluty'],()=>[zPrzyklad('z7'),zPrzyklad('z8'),zPrzyklad('z9'),zLuki(4),zPisanie(2)]],
 ['Drugi egzamin praktyczny',['wirtualizacja','architektura'],()=>[zPrak('C'),zZdania(100,20),zrob('Egzamin z angielskiego na czas','egzamin','egzamin',60,()=>wynikow('ang')>=1),zFiszki(200)]],
 ['Próba generalna',['ai-chmura-iot','sprawa-raport','dalsze-etapy'],()=>[zrob('Teoria na czas ze wszystkich lekcji','egzamin','egzamin',50,()=>wynikow('teoria')>=1),zPrak('A',120),zrob('Drugi egzamin z angielskiego','egzamin','egzamin',60,()=>wynikow('ang')>=2)]]
];
const tydzienLekcji=id=>PLAN.findIndex(t=>t[1].includes(id));
const nrTyg=id=>PLAN.some(t=>t[1][0]===id)?`Tydzień ${tydzienLekcji(id)+1}`:'';
const wTygodniu=i=>[...PLAN[i][1].map(id=>zrob('Lekcja: '+NAZWA[id],'lekcja-'+id,id,LMIN[id]||40,()=>!!S.done[id])),...PLAN[i][2]()];
const pierwszyTydz=()=>{const i=PLAN.findIndex((_,i)=>wTygodniu(i).some(z=>!z.ok()));return i<0?PLAN.length-1:i};
const godz=m=>{const g=Math.round(m/30)/2;return m&&g<.5?'pół godz.':String(g).replace('.',',')+' godz.'};
const listaTyg=i=>`<ul class="zadt">${wTygodniu(i).map(z=>{const ok=z.ok();return `<li><a href="#${z.h}"${ok?' class="ok"':''}><i>${ik(ok?'ok':z.ik,20)}</i><span>${esc(z.n)}${ok?'<span class="vh">, zrobione</span>':''}</span>${z.min&&!ok?`<small>${z.min} min</small>`:''}</a></li>`}).join('')}</ul>`;
const stanTyg=i=>{const l=wTygodniu(i),n=l.filter(z=>z.ok()).length,m=l.filter(z=>!z.ok()).reduce((a,z)=>a+z.min,0);return n===l.length?'Wszystko zrobione.':`Zrobione: ${n} z ${l.length}. Zostało około ${godz(m)}`};
// Karta na stronie startowej: najwcześniejszy niedokończony tydzień albo późniejszy, jeśli ktoś sam przeszedł dalej.
function planPokaz(el){
  const p=pierwszyTydz();let k=Math.max(p,Math.min(S.tyd||0,PLAN.length-1));
  const rys=()=>{const zal=k>p?[...Array(k).keys()].reduce((a,i)=>a+wTygodniu(i).filter(z=>!z.ok()).length,0):0;
    el.innerHTML=`<div class="plang"><h2>Tydzień ${k+1} z ${PLAN.length}: ${PLAN[k][0]}</h2><div class="rzad"><button data-t="-1"${k?'':' disabled'}>Poprzedni</button><button data-t="1"${k<PLAN.length-1?'':' disabled'}>Następny</button></div></div>
    <p>${stanTyg(k)}${zal?` Z wcześniejszych tygodni: ${zal} ${odm(zal,'zaległość','zaległości','zaległości')}.`:''} Do tego codziennie 10 minut <a href="#powtorka">powtórki</a> i 5 minut <a href="#angielski-fiszki">fiszek</a>.</p>${listaTyg(k)}`};
  el.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const w=+b.dataset.t;k+=w;const t=k>p?k:0;if(t!==(S.tyd||0)){S.tyd=t;zapisz()}rys();($(`[data-t="${w}"]:enabled`,el)||$('[data-t]:enabled',el)).focus()};
  rys();
}
w('jak-sie-uczyc','Plan na 10 tygodni','Cały plan',el=>{const p=pierwszyTydz();
  el.innerHTML=`<p>Rzeczy zaznaczają się same, gdy je zrobisz.</p>${PLAN.map((t,i)=>`<details class="tygd"${i===p?' open':''}><summary><b>Tydzień ${i+1}. ${t[0]}</b> <span class="dim">${stanTyg(i)}</span></summary>${listaTyg(i)}</details>`).join('')}`});

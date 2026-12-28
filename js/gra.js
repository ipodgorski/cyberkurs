'use strict';
// Punkty, poziomy, seria dni i odznaki.
const POZIOMY=[[0,'Nowicjusz'],[200,'Obserwator'],[600,'Tropiciel'],[1200,'Analityk'],[2200,'Detektyw sieci'],[3600,'Ekspert'],[5500,'Mistrz tropu']];
const CEL=100;
const dzien=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const poziom=()=>{let i=0;while(POZIOMY[i+1]&&S.xp>=POZIOMY[i+1][0])i++;return i};
function seria(){const d=new Date();let n=0;if(!S.dni[dzien(d)])d.setDate(d.getDate()-1);while(S.dni[dzien(d)]){n++;d.setDate(d.getDate()-1)}return n}
function licznik(){$('#licz').innerHTML=`<span title="Seria dni nauki">${ik('ogien',19)}${seria()}</span><span title="Punkty">${ik('gwiazda',19)}${S.xp}</span>`}
const dymki=[];let dymT=0;
// Komunikaty sowy ustawiają się w kolejce, żeby nowy poziom nie zasłonił odznaki.
function dymek(...a){if(dymki.length<4)dymki.push(a);if(!dymT)nastDymek()}
function nastDymek(){
  const x=dymki.shift(),d=$('#dymek');if(!x){dymT=0;return}
  const [html,nastroj='radosc',ms=2600]=x;d.innerHTML=sowa(nastroj)+`<div>${html}</div>`;d.classList.add('jest');
  dymT=setTimeout(()=>{d.classList.remove('jest');dymT=setTimeout(nastDymek,380)},ms);
}
function punkty(n){
  if(!n)return;const p=poziom();S.xp+=n;const k=dzien(),b=S.dni[k]||0;S.dni[k]=b+n;zapisz();licznik();
  if(poziom()>p)dymek(`<b>Nowy poziom: ${POZIOMY[poziom()][1]}</b><br>Masz już ${S.xp} punktów.`,'radosc',4200),konfetti();
  else if(b<CEL&&b+n>=CEL)dymek('<b>Cel na dziś zrobiony</b><br>Seria trwa. Do jutra!','radosc',3600);
}
function nagroda(id,n){if(S.nagr[id])return false;S.nagr[id]=1;punkty(n);return true}
const dobrych=()=>Object.values(S.stat).reduce((a,x)=>a+x[0],0);
const ODZNAKI=[
 ['start','mapa','Pierwsza stacja','Ukończ jedną lekcję',()=>Object.keys(S.done).length>=1],
 ['linia','siec','Cała linia','Ukończ wszystkie lekcje jednej linii',()=>GRUPY.some(g=>g[2].every(l=>S.done[l[0]]))],
 ['siec','dyplom','Koniec trasy','Ukończ wszystkie lekcje',()=>LEKCJE.every(l=>S.done[l[0]])],
 ['sto','cel','Setka','100 dobrych odpowiedzi',()=>dobrych()>=100],
 ['term','linux-podstawy','Władca terminala','Wszystkie misje w terminalu',()=>Object.keys(S.mis).length>=__misje.length],
 ['pods','adresacja-ipv4','Liczydło','10 bezbłędnych zadań z podsieci',()=>S.pod.ok>=10],
 ['fis','angielski','Poliglota','50 opanowanych fiszek',()=>Object.values(S.fis).filter(x=>x>=2).length>=50],
 ['seria','ogien','Tydzień w trasie','Seria 7 dni nauki',()=>seria()>=7],
 ['gry','zarowka','Ręka na pulsie','Ukończ 8 mini-gier w lekcjach',()=>Object.keys(S.nagr).filter(k=>k.startsWith('g-')).length>=8],
 ['lab','informatyka-sledcza','Pierwsza sprawa','Rozwiąż całe jedno zadanie praktyczne',()=>Object.values(S.lab).some(l=>Object.keys(l.ok||{}).length>=10)],
 ['prog','egzamin','Trzy progi','Zalicz próg w każdej części egzaminu próbnego',()=>CZESCI.every(c=>S.wyn.some(w=>w.typ===c[0]&&w.pkt>=c[3]))]];
function odznaki(){for(const [id,,n,,f] of ODZNAKI)if(!S.odz[id]&&f()){S.odz[id]=Date.now();zapisz();dymek(`<b>Odznaka: ${n}</b><br>Znajdziesz ją pod mapą.`,'radosc',4200)}}

function konfetti(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const d=document.createElement('div');d.className='konf';d.setAttribute('aria-hidden','true');
  d.innerHTML=[...Array(46)].map((_,i)=>`<i style="left:${Math.random()*100}%;background:${GRUPY[i%GRUPY.length][1]};animation-delay:${Math.random()*.5}s;--x:${Math.random()*160-80|0}px;--r:${Math.random()*900|0}deg"></i>`).join('');
  document.body.append(d);setTimeout(()=>d.remove(),3400);
}

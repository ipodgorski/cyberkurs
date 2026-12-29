'use strict';
const CZESCI=[['teoria','Teoria',40,25],['ang','Angielski IT',40,21],['prak','Praktyka',30,20]];
const ostatni=t=>S.wyn.filter(w=>w.typ===t).at(-1);
function plansza(){
  const w=CZESCI.map(c=>ostatni(c[0])),suma=w.reduce((a,x)=>a+(x?.pkt||0),0),kom=w.every(Boolean),zdane=kom&&w.every((x,i)=>x.pkt>=CZESCI[i][3]);
  return `<div class="plansza">${CZESCI.map(([,n,max,prog],i)=>{const p=w[i]?.pkt,sz=max/40*86;return `<div class="czesc"><strong>${n}</strong><div class="tor"><div class="max" style="width:${sz}%"></div>${p?`<div class="mam" style="width:${sz*p/max}%"></div>`:''}<div class="prog" style="left:${sz*prog/max}%"><span>próg ${prog}</span></div><div class="kon" style="left:${sz}%">${p==null?'max ':p+' / '}${max}</div></div></div>`}).join('')}
  <div class="suma">${kom?`<b>${suma} / 110</b><span>${zdane?'Ostatnie próby dają wynik pozytywny. Próg to 66.':'Za mało: potrzeba 66 punktów i każdego z trzech progów.'}</span>`:'<b>66 ze 110</b><span>tyle trzeba mieć razem, przy zaliczonym każdym z trzech progów. Paski wypełnią się po egzaminach próbnych.</span>'}</div></div>`;
}
// Mapa: stacje ułożone wężem, co drugi rząd jedzie w lewo. Liczba kolumn zależy od szerokości.
function mapa(el){
  const st=[...GRUPY.flatMap(([,k,l])=>l.map(([id,,n])=>({id,n,k,h:'#lekcja-'+id,g:nrTyg(id)}))),{id:'egzamin',n:'Egzamin próbny',k:'#ffffff',h:'#egzamin',g:'Cel'}];
  const tu=(LEKCJE.find(l=>!S.done[l[0]])||['egzamin'])[0];let stare=0;
  const rys=()=>{
    const W=el.clientWidth;if(!W||W===stare)return;stare=W;
    const c=Math.max(3,Math.min(7,W/158|0)),kw=W/c,R=W<560?166:184,gora=74,xy=i=>{const r=i/c|0,k=i%c;return[(r%2?c-1-k:k)*kw+kw/2,r*R+gora,r]};
    let t='';
    for(let i=1;i<st.length;i++){const[x1,y1,r1]=xy(i-1),[x2,y2,r2]=xy(i),w=(r1%2?-1:1)*kw*(W<560?.66:.6);t+=`<path d="M${x1} ${y1}${r1===r2?`H${x2}`:`C${x1+w} ${y1} ${x2+w} ${y2} ${x2} ${y2}`}" stroke="${st[i].k}"${st[i].id==='egzamin'?' stroke-dasharray="2 20"':''}/>`}
    const H=xy(st.length-1)[1]+110;
    el.style.height=H+'px';
    el.innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true"><g fill="none" stroke-width="13" stroke-linecap="round">${t}</g></svg><ol>${st.map((s,i)=>{const[x,y,r]=xy(i),kon=i%c===c-1&&i<st.length-1,pocz=i&&i%c===0,dx=W<560&&(kon||pocz)?(kon===(r%2===0)?-12:12):0,ok=S.done[s.id],t2=s.id===tu;return `<li style="left:${x}px;top:${y}px;--k:${s.k};--dx:${dx}px">${s.g?`<span class="ltag">${s.g}</span>`:''}<a class="st${ok?' ok':''}${t2?' tu':''}${s.id==='egzamin'?' meta':''}" href="${s.h}"${t2?' aria-current="step"':''}><i>${t2&&s.id!=='egzamin'?sowa('radosc'):ik(s.id,30)}${ok?`<u>${ik('ok',18)}</u>`:''}</i><span>${s.n}</span>${ok?'<span class="vh">, ukończona</span>':''}</a></li>`}).join('')}</ol>`;
  };
  rys();const o=new ResizeObserver(rys);o.observe(el);sprzataj=()=>o.disconnect();
}
function gadka(zr,bl){
  const s=seria(),dz=S.dni[dzien()]||0;
  if(!zr&&!S.xp)return'Cześć, jestem Tropka. Poprowadzę cię od pierwszej stacji aż do egzaminu.';
  if(dz>=CEL)return`Cel na dziś zrobiony: ${dz} punktów. Reszta to już premia.`;
  if(bl>=5)return`${bl} ${odm(bl,'pytanie czeka','pytania czekają','pytań czeka')} na poprawkę. Szybka powtórka?`;
  if(s>1)return`${s} ${odm(s,'dzień','dni','dni')} z rzędu! Brakuje ${CEL-dz} punktów do dzisiejszego celu.`;
  return`Do dzisiejszego celu brakuje ${CEL-dz} punktów. To mniej więcej jedna lekcja.`;
}
const odm=(n,a,b,c)=>n===1?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
WIDOKI.start=()=>{
  const nast=LEKCJE.find(l=>!S.done[l[0]]),zr=LEKCJE.filter(l=>S.done[l[0]]).length,bl=doPowtorki().filter(q=>waga(q)===3).length;
  const mod={};for(const q of DANE.teoria){const s=S.stat[q.id];if(s){const m=mod[q.m]||(mod[q.m]=[0,0]);m[0]+=s[0];m[1]+=s[0]+s[1]}}
  const sl=Object.entries(mod).map(([m,[a,b]])=>[m,a/b]).filter(x=>x[1]<1).sort((a,b)=>a[1]-b[1]).slice(0,5);
  const p=poziom(),od=POZIOMY[p][0],dop=POZIOMY[p+1]?.[0],dz=S.dni[dzien()]||0;
  const tyd=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const pk=S.dni[dzien(d)]||0;return `<li class="${pk>=CEL?'pelny':pk?'byl':''}${i===6?' dzis':''}"><i>${pk?ik('ogien',18):''}</i>${['nd','pn','wt','śr','cz','pt','so'][d.getDay()]}<span class="vh">: ${pk} punktów</span></li>`}).join('');
  const lab=Object.values(S.lab).reduce((a,l)=>a+Object.keys(l.ok||{}).length,0),fis=umiane();
  const cw=[['terminal','linux-podstawy','#5fd9a9','Terminal','Komendy Linuksa bez instalowania czegokolwiek.',`${Object.keys(S.mis).length} z ${__misje.length} misji`],['podsieci','adresacja-ipv4','#62c8ff','Podsieci','Zadania z maski, za każdym razem inne.',`${S.pod.ok} bezbłędnie`],['angielski','angielski','#c6ceff','Angielski','Fiszki, zdania, teksty, luki i pisanie.',`${fis} z ${DANE.slowka.length} fiszek`],['praktyka','informatyka-sledcza','#ff8a6b','Praktyka','Najpierw przykład krok po kroku, potem sprawa do rozwiązania.',`${lab} z ${DANE.praktyka.length*10} pytań`],['slownik','ksiazka','#ff9fd2','Słowniczek','Trudne słowa z całego kursu, wyjaśnione po ludzku.',`${DANE.pojecia.poj.length} ${odm(DANE.pojecia.poj.length,'pojęcie','pojęcia','pojęć')}`]];
  main.innerHTML=`<section class="trasa"><div class="srodek">
  <div class="hero"><div><h1>${nast?`Następna stacja: ${nast[2]}`:'Koniec trasy. Czas na egzamin'}</h1>
  <p>${zr?`Za tobą ${zr} z ${LEKCJE.length} stacji.`:`${LEKCJE.length} ${odm(LEKCJE.length,"stacja prowadzi","stacje prowadzą","stacji prowadzi")} do trzech części testu: teorii, angielskiego i praktyki.`}</p>
  <div class="rzad">${S.egz?'<a class="btn gl" href="#egzamin">Wróć do trwającego egzaminu</a>':nast?`<a class="btn gl" href="#lekcja-${nast[0]}">${zr?'Jedź dalej':'Ruszamy'}</a>`:'<a class="btn gl" href="#egzamin">Zrób egzamin próbny</a>'}<a class="btn" href="#powtorka">${ik('blyskawica',20)} Szybka powtórka</a></div></div>
  <div class="gosp"><p>${gadka(zr,bl)}</p>${sowa('',true)}</div></div>
  <div class="stanik"><div><b>${POZIOMY[p][1]}</b><div class="pas" role="img" aria-label="Postęp do następnego poziomu"><i style="width:${dop?(S.xp-od)/(dop-od)*100:100}%"></i></div><small>${dop?`${S.xp} punktów, ${POZIOMY[p+1][1]} od ${dop}`:`${S.xp} punktów, najwyższy poziom`}</small></div>
  <div><b>Cel na dziś: ${Math.min(dz,CEL)} z ${CEL}</b><div class="pas" role="img" aria-label="Postęp dzisiejszego celu"><i style="width:${Math.min(100,dz/CEL*100)}%"></i></div><small>${dz>=CEL?'Zrobione':'Dobra odpowiedź to 10 punktów, lekcja 50'}</small></div>
  <ol class="tydz" aria-label="Ostatnie siedem dni">${tyd}</ol></div>
  <div class="plant" id="plan"></div>
  <div class="mapa" id="mapa"></div></div></section>
  <div class="srodek">
  <section><h2>Ćwiczenia poza trasą</h2><div class="cwicz">${cw.map(([h,i,k,n,o,s])=>`<a href="#${h}" style="--k:${k}"><i>${ik(i,28)}</i><span><b>${n}</b>${o}<small>${s}</small></span></a>`).join('')}</div></section>
  <section><h2>Trzy części testu, trzy progi</h2>${plansza()}</section>
  <section><h2>Odznaki: ${ODZNAKI.filter(o=>S.odz[o[0]]).length} z ${ODZNAKI.length}</h2><ul class="odzn">${ODZNAKI.map(([id,i,n,o])=>`<li class="${S.odz[id]?'ma':''}"><i>${ik(i,30)}</i><b>${n}</b><span>${o}</span></li>`).join('')}</ul></section>
  ${sl.length?`<section><h2>Tu tracisz najwięcej punktów</h2>${sl.map(([m,v])=>`<a class="slabe" href="#lekcja-${m}">${NAZWA[m]}<span><i style="width:${v*100}%"></i></span><em>${Math.round(v*100)}%</em></a>`).join('')}</section>`:''}
  ${przenosHtml()}
  <p class="dim stopka"><small>Pytania i zadania napisano na potrzeby nauki. Osoby, domeny i adresy w ćwiczeniach są zmyślone. Stan wiedzy: grudzień 2026.</small></p></div>`;
  planPokaz($('#plan'));mapa($('#mapa'));przenosPodlacz();
};
(async()=>{
  try{
    const j=async n=>DANE[n]=await (await fetch(`dane/${n}.json`)).json();
    await Promise.all([...['teoria','zdania','slowka','teksty','pisanie','luki','praktyka','nauka','pojecia'].map(j),...LEKCJE.map(async([id])=>{const r=await fetch(`lekcje/${id}.md`);if(!r.ok)throw Error(id);LEK[id]=(await r.text()).replaceAll('{ADRES}',BAZA.slice(0,-1))})]);
    pojeciaWczytaj();licznik();pokaz();polacz();
  }catch(e){console.error(e);main.innerHTML='<div class="srodek"><h1>Nie udało się wczytać kursu</h1><p>Sprawdź internet i odśwież stronę.</p></div>'}
})();

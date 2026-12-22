'use strict';
const ZESTAWY={A:['z1','z2','z3'],B:['z4','z5','z6'],C:['z7','z8','z9']};
const BAZA=new URL('.',location.href.split('#')[0]).href;
const trafne=(p,v)=>{const n=norm(v||'');return n!==''&&p.o.some(o=>norm(o)===n)};
const zadaniePole=(z,odp={},rozw=true)=>`<section class="zad" data-z="${z.id}"><h2>${z.tytul}</h2><p>${z.opis}</p><div class="kod"><pre>${esc(z.start)}</pre></div>${z.pytania.map((p,i)=>`<div class="pyt"><label for="${z.id}-${i}">${i+1}. ${linia(p.q)}</label><input class="mono" id="${z.id}-${i}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(odp[i]||'')}"><div class="r"></div>${rozw?`<div class="rzad"><button data-s="${i}">Sprawdź</button>${krokDo(z.id,i)?`<button data-j="${i}">Jak to zrobić?</button>`:''}<button data-r="${i}">Pokaż rozwiązanie</button></div>`:''}</div>`).join('')}</section>`;
// ---- nauka: przykład przerabiany krok po kroku, zanim zacznie się sprawa ----
const tek=s=>linia(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
const przyklad=id=>DANE.nauka.find(p=>p.id===id);
const krokDo=(id,i)=>przyklad(id)?.kroki.find(k=>k.q.includes(i+1));
const komendy=k=>k.k?`<div class="kod kop"><pre>${esc(k.k.join('\n'))}</pre></div>`:'';
const krokHtml=(k,skrot)=>`${skrot?'':(k.co||[]).map(x=>`<p>${tek(x)}</p>`).join('')}${k.po&&!skrot?`<p class="poco"><b>Po co?</b> ${tek(k.po)}</p>`:''}${komendy(k)}${k.w&&!skrot?`<p class="etyk">Na ekranie zobaczysz</p><div class="wynikk"><pre>${esc(k.w)}</pre></div>`:''}${k.img&&!skrot?`<div class="ekran"><img src="obrazy/${k.img}" alt="${esc(k.alt)}" loading="lazy"></div>`:''}${(k.v||[]).map(x=>`<p>${tek(x)}</p>`).join('')}${k.tk&&!skrot?`<details class="kolej2"><summary><b>Twoja kolej.</b> ${tek(k.tk)}</summary><p>${tek(k.to)}</p></details>`:''}`;
const podpowiedz=k=>`<div class="wyj podp"><p><b>W przykładzie: ${tek(k.t)}</b></p>${krokHtml(k,true)}<p>U ciebie nazwy plików i numery są inne. Podstaw swoje.</p></div>`;
function kopiowanie(el){$$('.kop:not(.maszk)',el).forEach(d=>{d.classList.add('maszk');const b=document.createElement('button');b.textContent='Kopiuj';b.onclick=async e=>{e.stopPropagation();try{await navigator.clipboard.writeText($('pre',d).textContent);b.textContent='Skopiowano'}catch{b.textContent='Zaznacz ręcznie'}setTimeout(()=>b.textContent='Kopiuj',1500)};d.append(b)})}
function naukaPokaz(el,p,dalej){
  const il=p.kroki.length;let i=Math.min(S.nau[p.id]>=il?0:S.nau[p.id]||0,il-1),naraz=false;
  const kr=(k,n)=>`<h3>${n+1}. ${tek(k.t)}</h3>${krokHtml(k)}`;
  const schemat=()=>`<div class="wyj"><p><b>Zapamiętaj z tego przykładu</b></p><ul>${p.schemat.map(x=>`<li>${tek(x)}</li>`).join('')}</ul></div>`;
  const zal=()=>{const n=!(S.nau[p.id]>=il);S.nau[p.id]=il;if(n&&nagroda('n-'+p.id,40))konfetti();zapisz()};
  const rys=()=>{const kon=i===il-1;
    el.innerHTML=`<h2>${p.id==='z0'?'':'Przykład: '}${tek(p.tytul)}</h2><p>${tek(p.wstep)}</p>
    <p class="najp">${p.lekcje.length>1?'Lekcje, z których korzysta ten przykład':'Lekcja, z której korzysta ten przykład'}: ${p.lekcje.map(l=>`<a href="#lekcja-${l}">${esc(NAZWA[l])}</a>${S.done[l]?' (zrobiona)':''}`).join(', ')}.</p>
    ${p.start==='~'?'':`<p>W maszynie otwórz terminal i przejdź do plików przykładu:</p><div class="kod kop"><pre>cd ${esc(p.start)}</pre></div>`}
    ${naraz?`<div class="krokk">${p.kroki.map(kr).join('')}</div>${schemat()}`:`<div class="gpasek" aria-hidden="true">${p.kroki.map((_,n)=>`<i class="${n<i?'tak':n===i?'teraz':''}"></i>`).join('')}</div><div class="krokk" id="krokk" tabindex="-1">${kr(p.kroki[i],i)}</div>${kon?schemat():''}`}
    <div class="rzad">${naraz?'':`<button data-kr="-1"${i?'':' disabled'}>Wstecz</button>${kon?'':`<button class="gl" data-kr="1">Dalej</button>`}`}${naraz||kon?`<button class="gl" data-kon="1">${p.id==='z0'?'Przejdź do pierwszej sprawy':'Umiem to. Teraz sprawa'}</button>`:''}<button data-naraz="1">${naraz?'Po jednym kroku':'Wszystkie kroki naraz'}</button>${naraz?'':`<span class="dim">Krok ${i+1} z ${il}</span>`}</div>`;
    kopiowanie(el)};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.kr){i+=+b.dataset.kr;if(!(S.nau[p.id]>=il)){S.nau[p.id]=Math.max(S.nau[p.id]||0,i);zapisz()}rys();const k=$('#krokk');k.focus({preventScroll:true});k.scrollIntoView({block:'start'})}
    else if(b.dataset.naraz){naraz=!naraz;rys()}
    else if(b.dataset.kon){zal();dalej()}};
  rys();
}
const rozwHtml=p=>`<div class="wyj"><b>Odpowiedź: <span class="mono">${esc(p.o[0])}</span></b><br>${linia(p.r)}</div>`;
WIDOKI.praktyka=()=>{
  const nowy=!Object.keys(S.nau).length&&!Object.keys(S.lab).length;
  main.innerHTML=`<h1>Praktyka: najpierw przykład, potem dziewięć spraw</h1>
  <p>Dostajesz pliki i odpowiadasz na pytania o to, co w nich znajdziesz. Pracujesz na własnej maszynie wirtualnej, a na egzaminie próbnym bez internetu.</p>
  <ol class="kroki"><li><div><b>Najpierw nauka.</b> Przerabiasz podobną sprawę krok po kroku. Przy każdym kroku widzisz, co robisz, po co, jaką komendą i co pojawi się na ekranie.</div></li>
  <li><div><b>Potem samodzielnie.</b> Dostajesz nowe pliki i 10 pytań. Gdy utkniesz, przycisk „Jak to zrobić?” przypomni właściwy krok z przykładu.</div></li>
  <li><div><b>Na końcu na czas.</b> Egzamin A to sprawy 1–3, egzamin B to sprawy 4–6, a egzamin C to sprawy 7–9, każdy po 120 minut w zakładce <a href="#egzamin">Egzamin</a>.</div></li></ol>
  <details class="przyg"${nowy?' open':''}><summary><b>Przygotuj maszynę</b> (raz, około godziny)</summary><ol class="kroki">
  <li><div>Zainstaluj maszynę wirtualną z Ubuntu 24.04 według lekcji <a href="#lekcja-wirtualizacja">Wirtualizacja i kontenery</a>.</div></li>
  <li><div>W maszynie otwórz terminal i wpisz po kolei:<div class="kod kop"><pre>sudo apt update && sudo apt install -y unzip wget
cd ~
wget ${new URL('lab.zip',location.href.split('#')[0])}
unzip lab.zip
cd lab
bash setup.sh</pre></div>Pakiet możesz też <a href="lab.zip" download>pobrać tutaj</a>. Skrypt zainstaluje Autopsy, Wireshark, ExifTool, bazę danych i phpMyAdmin, a potem ustawi uprawnienia plików.</div></li>
  <li><div>Pobierz pliki do nauki i drugi pakiet, do spraw 7–9. Tu nie ma skryptu, wystarczy rozpakować:<div class="kod kop"><pre>sudo apt install -y unzip wget sqlite3 sqlitebrowser xxd binutils
cd ~
wget ${BAZA}nauka.zip
wget ${BAZA}lab2.zip
unzip nauka.zip
unzip lab2.zip</pre></div></div></li>
  <li><div>Zrób migawkę maszyny. Do egzaminu na czas odłącz jej sieć w ustawieniach VirtualBoxa.</div></li></ol></details>
  <p>Nie masz jeszcze maszyny? Przykłady możesz czytać już teraz, bo przy każdej komendzie jest jej wynik. Same komendy poćwiczysz w <a href="#terminal">terminalu w przeglądarce</a>.</p>
  <h2>Sprawy</h2><p>Idź po kolei. Haczyk oznacza przerobiony przykład, a liczba to dobre odpowiedzi w sprawie.</p>
  <div class="rzad sprawy" id="zz"></div><div id="zp"></div>`;
  kopiowanie(main);
  const zp=$('#zp'),P=DANE.nauka,gotowy=id=>S.nau[id]>=przyklad(id).kroki.length;let n=0;
  const lista=()=>$('#zz').innerHTML=P.map((p,i)=>{const z=DANE.praktyka.find(z=>z.id===p.id),ile=z?Object.keys(S.lab[z.id]?.ok||{}).length:0;return `<button data-n="${i}" aria-pressed="${i===n}">${gotowy(p.id)?ik('ok',18):''}${z?`${i}. ${z.tytul}`:'Zacznij tutaj: pierwsze kroki'}${ile?` <small>${ile}/10</small>`:''}</button>`}).join('');
  const sprawa=z=>{const s=S.lab[z.id]||(S.lab[z.id]={odp:{},ok:{}}),el=$('#czc');el.innerHTML=(gotowy(z.id)?'':'<p class="wyj">Nie masz jeszcze skończonego przykładu. Zacznij od zakładki „Najpierw nauka”, wtedy te pytania będą dużo łatwiejsze.</p>')+zadaniePole(z,s.odp)+`<p id="zw"></p>`;$$('.zad>.kod',el).forEach(k=>k.classList.add('kop'));kopiowanie(el);
    const pod=()=>{$('#zw').innerHTML=`<b>Zaliczone: ${Object.keys(s.ok).length} z 10.</b> Próg na teście to 20 punktów z trzech zadań.`;lista()};pod();
    el.oninput=e=>{if(e.target.dataset.i){s.odp[e.target.dataset.i]=e.target.value;zapisz()}};
    el.onclick=e=>{const b=e.target,i=b.dataset.s??b.dataset.r??b.dataset.j;if(i==null)return;const d=b.closest('.pyt'),p=z.pytania[i],r=$('.r',d);
      if(b.dataset.j!=null){r.innerHTML=podpowiedz(krokDo(z.id,+i));kopiowanie(r);return}
      if(b.dataset.r!=null){r.innerHTML=rozwHtml(p);return}
      const ok=trafne(p,$('input',d).value);if(ok){const n=!s.ok[i];s.ok[i]=1;if(n)punkty(30);zapisz();pod();odznaki()}
      r.innerHTML=ok?`<div class="wyj"><b>Dobrze.</b> ${linia(p.r)}</div>`:'<div class="wyj nie"><b>Jeszcze nie.</b> Sprawdź pisownię albo kliknij „Jak to zrobić?”.</div>'}};
  const rys=(k,cz)=>{n=k;lista();const p=P[n],z=DANE.praktyka.find(z=>z.id===p.id);cz=cz??(z&&gotowy(p.id)?1:0);
    zp.innerHTML=(z?`<div class="dwie" role="group" aria-label="Część sprawy"><button data-cz="0" aria-pressed="${!cz}"><b>1. Najpierw nauka</b><span>przykład krok po kroku</span></button><button data-cz="1" aria-pressed="${!!cz}"><b>2. Teraz samodzielnie</b><span>${esc(z.tytul)}</span></button></div>`:'')+'<div id="czc"></div>';
    if(cz)sprawa(z);else naukaPokaz($('#czc'),p,()=>{z?rys(n,1):rys(1,0);zp.scrollIntoView({block:'start'})})};
  $('#zz').onclick=e=>{const b=e.target.closest('[data-n]');if(b)rys(+b.dataset.n)};
  zp.onclick=e=>{const b=e.target.closest('[data-cz]');if(b)rys(n,+b.dataset.cz)};
  const nast=P.findIndex(p=>!gotowy(p.id)||(p.id!=='z0'&&Object.keys(S.lab[p.id]?.ok||{}).length<10));rys(nast<0?1:nast);
};

'use strict';
// Wspólne: spis lekcji, zapis postępu, router, pomocnicze funkcje.
// [nazwa linii, kolor, [[id, pełna nazwa, nazwa na mapie]]]. Kolejność jest taka sama jak w PLAN (plan.js).
const GRUPY=[
 ['Tygodnie 1–2: Linux i pliki','#ffcf3f',[['jak-sie-uczyc','Jak się uczyć','Plan nauki'],['podstawy-komputera','Podstawy: jak działa komputer','Komputer'],['maszyna','Maszyna do ćwiczeń: VMware i Ubuntu','Maszyna VMware'],['linux-podstawy','Linux: pliki i komendy','Linux: komendy'],['angielski','Angielski: strategia','Angielski'],['linux-uprawnienia','Linux: uprawnienia i analiza','Linux: uprawnienia'],['metadane','Metadane plików','Metadane'],['szyfrowanie','Szyfrowanie i hashe','Szyfry i hashe'],['angielski-gramatyka','Angielski: gramatyka i słówka','Gramatyka']]],
 ['Tygodnie 3–4: sieci i dyski','#62c8ff',[['tcp-ip','TCP/IP, porty, protokoły','TCP/IP i porty'],['adresacja-ipv4','Adres IPv4 i maska podsieci','Maska podsieci'],['ipv6-routing','IPv6, LAN, WAN, routing','IPv6 i routing'],['telekomunikacja','Rodzaje telekomunikacji','Telefonia'],['domeny-whois','ISP, ICP, domeny, WHOIS','Domeny i WHOIS'],['zarzadzanie-siecia','Zarządzanie sieciami','Zarządzanie siecią'],['informatyka-sledcza','Informatyka śledcza','Informatyka śledcza']]],
 ['Tygodnie 5–6: kod i ataki','#ff8a6b',[['bazy-danych','Bazy danych i SQL','Bazy i SQL'],['programowanie','Języki programowania','Python i kod'],['czytanie-kodu','Czytanie kodu','Czytanie kodu'],['oszustwa','Wyłudzenia i malware','Oszustwa i malware'],['ataki-obrona','Ataki i obrona','Ataki i obrona'],['prawo','Prawo w cyberbezpieczeństwie','Prawo'],['anonimizacja','Techniki anonimizacji','Tor i VPN']]],
 ['Tygodnie 7–8: Windows i telefony','#5fd9a9',[['windows','Windows','Windows'],['osint','OSINT','OSINT'],['slady-windows','Windows: ślady i PowerShell','Ślady w Windows'],['telefony','iOS i Android','iOS i Android'],['malware-ram','Podejrzany plik i pamięć RAM','RAM i malware'],['kryptowaluty','Kryptowaluty','Kryptowaluty']]],
 ['Tygodnie 9–10: ostatnia prosta','#ff9fd2',[['wirtualizacja','Wirtualizacja i kontenery','Maszyny wirtualne'],['architektura','Procesor, pamięć, procesy','Procesor i pamięć'],['ai-chmura-iot','AI, chmura, internet rzeczy','AI i chmura'],['sprawa-raport','Od zgłoszenia do raportu','Raport'],['dalsze-etapy','Rozmowa o pracę','Rozmowa o pracę']]]];
const LEKCJE=GRUPY.flatMap(g=>g[2]),NAZWA=Object.fromEntries(LEKCJE),KOLOR=Object.fromEntries(GRUPY.flatMap(g=>g[2].map(l=>[l[0],g[1]])));
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const linia=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const tasuj=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/["„”'`]/g,'').replace(/\s+/g,' ').replace(/\s*,\s*/g,', ').replace(/\.$/,'');
const main=$('#tresc');
const DANE={},LEK={};

// ---- postęp: w przeglądarce od razu, w bazie strony z opóźnieniem ----
const pusty=()=>({v:2,czas:0,done:{},stat:{},wyn:[],lab:{},nau:{},fis:{},mis:{},pod:{ok:0,ile:0},ang:{},tyd:0,egz:null,xp:null,dni:{},odz:{},nagr:{}});
const KL='cyberkurs';
// Postęp sprzed punktów zamieniamy na punkty, żeby nic nie przepadło.
function wczytany(z){const s={...pusty(),...z};if(s.xp==null){const d=Object.values(s.stat).reduce((a,x)=>a+x[0],0);s.xp=d*10+Object.keys(s.done).length*50+Object.keys(s.mis).length*25;for(const k in s.done)s.nagr['l-'+k]=1}return s}
let S=wczytany({});
try{S=wczytany(JSON.parse(localStorage.getItem(KL)||'{}'))}catch{}
const umiane=()=>Object.values(S.fis).filter(Boolean).length; // fiszki na stosie „Umiem”
const startCzas=S.czas;let doc=null,moznaPisac=false,tim=0,zajete=false,brudne=false;
function zapisz(){
  S.czas=Date.now();
  try{localStorage.setItem(KL,JSON.stringify(S))}catch{}
  brudne=true;clearTimeout(tim);tim=setTimeout(wyslij,2500);
}
async function wyslij(){
  if(!doc||!moznaPisac||zajete||!brudne)return;
  zajete=true;brudne=false;
  try{await doc.set(JSON.parse(JSON.stringify(S)))}catch(e){console.warn('zapis',e)}
  zajete=false;if(brudne)tim=setTimeout(wyslij,2500);
}
async function polacz(){
  try{
    const [db,user]=await Promise.all([window.claude?.use('db'),window.claude?.use('user')]);
    const id=await user?.id();if(!db||!id)return;
    const d=db.doc('data/users/'+id+'/postep'),snap=await d.get();
    if(snap.metadata?.fromCache)return;
    doc=d;moznaPisac=true;
    const z=snap.exists?snap.data():null;
    // Ktoś zaczął klikać, zanim przyszły dane z konta: łączymy oba postępy zamiast nadpisać ten z konta.
    if(z&&S.czas!==startCzas&&(z.czas||0)>startCzas){S=scal(S,wczytany(JSON.parse(JSON.stringify(z))));zapisz();licznik()}
    else if(z&&(z.czas||0)>S.czas){S=wczytany(JSON.parse(JSON.stringify(z)));try{localStorage.setItem(KL,JSON.stringify(S))}catch{}licznik();if(!S.egz)pokaz()}
    else if(S.czas){brudne=true;wyslij()}
  }catch(e){console.warn('baza',e)}
}
addEventListener('pagehide',()=>{clearTimeout(tim);wyslij()});

// ---- Claude na stronie (jeśli dostępny) ----
let PYTAJ=null;
const pytajGotowe=(async()=>{try{PYTAJ=await window.claude?.use('sample')||null}catch{}return PYTAJ})();
const bladPytaj=e=>e?.code==='rate_limited'?'Za dużo pytań naraz. Spróbuj za kilka minut.':'Nie udało się uzyskać odpowiedzi. Spróbuj ponownie.';

// ---- router ----
const WIDOKI={};
let sprzataj=null;
function bok(){
  const h=location.hash.slice(1);
  const lista=GRUPY.map(([g,k,l])=>`<h2>${g}</h2>`+l.map(([id,n])=>`<a class="lek${S.done[id]?' ok':''}" style="--k:${k}" href="#lekcja-${id}"${h==='lekcja-'+id?' aria-current="page"':''}><i>${ik(S.done[id]?'ok':id,17)}</i><span>${n}</span></a>`).join('')).join('');
  $('#bok').innerHTML=lista;return lista;
}
function pokaz(){
  sprzataj?.();sprzataj=null;main.onclick=main.oninput=null;
  // #praktyka-z3-1 to widok „praktyka” z parametrami z3 i 1
  const cel=location.hash.slice(1)||'start',lek=cel.startsWith('lekcja-')&&NAZWA[cel.slice(7)]?cel.slice(7):null,[h,...arg]=cel.split('-');
  bok();
  document.body.className=lek?'zbokiem':h==='start'||!WIDOKI[h]?'mapowy':'';
  $$('#gora a').forEach(a=>a.hash.slice(1)===(lek?'start':WIDOKI[h]?h:'start')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  if(lek)lekcja(lek);else (WIDOKI[h]||WIDOKI.start)(...arg);
  document.title=(lek?NAZWA[lek]+' · ':'')+'Cyberkurs';
}
addEventListener('hashchange',()=>{pokaz();scrollTo(0,0);main.focus({preventScroll:true})});

// ---- lekcja ----
function lekcja(id){
  const i=LEKCJE.findIndex(l=>l[0]===id),pop=LEKCJE[i-1],nast=LEKCJE[i+1];
  main.innerHTML=`<div class="baner" style="--k:${KOLOR[id]}"><span class="duza">${ik(id,190)}</span><p>Lekcja ${i+1} z ${LEKCJE.length}, tydzień ${tydzienLekcji(id)+1}</p></div><article id="art">${marked.parse(LEK[id])}</article><section id="quizl"></section><section id="pytlek"></section>
  <div class="koniec"><span id="kso">${sowa(S.done[id]?'radosc':'')}</span><div><p id="kte"></p><button class="gl" id="zrobione"></button></div></div>
  <div class="nawig">${pop?`<a class="btn" href="#lekcja-${pop[0]}">Poprzednia: ${pop[2]}</a>`:'<span></span>'}${nast?`<a class="btn" href="#lekcja-${nast[0]}">Następna: ${nast[2]}</a>`:'<a class="btn" href="#egzamin">Egzamin próbny</a>'}</div>`;
  $('.baner').append($('#art h1'));
  ramkaPojec($('#art'),id);podkreslPojecia($('#art'),id);
  // spis części lekcji
  const h2=$$('#art h2');h2.forEach((h,k)=>h.id='czesc-'+k);
  if(h2.length>2){const n=document.createElement('nav');n.className='spis2';n.setAttribute('aria-label','Części lekcji');n.innerHTML=h2.map((h,k)=>`<button data-c="czesc-${k}">${esc(h.textContent)}</button>`).join('');n.onclick=e=>{const c=e.target.dataset.c;if(c)document.getElementById(c).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};$('.baner').after(n)}
  $$('table',main).forEach(t=>{const d=document.createElement('div');d.className='scroll';t.replaceWith(d);d.append(t)});
  $$('#art pre').forEach(p=>{const d=document.createElement('div');d.className='kod';p.replaceWith(d);d.append(p);const b=document.createElement('button');b.textContent='Kopiuj';b.onclick=async()=>{try{await navigator.clipboard.writeText(p.innerText);b.textContent='Skopiowano'}catch{b.textContent='Zaznacz ręcznie'}setTimeout(()=>b.textContent='Kopiuj',1500)};d.append(b)});
  wstawWidzety(id);
  const b=$('#zrobione'),et=()=>{b.textContent=S.done[id]?'Cofnij ukończenie':'Lekcja ukończona';b.classList.toggle('gl',!S.done[id]);$('#kte').innerHTML=S.done[id]?'<b>Stacja zaliczona.</b> Możesz jechać dalej.':'<b>Koniec lekcji.</b> Zalicz stację i zobacz ją na mapie.'};et();
  b.onclick=()=>{if(S.done[id])delete S.done[id];else{S.done[id]=Date.now();nagroda('l-'+id,50);konfetti()}zapisz();et();bok();$('#kso').innerHTML=sowa(S.done[id]?'radosc':'');odznaki()};
  const pyt=[...DANE.teoria,...DANE.zdania].filter(q=>q.m===id);
  if(pyt.length){
    const s=$('#quizl'),losuj=()=>{s.innerHTML=`<h2>Sprawdź się</h2><div></div>`;gracz(s.lastChild,wybierz(pyt,6),{jeszcze:losuj,opis:`w puli jest ich ${pyt.length}`})};losuj();
  }
  pytajGotowe.then(p=>{
    const s=$('#pytlek');if(!p||!s)return;
    s.innerHTML='<h2>Coś niejasne?</h2><p>Zadaj pytanie do tej lekcji. Odpowie Claude, a pytanie zużywa limit twojego konta.</p><input id="pl" placeholder="Np. wyjaśnij to na przykładzie z życia"><div class="rzad"><button>Zapytaj</button></div><p class="odpc" aria-live="polite"></p>';
    const wej=$('#pl'),bt=$('button',s),o=$('.odpc',s);
    const go=async()=>{const q=wej.value.trim();if(!q)return;bt.disabled=true;o.textContent='Myślę…';
      try{const r=await p(`Jesteś cierpliwym nauczycielem informatyki. Uczeń zna podstawy IT. Odpowiedz po polsku, prosto, krok po kroku, najwyżej 200 słów, z jednym przykładem. Zwykły tekst bez znaczników Markdown. Jeśli czegoś nie wiesz, powiedz to.\n\nLEKCJA:\n${LEK[id]}\n\nPYTANIE UCZNIA:\n${q}`,{onText:({text})=>{o.textContent=text}});o.textContent=r.text}catch(e){o.textContent=bladPytaj(e)}bt.disabled=false};
    bt.onclick=go;wej.onkeydown=e=>{if(e.key==='Enter')go()};
  });
}

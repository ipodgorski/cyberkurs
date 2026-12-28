'use strict';
// Egzaminy próbne na czas. Trwający egzamin siedzi w S.egz, więc przetrwa odświeżenie strony.
const CZAS={teoria:40,ang:50,prak:120};
function losujTeorie(pula){
  const g={};for(const q of tasuj(pula))(g[q.m]||(g[q.m]=[])).push(q);
  const m=tasuj(Object.keys(g)),o=[];for(let r=0;o.length<40;r++)for(const k of m)if(o.length<40&&g[k][r])o.push(g[k][r]);
  return tasuj(o).map(q=>({id:q.id,p:tasuj([0,1,2,3])}));
}
function startEgz(typ,wer){
  const e={typ,wer:wer||'',koniec:Date.now()+CZAS[typ]*6e4,od:Date.now(),odp:{}};
  if(typ==='teoria')e.q=losujTeorie(wer==='u'?doPowtorki():DANE.teoria); // u = tylko ukończone lekcje
  if(typ==='ang'){const i=n=>tasuj([...Array(n).keys()]);e.t=i(DANE.teksty.length).slice(0,2);e.tp=e.t.map(()=>[...Array(6)].map(()=>tasuj([0,1,2,3])));e.z=tasuj(DANE.zdania).slice(0,10).map(q=>({id:q.id,p:tasuj([0,1,2,3])}));e.l=i(DANE.luki.length)[0];e.b=tasuj(lukaKlucz(DANE.luki[e.l]).concat(DANE.luki[e.l].bank));e.w=i(DANE.pisanie.length)[0]}
  S.egz=e;zapisz();pokaz();scrollTo(0,0);
}
const pytE=(k,nr,q,p,odp)=>`<div class="pyt" id="e-${k}" data-k="${k}"><p>${nr}. ${linia(q.q)}</p><div class="odp">${p.map((n,i)=>`<button data-n="${n}" aria-pressed="${odp===n}"><b>${LIT[i]}</b><span>${linia(q.a[n])}</span></button>`).join('')}</div></div>`;
const poId=(d,id)=>DANE[d].find(q=>q.id===id);
function listaE(e){ // [klucz, pytanie, permutacja]
  if(e.typ==='teoria')return e.q.map((x,i)=>['q'+i,poId('teoria',x.id),x.p]).filter(x=>x[1]);
  return[...e.t.flatMap((t,a)=>DANE.teksty[t].pytania.map((q,i)=>[`t${a}-${i}`,q,e.tp[a][i]])),...e.z.map((x,i)=>['z'+i,poId('zdania',x.id),x.p]).filter(x=>x[1])];
}
function trwa(e){
  const nazwa={teoria:e.wer==='u'?'Sprawdzian z ukończonych lekcji':'Test teoretyczny',ang:'Test z angielskiego',prak:'Test praktyczny '+e.wer}[e.typ];
  let h=`<h1>${nazwa}</h1><div class="pasek"><span class="czas" role="timer"></span><span id="ile"></span><button class="gl" id="kon">Zakończ i sprawdź</button></div><div id="pew"></div>`;
  if(e.typ==='teoria')h+=`<div class="siatka">${e.q.map((x,i)=>`<button data-g="q${i}">${i+1}</button>`).join('')}</div>`+listaE(e).map(([k,q,p],i)=>pytE(k,i+1,q,p,e.odp[k])).join('');
  if(e.typ==='ang'){const l=listaE(e);let n=0;
    h+=e.t.map((t,a)=>{const x=DANE.teksty[t];return `<h2 lang="en">${esc(x.tytul)}</h2><div lang="en">${x.akapity.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`+l.filter(y=>y[0].startsWith('t'+a)).map(([k,q,p])=>pytE(k,++n,q,p,e.odp[k])).join('')}).join('');
    h+='<h2>Uzupełnij zdania</h2>'+l.filter(y=>y[0][0]==='z').map(([k,q,p])=>pytE(k,++n,q,p,e.odp[k])).join('');
    const c={...DANE.luki[e.l],kol:e.b};h+=`<h2>Uzupełnij tekst (23–30)</h2><p class="dim">Dwa słowa są zbędne.</p><div id="lt">${lukaHtml(c,'e',e.odp.l||{})}</div>`;
    const z=DANE.pisanie[e.w];h+=`<h2>${polecenie(z)} (10 punktów)</h2><p><b>${esc(z.temat)}</b></p><textarea id="ew" lang="en" aria-label="Twój tekst">${esc(e.odp.w||'')}</textarea>`}
  if(e.typ==='prak')h+=ZESTAWY[e.wer].map(id=>zadaniePole(DANE.praktyka.find(z=>z.id===id),e.odp[id]||{},false)).join('');
  main.innerHTML=h;
  const cz=$('.czas'),wsz={teoria:40,ang:30,prak:30}[e.typ];
  const stan=()=>{let n;if(e.typ==='prak')n=ZESTAWY[e.wer].reduce((a,id)=>a+Object.values(e.odp[id]||{}).filter(v=>v.trim()).length,0);else n=Object.keys(e.odp).filter(k=>k!=='l'&&k!=='w').length+Object.values(e.odp.l||{}).filter(Boolean).length;$('#ile').textContent=`Odpowiedzi: ${n} z ${wsz}`;$$('.siatka button').forEach(b=>b.classList.toggle('jest',e.odp[b.dataset.g]!=null));return wsz-n};
  stan();
  main.onclick=ev=>{const b=ev.target.closest('button');if(!b)return;
    if(b.dataset.g){$('#e-'+b.dataset.g).scrollIntoView({block:'center'});return}
    const d=b.closest('.pyt[data-k]');if(d&&b.dataset.n!=null){e.odp[d.dataset.k]=+b.dataset.n;$$('.odp button',d).forEach(x=>x.setAttribute('aria-pressed',x===b));zapisz();stan()}
    if(b.id==='kon'){const br=stan();$('#pew').innerHTML=`<div class="wyj">${br?`Bez odpowiedzi: ${br}. Puste pole to zero punktów, tak samo jak błąd. `:''}Zakończyć?<div class="rzad"><button class="gl" id="tak">Zakończ</button><button id="nie">Wracam do pytań</button><button id="porz">Porzuć bez wyniku</button></div></div>`;$('#pew').scrollIntoView({block:'center'})}
    if(b.id==='nie')$('#pew').innerHTML='';
    if(b.id==='porz'){S.egz=null;zapisz();pokaz()}
    if(b.id==='tak')koniecE(e)};
  main.oninput=ev=>{const t=ev.target;if(t.id==='ew')e.odp.w=t.value;else if(t.matches('.luka'))(e.odp.l||(e.odp.l={}))[t.dataset.k]=t.value;else if(t.dataset.i){const id=t.closest('.zad').dataset.z;(e.odp[id]||(e.odp[id]={}))[t.dataset.i]=t.value}zapisz();stan()};
  const tik=()=>{const s=Math.max(0,Math.round((e.koniec-Date.now())/1000));cz.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`;cz.classList.toggle('malo',s<300);if(!s)koniecE(e)};
  const iv=setInterval(tik,1000);sprzataj=()=>{clearInterval(iv);main.onclick=main.oninput=null};tik();
}
function koniecE(e){
  sprzataj?.();sprzataj=null;S.egz=null;
  const prog=CZESCI.find(c=>c[0]===e.typ)[3],max=e.typ==='prak'?30:40,minut=Math.max(1,Math.round((Math.min(Date.now(),e.koniec)-e.od)/6e4));
  const wpis={typ:e.typ==='teoria'&&e.wer==='u'?'spr':e.typ,t:Date.now(),pkt:0,max,min:minut,...(e.typ==='prak'&&{wer:e.wer})};let bledy='';
  const naglowek=(p,op='')=>`<div class="gkon">${sowa(p>=prog?'radosc':'smutek')}<div><h1>${p>=prog?'Próg zaliczony':'Poniżej progu'}</h1><p class="wynik${p>=prog?'':' nie'}">${p} / ${max}</p><p>Potrzeba ${prog}. Czas: ${minut} min z ${CZAS[e.typ]}.${op}</p></div></div>`;
  const nagr=(p,n=p)=>{punkty(n*3);odznaki();if(p>=prog)konfetti()};
  if(e.typ==='prak'){
    const cz=ZESTAWY[e.wer].map(id=>{const z=DANE.praktyka.find(z=>z.id===id),o=e.odp[id]||{};let n=0;const h=z.pytania.map((p,i)=>{const ok=trafne(p,o[i]);n+=ok;return `<div class="pyt"><p>${i+1}. ${linia(p.q)}</p><p>Twoja odpowiedź: <span class="mono">${esc(o[i]||'brak')}</span>. ${ok?'Dobrze.':'<b style="color:var(--red)">Źle.</b>'}</p>${rozwHtml(p)}</div>`}).join('');wpis.pkt+=n;return `<h2>${z.tytul}: ${n} na 10</h2>${h}`}).join('');
    S.wyn.push(wpis);zapisz();main.innerHTML=naglowek(wpis.pkt)+cz+powrot;nagr(wpis.pkt);return scrollTo(0,0);
  }
  let ok=0;const l=listaE(e);
  l.forEach(([k,q],i)=>{const d=e.odp[k]===0;ok+=d;if(q.id)zlicz(q,d);if(!d)bledy+=`<div class="pyt"><p>${i+1}. ${linia(q.q)}</p><p>Twoja odpowiedź: ${e.odp[k]==null?'brak':linia(q.a[e.odp[k]])}</p><div class="wyj"><b>${linia(q.a[0])}.</b> ${linia(q.w)}</div>${skad(q,true)}</div>`});
  if(e.typ==='teoria'){wpis.pkt=ok;S.wyn.push(wpis);zapisz();main.innerHTML=naglowek(ok)+(bledy?'<h2>Błędy do przejrzenia</h2>'+bledy:'<p>Bez błędów.</p>')+powrot;nagr(ok);return scrollTo(0,0)}
  // angielski: 30 punktów liczy strona, 10 za wypowiedź ocenia Claude albo osoba ucząca się
  const kl=lukaKlucz(DANE.luki[e.l]),lo=e.odp.l||{};let lk=0;kl.forEach((s,k)=>lk+=lo[k]===s);const z=DANE.pisanie[e.w],baza=ok+lk;
  wpis.pkt=baza;const wl=S.wyn.push(wpis)-1;let dano=false;zapisz();nagr(baza);
  const rys=(p,op)=>$('#ng').innerHTML=naglowek(p,op);
  main.innerHTML=`<div id="ng"></div><h2>Wypowiedź pisemna</h2><p><b>${esc(z.temat)}</b></p><p class="odpc" lang="en">${esc(e.odp.w||'(brak tekstu)')}</p><div id="oc"></div>
  <h2>Luki w tekście: ${lk} na 8</h2><ol>${kl.map((s,k)=>`<li>${esc(s)}${lo[k]===s?'':` <span style="color:var(--red)">(u ciebie: ${esc(lo[k]||'brak')})</span>`}</li>`).join('')}</ol>${bledy?'<h2>Błędy w pytaniach</h2>'+bledy:''}${powrot}`;
  rys(baza,` Wynik nie zawiera jeszcze punktów za wypowiedź.`);
  const oc=$('#oc'),dolicz=n=>{wpis.pkt=baza+n;S.wyn[wl]=wpis;zapisz();rys(wpis.pkt,` W tym za wypowiedź: ${n}.`);if(!dano){dano=true;if(n)nagr(baza<prog?wpis.pkt:0,n)}};
  if(!(e.odp.w||'').trim())dolicz(0);else{
    oc.innerHTML=`<div class="rzad"><button class="gl" id="oa" hidden>Oceń z Claude</button><button id="os">Ocenię samodzielnie</button></div><div id="ow" aria-live="polite"></div>`;const ow=$('#ow');
    pytajGotowe.then(p=>{if(p&&$('#oa'))$('#oa').hidden=false});
    $('#oa').onclick=async b=>{b.target.disabled=true;ow.textContent='Sprawdzam…';try{const r=await ocenPisanie(z,e.odp.w);ow.innerHTML=ocenaHtml(r);dolicz(r.punkty)}catch(x){ow.textContent=bladPytaj(x);b.target.disabled=false}};
    $('#os').onclick=()=>{ow.innerHTML=`<h3>Przykładowa odpowiedź</h3><p lang="en">${esc(z.wzor)}</p>${samoocena}<div class="rzad"><label for="op">Punkty</label><select id="op" style="width:auto">${[...Array(11).keys()].map(n=>`<option>${n}</option>`).join('')}</select><button id="oz">Dolicz</button></div>`;$('#oz').onclick=()=>dolicz(+$('#op').value)}}
  scrollTo(0,0);
}
const powrot='<div class="nawig"><a class="btn" href="#start">Mapa</a><button onclick="pokaz();scrollTo(0,0)">Inne egzaminy</button></div>';
WIDOKI.egzamin=()=>{
  if(S.egz)return trwa(S.egz);
  const N={teoria:'Teoria',ang:'Angielski',prak:'Praktyka',spr:'Sprawdzian'},nieb=LEKCJE.filter(([id])=>!S.done[id]&&DANE.teoria.some(q=>q.m===id)).length;
  main.innerHTML=`<h1>Egzamin próbny</h1><p>Zegar rusza po kliknięciu i nie zatrzymuje się po odświeżeniu strony. Odpowiedzi zobaczysz dopiero na końcu.</p>${plansza()}
  <ol class="kroki"><li><div><h3>Teoria: 40 pytań, 40 minut</h3><p>Pytania ze wszystkich lekcji, za każdym razem inne.${nieb?` Masz jeszcze ${nieb} ${odm(nieb,'nieukończoną lekcję','nieukończone lekcje','nieukończonych lekcji')}, więc trafisz też na tematy, których nie było w nauce. Sprawdzian pyta tylko o to, co już masz za sobą.`:''}</p><div class="rzad">${nieb&&doPowtorki().length>=40?'<button class="gl" data-e="teoria" data-w="u">Sprawdzian z ukończonych lekcji</button><button data-e="teoria">Ze wszystkich lekcji</button>':'<button class="gl" data-e="teoria">Zacznij teorię</button>'}</div></div></li>
  <li><div><h3>Angielski: 40 punktów, 50 minut</h3><p>Dwa teksty (12), zdania (10), luki w tekście (8) i wypowiedź lub tłumaczenie (10).</p><button class="gl" data-e="ang">Zacznij angielski</button></div></li>
  <li><div><h3>Praktyka: 3 zadania, 120 minut</h3><p>Wymaga maszyny z pakietami ćwiczeń z zakładki <a href="#praktyka">Praktyka</a>.</p><div class="rzad"><button class="gl" data-e="prak" data-w="A">Zestaw A: pulpit, dysk, serwis</button><button class="gl" data-e="prak" data-w="B">Zestaw B: e-mail, sieć, włamanie</button><button class="gl" data-e="prak" data-w="C">Zestaw C: Windows, telefon, RAM</button></div></div></li></ol>
  ${S.wyn.length?`<h2>Historia wyników</h2><div class="scroll"><table><thead><tr><th>Data</th><th>Część</th><th>Wynik</th><th>Próg</th></tr></thead><tbody>${[...S.wyn].reverse().slice(0,30).map(w=>{const g=CZESCI.find(c=>c[0]===(w.typ==='spr'?'teoria':w.typ))[3];return `<tr><td>${new Date(w.t).toLocaleDateString('pl-PL')}</td><td>${N[w.typ]}${w.wer?' '+w.wer:''}</td><td><b>${w.pkt}</b> / ${w.max}</td><td>${w.pkt>=g?'zaliczony':'niezaliczony'}</td></tr>`}).join('')}</tbody></table></div>`:''}`;
  main.onclick=e=>{const b=e.target.closest('[data-e]');if(b){main.onclick=null;startEgz(b.dataset.e,b.dataset.w)}};
  sprzataj=()=>{main.onclick=null};
};

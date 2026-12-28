'use strict';
// Pytania. gracz(): jedno na raz, z sową. quiz(): lista pod tekstem.
const waga=q=>{const s=S.stat[q.id];return !s?2:s[1]>s[0]?3:s[1]?1.5:0};
function zlicz(q,ok){const s=S.stat[q.id]||(S.stat[q.id]=[0,0]);s[ok?0:1]++}
const wybierz=(p,n)=>tasuj(tasuj(p).sort((a,b)=>waga(b)-waga(a)).slice(0,n));
const LIT='ABCD',SUPER=['Świetnie!','Tak jest!','Dobry trop!','Celnie!','Bezbłędnie!'],OJ=['Nie tym razem.','Fałszywy trop.','Prawie. Zapamiętaj:'];
const los1=a=>a[Math.random()*a.length|0];
// Miejsce w lekcji, z którego wynika odpowiedź: q.m to lekcja, q.z to dosłowny fragment jej tekstu, a q.p to inne słowo do podkreślenia.
const lekDom={};
function zaznacz(el,t){
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n=[];let s='';while(w.nextNode()){n.push([w.currentNode,s.length]);s+=w.currentNode.data}
  const a=s.indexOf(t),b=a+t.length;if(a<0)return;
  for(const [x,p] of n){const od=Math.max(a-p,0),dop=Math.min(b-p,x.data.length);if(od>=dop)continue;const r=document.createRange(),m=document.createElement('mark');r.setStart(x,od);r.setEnd(x,dop);r.surroundContents(m)}
}
function fragment(q){
  if(!q.z||!LEK[q.m])return'';
  const d=lekDom[q.m]||(lekDom[q.m]=Object.assign(document.createElement('div'),{innerHTML:marked.parse(LEK[q.m])}));let h='',k=null;
  for(const e of d.children){if(e.tagName==='H2')h=e.textContent;else if(e.tagName!=='H1'&&e.textContent.includes(q.z)){k=e.cloneNode(true);break}}
  if(!k)return'';
  // z tabeli i listy punktów zostaje pasujący wiersz, z długiego kodu trzy linie; kroki pokazujemy w całości
  if(k.tagName==='TABLE')$$('tbody tr',k).forEach(r=>r.textContent.includes(q.z)||r.remove());
  if(k.tagName==='UL')[...k.children].forEach(l=>l.textContent.includes(q.z)||l.remove());
  if(k.tagName==='PRE'){const l=k.textContent.trimEnd().split('\n'),i=l.findIndex(x=>x.includes(q.z));if(l.length>8&&i>=0)k.textContent=l.slice(Math.max(0,i-1),i+2).join('\n')}
  zaznacz(k,q.p||q.z);
  return `<p class="zlek">Lekcja <a href="#lekcja-${q.m}">${esc(NAZWA[q.m])}</a>${h?`, część „${esc(h)}”`:''}</p>${k.tagName==='TABLE'?`<div class="scroll">${k.outerHTML}</div>`:k.outerHTML}`;
}
const skad=(q,otw)=>{const f=fragment(q);return f?`<details class="skad"${otw?' open':''}><summary>Gdzie to jest w lekcji</summary>${f}</details>`:''};
function gracz(el,pytania,{jeszcze,opis=''}={}){
  let i=0,combo=0;const wyn=[];
  const ekran=()=>{
    const q=pytania[i],p=tasuj([0,1,2,3]);
    el.innerHTML=`<div class="gracz"><div class="gpasek" role="img" aria-label="Pytanie ${i+1} z ${pytania.length}">${pytania.map((_,k)=>`<i class="${wyn[k]==null?k===i?'teraz':'':wyn[k]?'tak':'nie'}"></i>`).join('')}</div>
    <div class="ginfo"><span>Pytanie ${i+1} z ${pytania.length}${opis?', '+opis:''}</span>${combo>1?`<b>${ik('blyskawica',18)} ${combo} z rzędu</b>`:''}</div>
    <p class="gpyt">${linia(q.q)}</p><div class="odp">${p.map((n,k)=>`<button data-n="${n}"><b>${LIT[k]}</b><span>${linia(q.a[n])}</span></button>`).join('')}</div><div class="gwyn" aria-live="polite"></div></div>`;
    $('.odp',el).onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled)odp(b,q)};
  };
  const odp=(b,q)=>{
    const ok=b.dataset.n==='0';$$('.odp button',el).forEach(x=>{x.disabled=true;if(x.dataset.n==='0')x.classList.add('dobra')});
    if(!ok)b.classList.add('zla');wyn[i]=ok;combo=ok?combo+1:0;const pkt=ok?10+(combo>=3?5:0):0;
    if(q.id)zlicz(q,ok);punkty(pkt);zapisz();$$('.gpasek i',el)[i].className=ok?'tak':'nie';
    $('.gwyn',el).innerHTML=`<div class="werdykt${ok?'':' nie'}">${sowa(ok?'radosc':'smutek')}<div><p><b>${ok?los1(SUPER):los1(OJ)}</b>${pkt?` <span class="plus">+${pkt}</span>`:''}</p><p>${linia(q.w)}</p></div><button class="gl">${i+1<pytania.length?'Dalej':'Zobacz wynik'}</button></div>${skad(q,!ok)}`;
    const d=$('.gwyn button',el);d.onclick=()=>{++i<pytania.length?ekran():koniec()};d.focus({preventScroll:true});d.scrollIntoView({block:'nearest'});
  };
  const koniec=()=>{
    const d=wyn.filter(Boolean).length,n=pytania.length,ang=pytania[0].m?.startsWith('angielski'),prog=ang?.525:.625,zle=pytania.filter((_,k)=>!wyn[k]);
    if(d===n){punkty(20);konfetti()}odznaki();
    el.innerHTML=`<div class="gracz gkon">${sowa(d/n>=prog?'radosc':'smutek')}<div><p class="wynik">${d} / ${n}</p><p>${d===n?'Komplet! Dodatkowe 20 punktów.':d/n>=prog?`To poziom wystarczający na próg z ${ang?'angielskiego (21':'teorii (25'} z 40).`:`Na próg z ${ang?'angielskiego trzeba 53':'teorii trzeba 63'}% dobrych odpowiedzi. Przejrzyj błędy i spróbuj jeszcze raz.`}</p>
    ${zle.length?`<ul>${zle.map(q=>`<li>${linia(q.q)} <b>${linia(q.a[0])}</b>${q.m?` <a href="#lekcja-${q.m}">lekcja</a>`:''}</li>`).join('')}</ul>`:''}<div class="rzad"><button class="gl">Kolejne pytania</button><a class="btn" href="#start">Mapa</a></div></div></div>`;
    $('.gkon button',el).onclick=()=>{jeszcze?.();el.scrollIntoView?.({block:'nearest'})};
  };
  ekran();
}
addEventListener('keydown',e=>{
  if(!/^[1-4]$/.test(e.key)||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName))return;
  const g=$('.gracz .odp');if(!g)return;const r=g.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
  const b=$$('button',g)[e.key-1];if(b&&!b.disabled)b.click();
});
function quiz(el,pytania,{licz=true,po}={}){
  let dobre=0,ile=0;
  el.innerHTML=pytania.map((q,i)=>{const p=tasuj([0,1,2,3]);return `<div class="pyt" data-i="${i}"><p>${i+1}. ${linia(q.q)}</p><div class="odp">${p.map((n,k)=>`<button data-n="${n}"><b>${LIT[k]}</b><span>${linia(q.a[n])}</span></button>`).join('')}</div></div>`}).join('')+'<p class="podsum" aria-live="polite"></p>';
  el.onclick=e=>{
    const b=e.target.closest('.odp button');if(!b||b.disabled)return;
    const d=b.closest('.pyt'),q=pytania[d.dataset.i],ok=b.dataset.n==='0';
    $$('button',d).forEach(x=>{x.disabled=true;if(x.dataset.n==='0')x.classList.add('dobra')});
    if(!ok)b.classList.add('zla');
    d.insertAdjacentHTML('beforeend',`<div class="wyj${ok?'':' nie'}"><b>${ok?'Dobrze.':'Źle.'}</b> ${linia(q.w)}</div>${skad(q,!ok)}`);
    ile++;dobre+=ok;if(ok)punkty(10);if(licz&&q.id)zlicz(q,ok);zapisz();
    if(ile===pytania.length){$('.podsum',el).innerHTML=`<b>Wynik: ${dobre} z ${ile}.</b>`;po?.()}
  };
}
// Powtórka pyta tylko o to, co było w ukończonych lekcjach.
const doPowtorki=()=>DANE.teoria.filter(q=>S.done[q.m]);
WIDOKI.powtorka=()=>{
  const rusz=wsz=>{
    const pula=wsz?DANE.teoria:doPowtorki(),bl=pula.filter(q=>waga(q)===3).length,nast=LEKCJE.find(([id])=>!S.done[id]&&DANE.teoria.some(q=>q.m===id));
    if(!pula.length){main.innerHTML=`<h1>Szybka powtórka</h1><p>Powtórka pyta tylko o to, co było w ukończonych lekcjach. Na razie nie ma o co pytać. Przeczytaj lekcję, odpowiedz na pytania pod nią i kliknij „Lekcja ukończona”.</p><div class="rzad"><a class="btn gl" href="#lekcja-${nast[0]}">Zacznij: ${nast[1]}</a><button id="wsz">Pytaj mimo to ze wszystkich</button></div>`;$('#wsz').onclick=()=>rusz(true);return}
    main.innerHTML=`<h1>Szybka powtórka</h1><p>${pula.length<10?'Kilka':'Dziesięć'} pytań ${wsz?'ze wszystkich lekcji, także tych, których jeszcze nie było':'z ukończonych lekcji'}. Pierwsze wracają te, które sprawiły kłopot${bl?` (teraz: ${bl})`:''}. Klawisze 1–4 wybierają odpowiedź, a Enter przechodzi dalej.</p><div id="gp"></div>${nast?`<p class="dim ppow">${wsz?'Teraz pytania są ze wszystkich lekcji.':'Lekcje, których jeszcze nie ma na liście ukończonych, są pomijane.'} <button id="wsz">${wsz?'Tylko ukończone lekcje':'Pytaj ze wszystkich'}</button></p>`:''}`;
    if($('#wsz'))$('#wsz').onclick=()=>rusz(!wsz);
    const l=()=>{const b=wybierz(pula.filter(q=>waga(q)===3),5),w=new Set(b.map(q=>q.id));gracz($('#gp'),tasuj([...b,...wybierz(pula.filter(q=>!w.has(q.id)),10-b.length)]),{jeszcze:l})};l();
  };rusz(false);
};

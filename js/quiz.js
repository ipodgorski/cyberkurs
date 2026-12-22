'use strict';
// Pytania. gracz(): jedno na raz, z sową. quiz(): lista pod tekstem.
const waga=q=>{const s=S.stat[q.id];return !s?2:s[1]>s[0]?3:s[1]?1.5:0};
function zlicz(q,ok){const s=S.stat[q.id]||(S.stat[q.id]=[0,0]);s[ok?0:1]++}
const wybierz=(p,n)=>tasuj(tasuj(p).sort((a,b)=>waga(b)-waga(a)).slice(0,n));
const LIT='ABCD',SUPER=['Świetnie!','Tak jest!','Dobry trop!','Celnie!','Bezbłędnie!'],OJ=['Nie tym razem.','Fałszywy trop.','Prawie. Zapamiętaj:'];
const los1=a=>a[Math.random()*a.length|0];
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
    $('.gwyn',el).innerHTML=`<div class="werdykt${ok?'':' nie'}">${sowa(ok?'radosc':'smutek')}<div><p><b>${ok?los1(SUPER):los1(OJ)}</b>${pkt?` <span class="plus">+${pkt}</span>`:''}</p><p>${linia(q.w)}</p></div><button class="gl">${i+1<pytania.length?'Dalej':'Zobacz wynik'}</button></div>`;
    const d=$('.gwyn button',el);d.onclick=()=>{++i<pytania.length?ekran():koniec()};d.focus({preventScroll:true});d.scrollIntoView({block:'nearest'});
  };
  const koniec=()=>{
    const d=wyn.filter(Boolean).length,n=pytania.length,zle=pytania.filter((_,k)=>!wyn[k]);
    if(d===n){punkty(20);konfetti()}odznaki();
    el.innerHTML=`<div class="gracz gkon">${sowa(d/n>=.625?'radosc':'smutek')}<div><p class="wynik">${d} / ${n}</p><p>${d===n?'Komplet! Dodatkowe 20 punktów.':d/n>=.625?'To poziom wystarczający na próg z teorii (25 z 40).':'Na próg z teorii trzeba 63% dobrych odpowiedzi. Przejrzyj błędy i spróbuj jeszcze raz.'}</p>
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
function quiz(el,pytania,{licz=true}={}){
  let dobre=0,ile=0;
  el.innerHTML=pytania.map((q,i)=>{const p=tasuj([0,1,2,3]);return `<div class="pyt" data-i="${i}"><p>${i+1}. ${linia(q.q)}</p><div class="odp">${p.map((n,k)=>`<button data-n="${n}"><b>${LIT[k]}</b><span>${linia(q.a[n])}</span></button>`).join('')}</div></div>`}).join('')+'<p class="podsum" aria-live="polite"></p>';
  el.onclick=e=>{
    const b=e.target.closest('.odp button');if(!b||b.disabled)return;
    const d=b.closest('.pyt'),q=pytania[d.dataset.i],ok=b.dataset.n==='0';
    $$('button',d).forEach(x=>{x.disabled=true;if(x.dataset.n==='0')x.classList.add('dobra')});
    if(!ok)b.classList.add('zla');
    d.insertAdjacentHTML('beforeend',`<div class="wyj${ok?'':' nie'}"><b>${ok?'Dobrze.':'Źle.'}</b> ${linia(q.w)}</div>`);
    ile++;dobre+=ok;if(ok)punkty(10);if(licz&&q.id)zlicz(q,ok);zapisz();
    if(ile===pytania.length)$('.podsum',el).innerHTML=`<b>Wynik: ${dobre} z ${ile}.</b>`;
  };
}
WIDOKI.powtorka=()=>{
  const bl=DANE.teoria.filter(q=>{const s=S.stat[q.id];return s&&s[1]>=s[0]&&s[1]});
  main.innerHTML=`<h1>Szybka powtórka</h1><p>Dziesięć pytań z całego kursu, około trzech minut. Pierwsze wracają te, które sprawiły kłopot${bl.length?` (teraz: ${bl.length})`:''}. Klawisze 1–4 wybierają odpowiedź, a Enter przechodzi dalej.</p><div id="gp"></div>`;
  const l=()=>{const b=wybierz(DANE.teoria.filter(q=>waga(q)===3),5),w=new Set(b.map(q=>q.id)),r=DANE.teoria.filter(q=>!w.has(q.id)),zn=r.filter(q=>S.done[q.m]),z=zn.length>=20?zn:r;gracz($('#gp'),tasuj([...b,...wybierz(z,10-b.length)]),{jeszcze:l})};l();
};

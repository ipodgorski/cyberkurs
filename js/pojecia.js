'use strict';
// Proste definicje: ramka na początku lekcji, wyjaśnienie pod słowem w tekście i słowniczek.
// Źródło: src/pojecia.txt. „t” to lekcje, w których wolno podkreślać słowo (z „!” na początku: w których nie wolno).
const POJ={};
function pojeciaWczytaj(){
  for(const p of DANE.pojecia.poj){
    p.r=new RegExp('(?<![\\p{L}\\p{N}_.-])(?:'+p.w+')(?![\\p{L}\\p{N}_-])',/^\p{Lu}/u.test(p.n)?'u':'iu');
    const nie=p.t?.[0]==='!',gdzie=(p.t||'').replace('!','').split(' ');p.tu=id=>p.w&&(id!=='jak-sie-uczyc'||p.l===id)&&(!p.t||gdzie.includes(id)!==nie);
    POJ[p.n]=p;
  }
}
const defHtml=n=>`<div><dt>${esc(n)}</dt><dd>${esc(POJ[n].d)}</dd></div>`;
function ramkaPojec(art,id){
  const l=DANE.pojecia.lekcje[id];if(!l)return;
  const s=document.createElement('section');s.className='defy';
  s.innerHTML=`<h2>Najpierw proste definicje</h2><p class="czym">${esc(l.o)}</p><dl>${l.p.map(defHtml).join('')}</dl><p class="dim">Podkreślone kropkami słowo w tekście też ma wyjaśnienie. Kliknij je. Wszystkie pojęcia są w <a href="#slownik">słowniczku</a>.</p>`;
  art.prepend(s);
}
// Podkreśla pierwsze wystąpienie każdego pojęcia w lekcji.
function podkreslPojecia(art,id){
  const caly=art.textContent;let akt=DANE.pojecia.poj.filter(p=>p.tu(id)&&p.r.test(caly));
  const w=document.createTreeWalker(art,NodeFilter.SHOW_TEXT,t=>t.parentElement.closest('code,pre,a,button,.poj,h1,h2,h3,strong,b,th,.defy')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT),wezly=[];
  while(w.nextNode())wezly.push(w.currentNode);
  for(let t of wezly)for(;;){
    let m=null,p=null;
    for(const x of akt){const y=x.r.exec(t.data);if(y&&(!m||y.index<m.index||y.index===m.index&&y[0].length>m[0].length)){m=y;p=x}}
    if(!m)break;
    akt=akt.filter(x=>x!==p);const slowo=t.splitText(m.index);t=slowo.splitText(m[0].length);
    // span, a nie button: przycisk nie łamie się w wierszu i odrywa od siebie przecinki oraz nawiasy
    const b=document.createElement('span');b.className='poj';b.role='button';b.tabIndex=0;b.textContent=m[0];b.dataset.p=p.n;slowo.replaceWith(b);
  }
}
const okPoj=Object.assign(document.createElement('div'),{id:'okpoj',popover:'auto'});document.body.append(okPoj);
let pojSlowo=null,pojKiedy=0,pojY=0; // drugie kliknięcie w to samo słowo ma zamknąć okno, a nie otworzyć je od nowa
okPoj.addEventListener('beforetoggle',e=>{if(e.newState==='closed')pojKiedy=performance.now()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.poj')){e.preventDefault();e.target.click()}});
document.addEventListener('click',e=>{
  const b=e.target.closest?.('.poj');if(!b)return;
  const otw=okPoj.matches(':popover-open');if(b===pojSlowo&&(otw||performance.now()-pojKiedy<350)){if(otw)okPoj.hidePopover();return}
  pojSlowo=b;pojY=scrollY;
  const p=POJ[b.dataset.p],r=b.getBoundingClientRect(),sz=Math.min(360,innerWidth-24),tu=location.hash==='#lekcja-'+p.l;
  okPoj.innerHTML=`<b>${esc(p.n)}</b><p>${esc(p.d)}</p>${tu?'':`<a href="#lekcja-${p.l}">Lekcja: ${esc(NAZWA[p.l])}</a>`}`;
  okPoj.style.cssText=`width:${sz}px;left:${Math.max(12,Math.min(r.left,innerWidth-sz-12))}px;`+(r.top>innerHeight*.55?`bottom:${innerHeight-r.top+8}px`:`top:${r.bottom+8}px`);
  if(!otw)okPoj.showPopover({source:b});
});
addEventListener('hashchange',()=>okPoj.hidePopover?.());
addEventListener('scroll',()=>{if(Math.abs(scrollY-pojY)>40&&okPoj.matches(':popover-open'))okPoj.hidePopover()},{passive:true});
WIDOKI.slownik=()=>{
  const bez=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/\p{M}/gu,''),l=[...DANE.pojecia.poj].sort((a,b)=>a.n.localeCompare(b.n,'pl'));
  main.innerHTML=`<h1>Słowniczek</h1><p>Trudne słowa z całego kursu, wyjaśnione po ludzku.</p><label for="sls">Szukaj pojęcia</label><input id="sls" type="search" placeholder="Np. metadane" autocomplete="off"><p class="dim" id="slil" role="status"></p>
  <dl class="slow">${l.map(p=>`<div><dt>${esc(p.n)}</dt><dd>${esc(p.d)} <a href="#lekcja-${p.l}">${esc(NAZWA[p.l])}</a></dd></div>`).join('')}</dl>`;
  const el=$$('.slow>div'),tx=l.map(p=>[bez(p.n),bez(p.n+' '+p.d)]);
  const f=()=>{const q=bez($('#sls').value.trim());let n=0;
    el.forEach((d,i)=>{const jest=!q||tx[i][1].includes(q);d.hidden=!jest;n+=jest;d.style.order=q&&!tx[i][0].includes(q)?1:0});
    $('#slil').textContent=n?`${n} ${odm(n,'pojęcie','pojęcia','pojęć')}`:'Nie ma takiego pojęcia. Spróbuj krótszego słowa albo początku wyrazu.'};
  $('#sls').oninput=f;f();
};

'use strict';
// Kod postępu: przenosi naukę między przeglądarkami bez konta i serwera.
const WSIECI=!window.claude; // strona otwarta pod zwykłym adresem, a nie w Claude
const licz0=x=>Math.max(0,Math.min(1e6,Math.round(+x)||0));
const mapuj=(o,f)=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).map(([k,v])=>[k,f(v,k)]).filter(([k,v])=>v&&k!=='__proto__'));
// Kod wkleja człowiek, więc przepuszczamy tylko znane pola i liczby.
function czysty(z){
  const s=wczytany(z&&typeof z==='object'?z:{});
  return{...pusty(),xp:licz0(s.xp),
    done:mapuj(s.done,(v,k)=>NAZWA[k]&&(+v||1)),stat:mapuj(s.stat,v=>Array.isArray(v)&&[licz0(v[0]),licz0(v[1])]),
    wyn:(Array.isArray(s.wyn)?s.wyn:[]).filter(w=>w&&(CZAS[w.typ]||w.typ==='spr')).map(w=>({typ:w.typ,t:+w.t||0,pkt:licz0(w.pkt),max:w.typ==='prak'?30:40,min:licz0(w.min),...(ZESTAWY[w.wer]&&{wer:w.wer})})),
    lab:mapuj(s.lab,l=>l&&{odp:mapuj(l.odp,String),ok:mapuj(l.ok,()=>1)}),nau:mapuj(s.nau,licz0),fis:mapuj(s.fis,licz0),mis:mapuj(s.mis,()=>1),
    pod:{ok:licz0(s.pod?.ok),ile:licz0(s.pod?.ile)},ang:mapuj(s.ang,()=>1),dni:mapuj(s.dni,licz0),odz:mapuj(s.odz,v=>+v||1),nagr:mapuj(s.nagr,()=>1)};
}
const lacz=(a,b,f)=>{const o={...b};for(const k in a)o[k]=k in b?f(a[k],b[k]):a[k];return o};
function scal(a,b){
  const w=new Map([...b.wyn,...a.wyn].map(x=>[x.typ+x.t,x])),wieksze=(x,y)=>Math.max(x,y),pierwsze=x=>x;
  return{...a,xp:Math.max(a.xp,b.xp),done:lacz(a.done,b.done,pierwsze),stat:lacz(a.stat,b.stat,(x,y)=>x[0]+x[1]>=y[0]+y[1]?x:y),wyn:[...w.values()].sort((x,y)=>x.t-y.t),
    lab:lacz(a.lab,b.lab,(x,y)=>({odp:{...y.odp,...x.odp},ok:{...y.ok,...x.ok}})),nau:lacz(a.nau,b.nau,wieksze),fis:lacz(a.fis,b.fis,wieksze),mis:{...b.mis,...a.mis},pod:a.pod.ile>=b.pod.ile?a.pod:b.pod,
    ang:{...b.ang,...a.ang},dni:lacz(a.dni,b.dni,wieksze),odz:{...b.odz,...a.odz},nagr:{...b.nagr,...a.nagr}};
}
const przez=async(b,s)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(s)).arrayBuffer());
async function kodPostepu(){
  const u=await przez(JSON.stringify({...S,egz:null}),new CompressionStream('gzip'));
  let t='';u.forEach(x=>t+=String.fromCharCode(x));return'KURS-'+btoa(t);
}
async function dolaczKod(kod){
  const t=atob(kod.replace(/\s/g,'').replace(/^[A-Z]+-/i,'')),u=await przez(Uint8Array.from(t,c=>c.charCodeAt(0)),new DecompressionStream('gzip'));
  S=scal(S,czysty(JSON.parse(new TextDecoder().decode(u))));zapisz();licznik();
}
const przenosHtml=()=>`<section class="przenos"><h2>Nauka na innym urządzeniu</h2><p>${WSIECI?'Postęp zapisuje się w tej przeglądarce. Żeby mieć go też gdzie indziej, skopiuj kod i wklej go na drugim urządzeniu.':'Tu postęp zapisuje się na twoim koncie Claude. Kod przeniesie go do kursu otwartego pod zwykłym adresem.'} Oba postępy się połączą.</p>
  <div class="kol"><div><h3>Z tego urządzenia</h3><button id="pk">Kopiuj kod postępu</button><textarea id="pkod" readonly hidden aria-label="Kod postępu"></textarea></div>
  <div><h3>Na to urządzenie</h3><label for="pw2">Kod z innego urządzenia</label><textarea id="pw2" spellcheck="false" autocapitalize="off"></textarea><button id="pd">Dołącz postęp</button></div></div><p id="pinf" role="status"></p></section>`;
function przenosPodlacz(){
  const inf=t=>$('#pinf').textContent=t;
  $('#pk').onclick=async()=>{const k=await kodPostepu(),p=$('#pkod');try{await navigator.clipboard.writeText(k);inf('Kod skopiowany. Wklej go w tym samym miejscu na drugim urządzeniu.')}catch{p.value=k;p.hidden=false;p.focus();p.select();inf('Zaznacz cały kod i skopiuj go ręcznie.')}};
  $('#pd').onclick=async()=>{const k=$('#pw2').value.trim();if(!k){inf('Najpierw wklej kod.');return}
    try{await dolaczKod(k)}catch(e){console.warn('kod',e);inf('Ten kod jest niepełny albo uszkodzony. Skopiuj go jeszcze raz w całości.');return}
    pokaz();scrollTo(0,0);dymek(`<b>Postęp dołączony</b><br>Masz teraz ${S.xp} punktów.`)};
}

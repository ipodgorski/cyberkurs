'use strict';
{
const ip=n=>[24,16,8,0].map(b=>n>>>b&255).join('.');
const los=(a,b)=>a+(Math.random()*(b-a+1)|0);
let z;
function nowe(poz){
  const p=poz==='l'?los(24,30):poz==='s'?los(17,30):los(9,30);
  const baza=[[192,168],[172,los(16,31)],[10,los(0,255)]][los(0,2)];
  const a=((baza[0]<<24)|(baza[1]<<16)|(los(0,255)<<8)|los(1,254))>>>0;
  const m=(0xffffffff<<(32-p))>>>0,s=(a&m)>>>0,b=(s|~m)>>>0;
  return{a,p,m,s,b,ile:2**(32-p)-2};
}
function wyjasnij(z){
  const o=Math.min(3,Math.floor(z.p/8)),mo=z.m>>>(24-8*o)&255,sk=256-mo,wa=z.a>>>(24-8*o)&255,od=z.s>>>(24-8*o)&255,nr=['pierwszym','drugim','trzecim','czwartym'][o];
  return `<ol class="kroki"><li><div>Maska /${z.p} to <b>${ip(z.m)}</b>. Oktet, w którym kończy się sieć, jest ${nr}.</div></li>
  <li><div>Skok: 256 − ${mo} = <b>${sk}</b>. Podsieci w ${nr} oktecie zaczynają się co ${sk}.</div></li>
  <li><div>Wartość ${wa} leży między ${od} a ${od+sk}. Adres sieci: <b>${ip(z.s)}</b>.</div></li>
  <li><div>Następna sieć zaczyna się od ${od+sk} w tym oktecie, więc ostatni adres przed nią to broadcast: <b>${ip(z.b)}</b>.</div></li>
  <li><div>Bitów hosta: 32 − ${z.p} = ${32-z.p}. Hostów: 2<sup>${32-z.p}</sup> − 2 = <b>${z.ile}</b>, od ${ip(z.s+1)} do ${ip(z.b-1)}.</div></li></ol>`;
}
WIDOKI.podsieci=()=>{
  main.innerHTML=`<h1>Trener podsieci</h1><p>Policz na kartce, wpisz wynik i sprawdź. Pod wynikiem jest rozwiązanie krok po kroku. Teoria: <a href="#lekcja-adresacja-ipv4">Adres IPv4 i maska podsieci</a>.</p>
  <div class="rzad"><label for="poziom">Poziom</label><select id="poziom" style="width:auto"><option value="l">Łatwy: /24 do /30</option><option value="s">Średni: /17 do /30</option><option value="t">Trudny: /9 do /30</option></select></div>
  <div class="plansza"><p class="dim" style="margin:0">Adres hosta</p><p class="mono" id="adr" style="font-size:clamp(25px,5vw,42px);margin:0 0 18px"></p>
  <div class="kol">${[['s','Adres sieci'],['b','Adres rozgłoszeniowy'],['m','Maska dziesiętnie'],['h','Liczba hostów']].map(([k,n])=>`<label>${n}<input class="mono" id="p-${k}" autocomplete="off" inputmode="decimal"></label>`).join('')}</div>
  <div class="rzad"><button class="gl" id="spr">Sprawdź</button><button id="nowe">Nowe zadanie</button><span id="lp" class="dim"></span></div></div><div id="roz" aria-live="polite"></div>`;
  let spr=false;
  const licz=()=>$('#lp').textContent=S.pod.ile?`Bezbłędnie: ${S.pod.ok} z ${S.pod.ile}`:'';
  const n=()=>{z=nowe($('#poziom').value);spr=false;$('#adr').textContent=ip(z.a)+' /'+z.p;$('#roz').innerHTML='';['s','b','m','h'].forEach(k=>{const e=$('#p-'+k);e.value='';e.style.borderColor=''});licz()};
  $('#nowe').onclick=n;$('#poziom').onchange=n;
  $('#spr').onclick=()=>{
    const d={s:ip(z.s),b:ip(z.b),m:ip(z.m),h:String(z.ile)};let ok=0;
    for(const k in d){const e=$('#p-'+k),t=e.value.replace(/\s/g,'')===d[k];ok+=t;e.style.borderColor=t?'var(--ok)':'var(--red)'}
    if(!spr){S.pod.ile++;if(ok===4){S.pod.ok++;punkty(20);dymek('<b>Bezbłędnie</b><br>+20 punktów')}zapisz();odznaki();spr=true;licz()}
    $('#roz').innerHTML=`<h2>${ok===4?'Wszystko dobrze':`Dobrze: ${ok} z 4`}</h2>`+wyjasnij(z);
  };n();
};
}

'use strict';
// Interaktywne rysunki i mini-gry w lekcjach. WIDZ: l = lekcja, po = nagłówek, pod którym stoi, t = tytuł, f = funkcja rysująca.
const WIDZ=[];
const w=(l,po,t,f)=>WIDZ.push({l,po,t,f});
function wstawWidzety(id){
  const h=$$('#art h2');
  for(const z of WIDZ.filter(x=>x.l===id)){
    const n=h.findIndex(x=>x.textContent.startsWith(z.po));if(n<0)console.warn('brak nagłówka',id,z.po);
    const s=document.createElement('section');s.className='widz';s.style.setProperty('--k',KOLOR[id]);s.innerHTML=`<h3>${z.t}</h3><div></div>`;
    n>=0&&h[n+1]?h[n+1].before(s):$('#art').append(s);z.f(s.lastChild);
  }
}
const brawo=(id,el)=>{const n=nagroda('g-'+id,20);el.insertAdjacentHTML('beforeend',`<p class="brawo">${ik('ok',20)} Gotowe${n?', +20 punktów':''}.</p>`);odznaki()};
const guz=(l,akt)=>l.map(([k,n])=>`<button data-k="${k}" aria-pressed="${k===akt}">${n}</button>`).join('');

// ---- gry ogólne ----
function pary(el,id,p){
  const start=()=>{
    let wyb=null,ile=0;const wyc=tasuj(p).slice(0,7),L=tasuj(wyc),R=tasuj(wyc);
    el.innerHTML=`<p>Dobierz pary: kliknij po lewej, potem po prawej.</p><div class="pary"><div>${L.map(x=>`<button data-l="${esc(x[0])}">${esc(x[0])}</button>`).join('')}</div><div>${R.map(x=>`<button data-r="${esc(x[0])}">${esc(x[1])}</button>`).join('')}</div></div>`;
    const g=$('.pary',el);g.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
      if(b.dataset.l){$$('[data-l]',g).forEach(x=>x.classList.toggle('wyb',x===b));wyb=b;return}
      if(!wyb)return;
      if(b.dataset.r===wyb.dataset.l){[b,wyb].forEach(x=>{x.disabled=true;x.classList.remove('wyb');x.classList.add('para')});wyb=null;if(++ile===wyc.length){brawo(id,el);dalej()}}
      else{b.classList.add('drga');setTimeout(()=>b.classList.remove('drga'),420)}};
    const dalej=()=>{const b=document.createElement('button');b.textContent='Jeszcze raz';b.onclick=start;el.append(b)};
  };start();
}
function kolejnosc(el,id,opis,kroki){
  const start=()=>{let n=0;el.innerHTML=`<p>${opis}</p><div class="kolej">${tasuj(kroki.map((k,i)=>[k,i])).map(([k,i])=>`<button data-i="${i}"><b></b><span>${esc(k)}</span></button>`).join('')}</div>`;
    const g=$('.kolej',el);g.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
      if(+b.dataset.i===n){b.disabled=true;b.classList.add('para');$('b',b).textContent=++n;b.style.order=n-100;if(n===kroki.length){brawo(id,el);const r=document.createElement('button');r.textContent='Jeszcze raz';r.onclick=start;el.append(r)}}
      else{b.classList.add('drga');setTimeout(()=>b.classList.remove('drga'),420)}}};start();
}
function kroki(el,lista,rys){
  let i=0;const p=()=>{el.innerHTML=`<div class="scena">${rys(i)}</div><p class="opis" aria-live="polite">${lista[i]}</p><div class="rzad"><button data-d="-1"${i?'':' disabled'}>Wstecz</button><button class="gl" data-d="1"${i<lista.length-1?'':' disabled'}>Dalej</button><span class="dim">Krok ${i+1} z ${lista.length}</span></div>`;
    $('.rzad',el).onclick=e=>{const d=e.target.dataset.d;if(d){i+=+d;p();($(`[data-d="${d}"]:enabled`,el)||$('[data-d]:enabled',el)).focus({preventScroll:true})}}};p();
}
const waski=()=>innerWidth<600;
const SVG=(w,h,t)=>`<svg viewBox="0 0 ${w} ${h}" role="img" style="max-width:${w}px">${t}</svg>`;
const pud=(x,y,sz,wy,t,k='var(--k)',ik2='#11143a')=>`<rect x="${x}" y="${y}" width="${sz}" height="${wy}" rx="10" fill="${k}"/><text x="${x+sz/2}" y="${y+wy/2+6}" text-anchor="middle" fill="${ik2}" font-weight="700">${t}</text>`;
const strz=(x1,y,x2,t,k='var(--ink)')=>{const s=x2>x1?1:-1;return `<path d="M${x1} ${y}H${x2-s*4}" stroke="${k}" stroke-width="4"/><path d="M${x2} ${y}l${-s*14} -9v18Z" fill="${k}"/><text x="${(x1+x2)/2}" y="${y-12}" text-anchor="middle" fill="${k}" font-weight="700">${t}</text>`};

// ---- lekcje ----
w('jak-sie-uczyc','Trzy części','Policz, czy to wystarczy',el=>{
  const c=[['Teoria',40,25,28],['Angielski',40,21,24],['Praktyka',30,20,18]];
  el.innerHTML=`<p>Przesuń suwaki i zobacz, dlaczego sama suma nie wystarcza.</p>${c.map(([n,m,,v],i)=>`<label class="suw">${n}<input type="range" id="sm${i}" min="0" max="${m}" value="${v}"><output></output></label>`).join('')}<p class="opis" aria-live="polite"></p>`;
  const l=()=>{const v=c.map((_,i)=>+$('#sm'+i).value);let s=0;v.forEach((x,i)=>{s+=x;const o=$$('output',el)[i];o.textContent=`${x} / próg ${c[i][2]}`;o.style.color=x>=c[i][2]?'':'var(--red)'});const z=c.filter((x,i)=>v[i]<x[2]).map(x=>x[0].toLowerCase());$('.opis',el).innerHTML=`Razem <b>${s}</b> punktów. ${z.length?`<b>Wynik negatywny</b>: brakuje progu z części: ${z.join(', ')}${s>=66?', mimo że suma przekracza 66':''}.`:'<b>Wynik pozytywny.</b>'}`};
  el.oninput=l;l();
});
w('podstawy-komputera','Bity, bajty','Przełączniki bitów',el=>{
  let b=[1,1,0,0,0,0,0,0];const r=()=>{const n=b.reduce((a,x)=>a*2+x,0);el.innerHTML=`<p>Kliknij bit, aby go przełączyć. Świecące wagi dodają się do wyniku.</p><div class="bity">${b.map((x,i)=>`<button data-i="${i}" aria-pressed="${!!x}" aria-label="Bit o wadze ${128>>i}"><b>${x}</b><small>${128>>i}</small></button>`).join('')}</div><p class="opis">${b.map((x,i)=>x?128>>i:0).filter(Boolean).join(' + ')||'0'} = <b class="duzy">${n}</b> dziesiętnie, <b class="duzy">${n.toString(16).toUpperCase().padStart(2,'0')}</b> szesnastkowo</p>`};
  el.onclick=e=>{const i=e.target.closest('[data-i]')?.dataset.i;if(i!=null){b[i]^=1;r();$$('[data-i]',el)[i].focus()}};r();
});
w('podstawy-komputera','RAID','Zepsuj dysk',el=>{
  const T={0:[['A1','A3','A5'],['A2','A4','A6']],1:[['A1','A2','A3'],['A1','A2','A3']],5:[['A1','B1','PC'],['A2','PB','C1'],['PA','B2','C2']],6:[['A1','B1','PC'],['A2','PB','QC'],['PA','QB','C1'],['QA','B2','C2']]},MAX={0:0,1:1,5:1,6:2};let r='1',z=new Set;
  const p=()=>{const d=T[r],ok=z.size<=MAX[r];el.innerHTML=`<p>Wybierz macierz i klikaj dyski, żeby je zepsuć. P i Q to parzystość.</p><div class="rzad" data-g>${guz(Object.keys(T).map(k=>[k,'RAID '+k]),r)}</div><div class="dyski">${d.map((x,i)=>`<button data-d="${i}" class="${z.has(i)?'padl':''}" aria-label="Dysk ${i+1}${z.has(i)?', zepsuty':''}">${x.map(y=>`<i class="${/[PQ]/.test(y)?'par':''}">${y}</i>`).join('')}<small>dysk ${i+1}</small></button>`).join('')}</div><p class="opis" aria-live="polite">${!z.size?'Wszystkie dyski działają.':ok?`<b>Dane bezpieczne.</b> RAID ${r} wytrzymuje awarię: ${MAX[r]}.`:`<b style="color:var(--red)">Dane stracone.</b> RAID ${r} ${MAX[r]?`wytrzymuje tylko: ${MAX[r]}.`:'nie ma żadnej ochrony.'}`}</p>`};
  el.onclick=e=>{const k=e.target.closest('[data-k]'),d=e.target.closest('[data-d]');if(k){r=k.dataset.k;z=new Set;p()}else if(d){const i=+d.dataset.d;z.has(i)?z.delete(i):z.add(i);p()}};p();
});
w('tcp-ip','TCP a UDP','Nawiązanie połączenia TCP',el=>kroki(el,['Klient chce wejść na stronę. Serwer nasłuchuje na porcie 443.','<b>SYN</b>: „Chcę rozmawiać. Zaczynam numerować od 100”.','<b>SYN, ACK</b>: „Zgoda, dostałem 100. Ja zaczynam od 300”.','<b>ACK</b>: „Dostałem 300. Zaczynamy”. Połączenie działa.','Dopiero teraz płyną dane. Każda porcja jest potwierdzana.'],i=>{const W=waski()?400:620,a=75,b=W-75;return SVG(W,250,pud(0,20,130,60,'Klient')+pud(W-130,20,130,60,'Serwer')+`<path d="M65 80V240M${W-65} 80V240" stroke="var(--dim)" stroke-width="3" stroke-dasharray="6 6"/>`+(i>0?strz(a,118,b,'SYN'):'')+(i>1?strz(b,158,a,'SYN, ACK'):'')+(i>2?strz(a,198,b,'ACK'):'')+(i>3?strz(a,238,b,'dane','var(--blue)'):''))}));
w('tcp-ip','Porty','Pary: port i usługa',el=>pary(el,'porty',[['21','FTP'],['22','SSH'],['23','Telnet'],['25','SMTP'],['53','DNS'],['80','HTTP'],['110','POP3'],['143','IMAP'],['443','HTTPS'],['445','SMB'],['3306','MySQL'],['3389','RDP']]));
w('adresacja-ipv4','Z czego','Przesuń granicę sieci',el=>{
  el.innerHTML='<label class="suw">Prefiks<input type="range" id="prf" min="8" max="30" value="26"><output></output></label><div class="b32"></div><p class="opis" aria-live="polite"></p>';
  const a=[192,168,10,77],l=()=>{const p=+$('#prf').value,b=a.map(x=>x.toString(2).padStart(8,'0'));$('output',el).textContent='/'+p;$('.b32',el).innerHTML=b.map((o,i)=>`<div><span>${[...o].map((x,j)=>`<i class="${i*8+j<p?'sie':'hos'}">${x}</i>`).join('')}</span><small>${a[i]}</small></div>`).join('');const m=(0xffffffff<<32-p)>>>0,s=((a[0]<<24|a[1]<<16|a[2]<<8|a[3])&m)>>>0,ip=n=>[24,16,8,0].map(k=>n>>>k&255).join('.');$('.opis',el).innerHTML=`<b class="kl sie">sieć: ${p} bitów</b> <b class="kl hos">host: ${32-p} bitów</b><br>Maska ${ip(m)}, adres sieci <b>${ip(s)}</b>, miejsca dla <b>${(2**(32-p)-2).toLocaleString('pl-PL')}</b> urządzeń.`};
  el.oninput=l;l();
});
w('ipv6-routing','Jak działa routing','Którędy pójdzie pakiet?',el=>{
  const T=[['0.0.0.0',0,'Operator'],['10.0.0.0',8,'Router A'],['10.5.0.0',16,'Router B'],['10.5.3.0',24,'Router C']],n=s=>s.split('.').reduce((a,x)=>a*256+ +x,0),C=['10.5.3.7','10.5.9.1','10.80.1.1','8.8.8.8'];
  const r=c=>{const t=T.map(([s,p])=>p===0||Math.floor(n(c)/2**(32-p))===Math.floor(n(s)/2**(32-p))),w2=t.lastIndexOf(true);el.innerHTML=`<p>Wybierz adres docelowy. Router szuka najdłuższego pasującego prefiksu.</p><div class="rzad">${guz(C.map(x=>[x,x]),c)}</div><div class="trasy">${T.map(([s,p,d],i)=>`<div class="${i===w2?'wyg':t[i]?'pas':''}"><span class="mono">${s}/${p}</span><b>${d}</b><small>${i===w2?'wygrywa':t[i]?'pasuje':'nie pasuje'}</small></div>`).join('')}</div>`};
  el.onclick=e=>{const k=e.target.dataset.k;if(k)r(k)};r(C[0]);
});
w('domeny-whois','Budowa nazwy','Kto jest właścicielem tej strony?',el=>{
  const Z=[['bank.pl.logowanie-24.com',2],['poczta.firma.com.pl',1,3],['allegro.pl-odbior.info',1],['www.gov.pl',1,3],['secure.moj-bank.pl',1],['inpost.paczka.dostawa-pl.net',2]];let i=0,d=0;
  const r=()=>{const [a,ok,ile=2]=Z[i],c=a.split('.');el.innerHTML=`<p>Kliknij człon, który ktoś <b>wykupił</b>. Zadanie ${i+1} z ${Z.length}.</p><div class="czlony">${c.map((x,k)=>`<button data-c="${k}">${x}</button>`).join('<b>.</b>')}</div><p class="opis" aria-live="polite"></p>`;
   $('.czlony',el).onclick=e=>{const k=e.target.dataset.c;if(k==null)return;const t=+k===ok;d+=t;$$('.czlony button',el).forEach((b,j)=>{b.disabled=true;if(j>=ok)b.classList.add('para')});if(!t)e.target.classList.add('drga');$('.opis',el).innerHTML=`${t?'<b>Dobrze.</b>':'<b>Nie.</b>'} Domena to <b>${c.slice(ok).join('.')}</b>. ${ok?`Wszystko przed nią (${c.slice(0,ok).join('.')}) właściciel dopisał dowolnie.`:''} <button class="gl">${i+1<Z.length?'Następna':'Koniec'}</button>`;$('.opis button',el).onclick=()=>{if(++i<Z.length)r();else{el.innerHTML=`<p class="opis">Wynik: <b>${d} z ${Z.length}</b>.</p>`;if(d===Z.length)brawo('domeny',el);const b=document.createElement('button');b.textContent='Jeszcze raz';b.onclick=()=>{i=d=0;r()};el.append(b)}}}};r();
});
w('domeny-whois','DNS','Droga zapytania DNS',el=>kroki(el,['Wpisujesz <b>www.przyklad.pl</b>. Komputer nie zna adresu IP, pyta więc resolver.','Resolver pyta serwer główny (root). Odpowiedź: „Nie wiem, ale .pl prowadzi NASK”.','Resolver pyta serwer domeny .pl. Odpowiedź: „Zapytaj serwer DNS domeny przyklad.pl”.','Resolver pyta serwer autorytatywny i dostaje rekord A z adresem IP.','Komputer dostaje adres i zapamiętuje go na czas TTL. Teraz łączy się ze stroną.'],i=>{const m=waski(),W=m?400:620,[kx,ky,rx,ry,sx]=m?[0,10,0,210,250]:[0,110,230,110,470],kr=d=>`<path d="${d}" stroke="var(--blue)" stroke-width="5" stroke-dasharray="9 7"/>`;
  return SVG(W,280,pud(kx,ky,130,60,'Komputer')+pud(rx,ry,130,60,'Resolver','var(--ink)','var(--bg)')+[['root',10],['serwer .pl',110],['przyklad.pl',210]].map(([t,y],k)=>pud(sx,y,150,60,t,i===k+1?'var(--k)':'var(--bg)',i===k+1?'#11143a':'var(--ink)')+(i===k+1?kr(`M${rx+134} ${ry+30}L${sx-4} ${y+30}`):'')).join('')+(i===0||i===4?kr(m?'M65 74V206':'M134 140H226'):'')+(i===4?`<text x="${m?80:65}" y="${m?145:205}" text-anchor="${m?'start':'middle'}" fill="var(--blue)" font-weight="700">203.0.113.5</text>`:''))}));
w('telekomunikacja','Numery','Zmień kartę albo telefon',el=>{
  const los=n=>[...Array(n)].map(()=>Math.random()*10|0).join(''),nSim=()=>({IMSI:'26001'+los(10),ICCID:'8948'+los(15),MSISDN:'48 555 '+los(3)+' '+los(3)});let im='35'+los(13),s=nSim(),zm=[];
  const r=()=>{el.innerHTML=`<p>Sprawca próbuje zniknąć. Co zostaje po każdej zmianie?</p><div class="rzad"><button data-z="sim">Włóż nową kartę SIM</button><button data-z="tel">Kup nowy telefon</button></div><div class="numery">${[['IMEI',im,'telefon'],['IMSI',s.IMSI,'karta SIM'],['ICCID',s.ICCID,'karta SIM'],['MSISDN',s.MSISDN,'umowa z operatorem']].map(([a,b,c])=>`<div class="${zm.includes(a)?'zmien':''}"><b>${a}</b><span class="mono">${b}</span><small>${c}</small></div>`).join('')}</div><p class="opis" aria-live="polite">${!zm.length?'':zm[0]==='IMEI'?'Zmienił się tylko <b>IMEI</b>. Karta nadal zdradza abonenta.':'<b>IMEI został ten sam</b>. Operator widzi, że nowa karta działa w tym samym telefonie.'}</p>`};
  el.onclick=e=>{const z=e.target.dataset.z;if(z==='sim'){s=nSim();zm=['IMSI','ICCID','MSISDN'];r()}if(z==='tel'){im='35'+los(13);zm=['IMEI'];r()}};r();
});
w('zarzadzanie-siecia','Diagnoza','Gdzie jest awaria?',el=>{
  const K=['Interfejs jest UP','Komputer ma adres IP','Brama odpowiada na ping','1.1.1.1 odpowiada na ping','dig zwraca adres','Strona się otwiera'],P=['Kabel lub karta sieciowa','DHCP','Router lub sieć lokalna','Łącze operatora','DNS','Serwer strony'];let n,d=0,ile=0;
  const r=()=>{let m;do m=Math.random()*6|0;while(m===n);n=m;el.innerHTML=`<p>Zobacz wyniki testów i wskaż winnego. Trafione z rzędu: <b>${d}</b> z 4.</p><div class="diag">${K.map((k,i)=>`<div class="${i<n?'tak':i===n?'nie':'czek'}"><b>${i<n?'OK':i===n?'BŁĄD':'?'}</b>${k}</div>`).join('')}</div><div class="rzad">${tasuj(P.map((p,i)=>[i,p])).map(([i,p])=>`<button data-p="${i}">${p}</button>`).join('')}</div><p class="opis" aria-live="polite"></p>`};
  el.onclick=e=>{if(e.target.dataset.dalej){r();return}const p=e.target.dataset.p;if(p==null)return;const ok=+p===n;d=ok?d+1:0;$$('[data-p]',el).forEach(b=>{b.disabled=true;if(+b.dataset.p===n)b.classList.add('para')});$('.opis',el).innerHTML=`<b>${ok?'Tak.':'Nie.'}</b> Pierwszy test, który zawodzi, wskazuje: ${P[n]}. <button class="gl" data-dalej="1">Następna awaria</button>`;if(d===4){brawo('diagnoza',el);d=0}};r();
});
w('anonimizacja','Jak działa Tor','Kliknij węzeł i zobacz, co wie',el=>{
  const W=[['Użytkownik','Zna całą drogę, bo sam ją wybrał. Szyfruje dane trzema warstwami.'],['Wejściowy','Zna <b>adres IP użytkownika</b>. Nie wie, dokąd idą dane.'],['Pośredni','Zna tylko dwóch sąsiadów. Nie wie, kto pyta ani o co.'],['Wyjściowy','Wie, <b>dokąd</b> trafia ruch, i widzi treść, jeśli strona nie używa HTTPS. Nie wie, kto pyta.'],['Strona','Widzi adres węzła wyjściowego. Ten adres trafia do logów.']],WA=['3 warstwy','2 warstwy','1 warstwa','bez warstw Tora'];
  const r=i=>{el.innerHTML=`<div class="tor2">${W.map(([n],k)=>`<button data-i="${k}" aria-pressed="${k===i}">${ik(['telefony','klucz','siec','klucz','domeny-whois'][k],30)}<span>${n}</span></button>${k<4?`<i><small>${WA[k]}</small></i>`:''}`).join('')}</div><p class="opis" aria-live="polite">${W[i][1]}</p>`};
  el.onclick=e=>{const b=e.target.closest('[data-i]');if(b)r(+b.dataset.i)};r(1);
});
w('osint','Operatory','Zbuduj zapytanie',el=>{
  el.innerHTML=`<p>Wypełnij pola, a zapytanie złoży się samo.</p><div class="kol">${[['f','Dokładna fraza','Jan Przykładowy'],['s','Tylko domena','gov.pl'],['t','Typ pliku','pdf'],['m','Bez słowa','praca'],['a','Od daty','2026-01-01']].map(([k,n,v])=>`<label>${n}<input id="o-${k}" value="${v}" autocomplete="off"></label>`).join('')}</div><p class="opis mono" id="o-w"></p><div class="rzad"><button>Kopiuj zapytanie</button></div>`;
  const l=()=>{const v=k=>$('#o-'+k).value.trim();$('#o-w').textContent=[v('f')&&`"${v('f')}"`,v('s')&&'site:'+v('s'),v('t')&&'filetype:'+v('t'),v('m')&&'-'+v('m'),v('a')&&'after:'+v('a')].filter(Boolean).join(' ')||'(puste)'};el.oninput=l;l();
  $('button',el).onclick=async e=>{try{await navigator.clipboard.writeText($('#o-w').textContent);e.target.textContent='Skopiowano'}catch{e.target.textContent='Zaznacz ręcznie'}};
});
w('metadane','Trzy miejsca','Pary: pierwsze bajty i typ pliku',el=>pary(el,'magic',[['FF D8 FF','JPEG'],['89 50 4E 47','PNG'],['25 50 44 46','PDF'],['50 4B 03 04','ZIP lub DOCX'],['4D 5A','program Windows'],['7F 45 4C 46','program Linux'],['47 49 46 38','GIF'],['52 61 72 21','RAR']]));
w('metadane','Od GPS','Przelicznik współrzędnych',el=>{
  el.innerHTML=`<div class="kol trzy">${[['d','Stopnie',53],['m','Minuty',0],['s','Sekundy',33.48]].map(([k,n,v])=>`<label>${n}<input id="g-${k}" inputmode="decimal" value="${v}"></label>`).join('')}</div><p class="opis" id="g-w"></p>`;
  const l=()=>{const [d,m,s]=['d','m','s'].map(k=>parseFloat($('#g-'+k).value.replace(',','.'))||0);$('#g-w').innerHTML=`${d} + ${m}/60 + ${String(s).replace('.',',')}/3600 = <b class="duzy">${(d+m/60+s/3600).toFixed(5).replace('.',',')}</b>`};el.oninput=l;l();
});
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
w('szyfrowanie','Funkcje skrótu','Efekt lawiny',el=>{
  el.innerHTML='<p>Zmień jedną literę po prawej. Na czerwono: znaki hasha, które się różnią.</p><div class="kol"><label>Tekst pierwszy<input id="h-a" value="Przelew 100 zł"></label><label>Tekst drugi<input id="h-b" value="Przelew 900 zł"></label></div><div class="hash mono" id="h-w" aria-live="polite"></div>';
  let nr=0;const l=async()=>{const n=++nr,[a,b]=await Promise.all(['a','b'].map(k=>sha($('#h-'+k).value)));if(n!==nr||!$('#h-w'))return;let r=0;const x=[...b].map((c,i)=>c===a[i]?c:(r++,`<b>${c}</b>`)).join('');$('#h-w').innerHTML=`<p>${a}</p><p>${x}</p><p class="opis">${r?`Różni się ${r} z 64 znaków.`:'Teksty są identyczne, więc hashe też.'}</p>`};el.oninput=l;l();
});
w('szyfrowanie','Szyfrowanie symetryczne','Który klucz?',el=>{
  const Q=[['Wysyłasz Ani tajną wiadomość.','Publiczny Ani'],['Ania odczytuje wiadomość od ciebie.','Prywatny Ani'],['Podpisujesz raport.','Twój prywatny'],['Ania sprawdza twój podpis.','Twój publiczny']],O=['Publiczny Ani','Prywatny Ani','Twój publiczny','Twój prywatny'];let i=0,d=0;
  const r=()=>{el.innerHTML=`<p class="opis"><b>${Q[i][0]}</b> Którego klucza użyć?</p><div class="rzad">${O.map(o=>`<button data-o="${o}">${ik('klucz',18)} ${o}</button>`).join('')}</div><p aria-live="polite" class="od"></p>`};
  el.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.n){if(++i<Q.length)r();else{el.innerHTML=`<p class="opis">Wynik: <b>${d} z ${Q.length}</b>.</p>`;if(d===Q.length)brawo('klucze',el);el.insertAdjacentHTML('beforeend','<button data-od="1">Jeszcze raz</button>')}return}if(b.dataset.od){i=d=0;r();return}if(b.dataset.o){const ok=b.dataset.o===Q[i][1];d+=ok;$$('[data-o]',el).forEach(x=>{x.disabled=true;if(x.dataset.o===Q[i][1])x.classList.add('para')});$('.od',el).innerHTML=`<b>${ok?'Dobrze.':'Nie.'}</b> ${Q[i][1]}. <button class="gl" data-n="1">Dalej</button>`}};r();
});
w('oszustwa','Jak zbadać','Znajdź 6 śladów oszustwa',el=>{
  const Z={from:'Nadawca podaje się za firmę kurierską, ale to tylko napis. Domena w Return-Path jest inna.',reply:'Odpowiedź trafi na zupełnie inny adres niż nadawca.',spf:'SPF i DMARC zakończone błędem: serwer nie miał prawa wysyłać poczty tej domeny.',czas:'Presja czasu. Masz działać, zanim pomyślisz.',link:'Tekst linku pokazuje jedną domenę, a prowadzi do innej: doplaty24.example.',zal:'Podwójne rozszerzenie. To program, a nie dokument PDF.'};let zn=new Set;
  const m=(k,t)=>`<button data-z="${k}">${t}</button>`;
  el.innerHTML=`<p>Klikaj podejrzane miejsca w wiadomości.</p><div class="mail"><p><small>Od</small> <button data-z="from">Szybka Paczka &lt;info@szybka-paczka.example&gt;</button></p><p><small>Return-Path</small> bounce@mailer.doplaty24.example</p><p><small>Reply-To</small> ${m('reply','biuro.doplaty@skrzynka.example')}</p><p><small>Do</small> <button data-n="1">jan.nowak@poczta.example</button></p><p><small>Wynik</small> ${m('spf','spf=fail; dmarc=fail')}</p><hr><p><button data-n="1">Dzień dobry,</button></p><p>Twoja paczka została wstrzymana. ${m('czas','Masz 2 godziny')}, inaczej wróci do nadawcy.</p><p>${m('link','https://szybka-paczka.example/doplata<br><small>prowadzi do: http://szybka-paczka.example.doplaty24.example/p</small>')}</p><p>Załącznik: ${m('zal','potwierdzenie.pdf.exe')}</p></div><p class="opis" aria-live="polite">Znalezione: <b>0 z 6</b></p>`;
  $('.mail',el).onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.z;if(!k){$('.opis',el).innerHTML=`To akurat nic podejrzanego. Znalezione: <b>${zn.size} z 6</b>`;return}const n=!zn.has(k);zn.add(k);b.classList.add('slad');$('.opis',el).innerHTML=`${Z[k]} Znalezione: <b>${zn.size} z 6</b>`;if(n&&zn.size===6)brawo('mail',el)};
});
w('oszustwa','Złośliwe','Pary: malware i cecha',el=>pary(el,'malware',[['Robak','rozprzestrzenia się sam'],['Trojan','udaje pożyteczny program'],['Ransomware','szyfruje i żąda okupu'],['Keylogger','zapisuje klawisze'],['Rootkit','ukrywa się w systemie'],['Infostealer','kradnie zapisane hasła'],['Botnet','sieć przejętych komputerów'],['Cryptominer','kopie na cudzym sprzęcie']]));
w('kryptowaluty','Blockchain','Spróbuj oszukać blockchain',el=>{
  let B=[{t:'Ola płaci Janowi 1 BTC',n:0},{t:'Jan płaci Ewie 0,5 BTC',n:0},{t:'Ewa płaci Adamowi 0,2 BTC',n:0}],H=[];let zab=false,ust=null;
  const h=(b,p)=>sha(p+b.t+b.n),kop=async i=>{const p=i?H[i-1]:'0'.repeat(64);let x,k=0;do{B[i].n=k++;x=await h(B[i],p)}while(!x.startsWith('00'));H[i]=x};
  el.innerHTML=`<p>Każdy blok zawiera hash poprzedniego. Poprawny hash zaczyna się tu od dwóch zer. Zmień kwotę w bloku 1.</p><div class="bloki">${B.map((b,i)=>`<div><b>Blok ${i+1}</b><label><span class="vh">Treść bloku ${i+1}</span><textarea id="bl${i}" rows="2">${b.t}</textarea></label><small>poprzedni</small><code class="pp"></code><small>hash</small><code class="hh"></code><button data-m="${i}">Wykop ponownie</button></div>`).join('')}</div><p class="opis" aria-live="polite"></p>`;
  const r=async()=>{const s=B.map((b,i)=>i?null:'0'.repeat(64));let ok=true;const D=$$('.bloki>div',el);for(let i=0;i<3;i++){const p=i?H[i-1]:s[0];H[i]=await h(B[i],p);const d=H[i].startsWith('00');ok=ok&&d;if(!D[i])return;D[i].className=d?'':'zerw';$('.pp',D[i]).textContent=p.slice(0,12)+'…';$('.hh',D[i]).textContent=H[i].slice(0,12)+'…'}$('.opis',el).innerHTML=ok?(ust?'<b>Łańcuch znów pasuje</b>, ale trzeba było przeliczyć każdy kolejny blok. W prawdziwej sieci w tym czasie wszyscy dopisują dalej i nikt nie przyjmie twojej wersji.':'<b>Łańcuch jest poprawny.</b>'):'<b style="color:var(--red)">Łańcuch zerwany.</b> Jedna zmiana psuje ten blok i wszystkie następne. Kop je po kolei od lewej.';if(!ok)ust=1;else if(ust&&!$('.brawo',el))brawo('blok',el)};
  (async()=>{for(let i=0;i<3;i++)await kop(i);await r()})();
  el.oninput=e=>{const i=+e.target.id.slice(2);B[i].t=e.target.value;r()};
  el.onclick=async e=>{const m=e.target.dataset.m;if(m==null||zab)return;zab=true;await kop(+m);await r();zab=false};
});
w('linux-podstawy','Łączenie komend','Potok krok po kroku',el=>{
  const D=['10.0.0.5 GET /','10.0.0.9 GET /admin','10.0.0.5 GET /cennik','10.0.0.9 POST /login','10.0.0.9 POST /login'],i1=D.map(x=>x.split(' ')[0]),s=[...i1].sort(),u=['      2 10.0.0.5','      3 10.0.0.9'],K=['cat access.log',"cut -d' ' -f1",'sort','uniq -c','sort -rn'],O=[D,i1,s,u,[...u].reverse()];
  kroki(el,['Mamy pięć wejść na stronę. Kto wchodził najczęściej?','<b>cut</b> zostawia tylko pierwszą kolumnę, czyli adres IP.','<b>sort</b> ustawia takie same adresy obok siebie.','<b>uniq -c</b> skleja powtórzenia i dopisuje liczbę.','<b>sort -rn</b> układa od największej liczby. Odpowiedź: 10.0.0.9.'],i=>`<pre>$ ${K.slice(0,i+1).map((k,j)=>j===i?`<b>${esc(k)}</b>`:esc(k)).join(' | ')}\n\n${O[i].join('\n')}</pre>`);
});
w('linux-uprawnienia','Odczytaj','Klikane uprawnienia',el=>{
  let p=[1,1,0,1,0,0,0,0,0],c=null;const N=['właściciel (u)','grupa (g)','pozostali (o)'],L='rwx';
  const r=()=>{const o=[0,3,6].map(i=>p[i]*4+p[i+1]*2+p[i+2]).join(''),z=p.map((x,i)=>x?L[i%3]:'-').join('');el.innerHTML=`<p>${c?`Ustaw uprawnienia <b class="duzy">${c}</b>.`:'Klikaj litery i patrz, jak zmienia się liczba.'}</p><div class="chm">${N.map((n,g)=>`<div><small>${n}</small><span>${[0,1,2].map(k=>`<button data-i="${g*3+k}" aria-pressed="${!!p[g*3+k]}">${L[k]}</button>`).join('')}</span><b>${o[g]}</b></div>`).join('')}</div><p class="opis"><span class="mono">-${z}</span> czyli <span class="mono">chmod <b>${o}</b> plik</span></p><div class="rzad"><button data-c="1">${c?'Inne zadanie':'Daj mi zadanie'}</button></div>`;if(c===o){brawo('chmod',el);c=null}};
  el.onclick=e=>{const i=e.target.dataset.i;if(i!=null){p[i]^=1;r();$(`[data-i="${i}"]`,el)?.focus()}else if(e.target.dataset.c){c=los1(['640','755','600','750','644','700','664'].filter(x=>x!==c));p=p.map(()=>0);r()}};r();
});
w('windows','Dziennik','Pary: numer zdarzenia i znaczenie',el=>pary(el,'zdarzenia',[['4624','udane logowanie'],['4625','nieudane logowanie'],['4634','wylogowanie'],['4720','utworzono konto'],['4732','dodano do grupy'],['7045','nowa usługa'],['1102','wyczyszczono dziennik']]));
w('telefony','Zabezpieczenie','Ułóż kroki',el=>kolejnosc(el,'telefon','Zabezpieczasz włączony telefon. Klikaj kroki we właściwej kolejności.',['Sfotografuj ekran i zapisz godzinę','Odetnij telefon od sieci','Podłącz zasilanie','Zapisz IMEI i model','Przekaż specjaliście bez zgadywania kodu']));
w('wirtualizacja','Kontenery','Maszyna wirtualna a kontener',el=>{
  const V={vm:[['Aplikacja','Aplikacja','Aplikacja'],['System + jądro','System + jądro','System + jądro'],['Hypervisor'],['Sprzęt']],kon:[['Aplikacja','Aplikacja','Aplikacja'],['Biblioteki','Biblioteki','Biblioteki'],['Docker'],['System hosta (jedno jądro)'],['Sprzęt']]},O={vm:'Każda maszyna ma <b>własne jądro</b>. Cięższa, ale lepiej odizolowana. Dobra do badania malware.',kon:'Kontenery <b>dzielą jądro hosta</b>. Startują w ułamek sekundy, ale izolacja jest słabsza.'};
  const r=k=>{el.innerHTML=`<div class="rzad">${guz([['vm','Maszyny wirtualne'],['kon','Kontenery']],k)}</div><div class="stos">${V[k].map((x,i)=>`<div class="${/jądro/.test(x[0])?'wyr':''}">${x.map(y=>`<span>${y}</span>`).join('')}</div>`).join('')}</div><p class="opis">${O[k]}</p>`};el.onclick=e=>{const k=e.target.dataset.k;if(k)r(k)};r('vm');
});
w('bazy-danych','SELECT','Zobacz, co zwróci JOIN',el=>{
  const K=[[1,'Ola'],[2,'Jan'],[3,'Ewa']],Z=[[1,'120 zł'],[1,'80 zł'],[3,'45 zł'],[9,'10 zł']];
  const F={INNER:()=>K.flatMap(k=>Z.filter(z=>z[0]===k[0]).map(z=>[k[1],z[1]])),LEFT:()=>K.flatMap(k=>{const z=Z.filter(z=>z[0]===k[0]);return z.length?z.map(x=>[k[1],x[1]]):[[k[1],null]]}),RIGHT:()=>Z.map(z=>[K.find(k=>k[0]===z[0])?.[1]??null,z[1]])},O={INNER:'Tylko pasujące pary. Jan nie ma zamówień, więc znika. Zamówienie klienta 9 też.',LEFT:'Wszyscy klienci. Jan zostaje, a w miejscu kwoty ma NULL.',RIGHT:'Wszystkie zamówienia. Klienta 9 nie ma w tabeli, więc imię to NULL.'};
  const tb=(n,h,w3)=>`<div><b>${n}</b><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${w3.map(x=>`<tr>${x.map(y=>`<td${y==null?' class="nul"':''}>${y??'NULL'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const r=k=>{el.innerHTML=`<div class="rzad">${guz(Object.keys(F).map(x=>[x,x+' JOIN']),k)}</div><div class="tabele">${tb('klienci',['id','imie'],K)}${tb('zamowienia',['klient_id','kwota'],Z)}${tb('wynik',['imie','kwota'],F[k]())}</div><p class="opis">${O[k]}</p>`};el.onclick=e=>{const k=e.target.dataset.k;if(k)r(k)};r('INNER');
});
w('programowanie','Python: przeczytaj','Uruchom pętlę w głowie',el=>{
  const L=['suma = 0','for x in [2, 5, 4]:','    if x > 3:','        suma = suma + x','print(suma)'],T=[[0,'–',0],[1,2,0],[2,2,0,'2 nie jest większe od 3, pomijamy dodawanie.'],[1,5,0],[2,5,0,'5 jest większe od 3.'],[3,5,5],[1,4,5],[2,4,5,'4 jest większe od 3.'],[3,4,9],[4,4,9,'Koniec listy. Program wypisuje <b>9</b>.']],D=['Zmienna suma dostaje wartość 0.','x przyjmuje kolejny element listy.','','Dodajemy x do sumy.',''];
  kroki(el,T.map(([l,x,s,o])=>`${o||D[l]} <span class="zmn">x = <b>${x}</b></span> <span class="zmn">suma = <b>${s}</b></span>`),i=>`<pre class="linie">${L.map((t,k)=>`<span class="${k===T[i][0]?'akt':''}">${esc(t)}</span>`).join('')}</pre>`);
});
w('informatyka-sledcza','Kolejność','Co zabezpieczysz najpierw?',el=>kolejnosc(el,'ulotnosc','Komputer jest włączony. Klikaj od danych najbardziej ulotnych do najtrwalszych.',['Rejestry i cache procesora','Pamięć RAM i połączenia','Pliki tymczasowe','Dysk','Logi na innych serwerach','Kopie zapasowe']));
w('prawo','Kodeks karny','Pary: artykuł i czyn',el=>pary(el,'prawo',[['art. 267','nielegalny dostęp do systemu'],['art. 268a','niszczenie danych'],['art. 269a','zakłócenie pracy sieci'],['art. 269b','sprzedaż narzędzi i haseł'],['art. 286','oszustwo wobec człowieka'],['art. 287','oszustwo komputerowe'],['art. 190a § 2','kradzież tożsamości']]));
w('angielski','Cztery typy','Pary: utarte połączenia',el=>pary(el,'kolokacje',[['commit','a crime'],['launch','an attack'],['seize','a device'],['gain','access'],['comply','with the law'],['carry out','an investigation'],['aware','of the risk'],['vulnerable','to attacks']]));
w('angielski-gramatyka','Stałe przyimki','Pary: słowo i przyimek',el=>pary(el,'przyimki',[['responsible','for'],['charged','with'],['accused','of'],['focus','on'],['different','from'],['result (doprowadzić do)','in'],['protected','by'],['assigned','to']]));
w('maszyna','Co i po co','Ułóż kolejność pracy',el=>kolejnosc(el,'maszyna','Zanim zaczniesz: klikaj od pierwszego do ostatniego kroku.',['Konto w Broadcom i pobranie VMware','Instalacja VMware w Windows','Pobranie Ubuntu i sprawdzenie sumy SHA-256','Nowa maszyna: pamięć, procesory, dysk, plik ISO','Instalacja Ubuntu','Skrypt maszyna.sh: programy i pliki','Wyłączenie maszyny i migawka']));
w('dalsze-etapy','Jak się przygotować','Próbna rozmowa',el=>{
  const Q=['Dlaczego chcesz pracować w cyberbezpieczeństwie?','Opowiedz o sytuacji, w której coś ci się nie udało. Czego cię nauczyła?','Jak radzisz sobie ze stresem i presją czasu?','Od czego zaczniesz, gdy ktoś zgłosi włamanie na serwer?','Przełożony wydaje polecenie, z którym się nie zgadzasz. Co robisz?','Jak zniesiesz pracę z drastycznymi materiałami?','Wyjaśnij komuś bez wiedzy technicznej, czym jest phishing.','Jaką masz mocną stronę, która przyda się w pracy śledczej?','Kolega z zespołu popełnia błąd przy zabezpieczaniu dowodu. Co robisz?','Gdzie widzisz siebie za pięć lat?'];let k=[],iv;
  const r=()=>{clearInterval(iv);if(!k.length)k=tasuj(Q);const q=k.pop();let s=90;el.innerHTML=`<p class="opis rozm">${sowa()}<b>${q}</b></p><p>Odpowiedz na głos. Schemat: sytuacja, zadanie, działanie, rezultat.</p><div class="rzad"><span class="czas">1:30</span><button class="gl">Następne pytanie</button></div>`;$('button',el).onclick=r;iv=setInterval(()=>{const c=$('.czas',el);if(!c?.isConnected){clearInterval(iv);return}s=Math.max(0,s-1);c.textContent=`${s/60|0}:${String(s%60).padStart(2,'0')}`;if(!s)clearInterval(iv)},1000)};
  el.innerHTML='<p>Losowe pytania i 90 sekund na odpowiedź.</p><button class="gl">Zacznij rozmowę</button>';$('button',el).onclick=r;
});

// Seria krótkich sytuacji z tym samym zestawem odpowiedzi.
function wybor(el,id,opis,O,Q){
  let k,i,d;const start=()=>{k=tasuj(Q);i=d=0;r()};
  const r=()=>{const [t]=k[i];el.innerHTML=`<p>${opis} ${i+1} z ${k.length}.</p><p class="opis"><b>${t}</b></p><div class="rzad">${O.map((o,n)=>`<button data-o="${n}">${o}</button>`).join('')}</div><p class="od" aria-live="polite"></p>`};
  el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.od){start();return}
    if(b.dataset.n){if(++i<k.length)r();else{el.innerHTML=`<p class="opis">Wynik: <b>${d} z ${k.length}</b>.</p>`;if(d===k.length)brawo(id,el);el.insertAdjacentHTML('beforeend','<button data-od="1">Jeszcze raz</button>')}return}
    if(b.dataset.o){const [,ok,w]=k[i],t=+b.dataset.o===ok;d+=t;$$('[data-o]',el).forEach(x=>{x.disabled=true;if(+x.dataset.o===ok)x.classList.add('para')});$('.od',el).innerHTML=`<b>${t?'Dobrze.':'Nie.'}</b> ${w} <button class="gl" data-n="1">Dalej</button>`}};
  start();
}
w('architektura','DRAM pod lupą','Ułóż odczyt z pamięci',el=>kolejnosc(el,'dram','Procesor chce odczytać jedną komórkę. Klikaj zdarzenia po kolei.',['Procesor wysyła adres do kontrolera pamięci','Na szynie pojawia się adres wiersza','RAS# zatwierdza wiersz','Na szynie pojawia się adres kolumny','CAS# zatwierdza kolumnę','Po czasie CL dane trafiają do procesora']));
w('architektura','Bramki logiczne','Włącz i wyłącz wejścia',el=>{
  let a=0,b=0;const wid=new Set,G=[['AND',(x,y)=>x&y],['OR',(x,y)=>x|y],['XOR',(x,y)=>x^y],['NAND',(x,y)=>1^(x&y)],['NOR',(x,y)=>1^(x|y)]];let gotowe=false;
  const r=()=>{wid.add(a*2+b);el.innerHTML=`<p>Klikaj wejścia A i B. Zobacz, które bramki dają 1. Sprawdź wszystkie cztery układy.</p><div class="bity bramki">${[['A',a],['B',b]].map(([n,v])=>`<button data-w="${n}" aria-pressed="${!!v}"><b>${v}</b><small>${n}</small></button>`).join('')}</div><div class="lampy">${G.map(([n,f])=>`<span class="${f(a,b)?'jest':''}"><b>${f(a,b)}</b>${n}</span>`).join('')}</div><p class="opis" aria-live="polite">Sprawdzone układy: <b>${wid.size} z 4</b></p>`;if(wid.size===4&&!gotowe){gotowe=true;brawo('bramki',el)}};
  el.onclick=e=>{const n=e.target.closest('[data-w]')?.dataset.w;if(!n)return;n==='A'?a^=1:b^=1;r();$(`[data-w="${n}"]`,el).focus()};r();
});
w('ataki-obrona','Siedem etapów','Ułóż przebieg ataku',el=>kolejnosc(el,'killchain','Firma straciła dane. Klikaj zdarzenia w kolejności, w jakiej zaszły.',['Sprawca zbiera adresy pracowników z LinkedIna','Przygotowuje dokument z makrem','Wysyła dokument e-mailem do księgowości','Pracownik otwiera plik i makro się uruchamia','Program dopisuje się do autostartu','Komputer zgłasza się do serwera C2','Sprawca kopiuje bazę klientów']));
w('ataki-obrona','Ataki na strony WWW','Pary: ślad w logach i atak',el=>pary(el,'www',[["id=1' OR 1=1",'SQL injection'],['<script>','XSS'],['../../etc/passwd','path traversal'],['?plik=a;whoami','wstrzyknięcie poleceń'],['/faktura?id=1002, 1003…','IDOR'],['?url=http://169.254.169.254','SSRF'],['POST /upload.php, GET /a.php?c=id','webshell']]));
w('ai-chmura-iot','Jak ocenić model','Precyzja i czułość',el=>{
  const P=[['tp','Słusznie zgłoszone',80],['fp','Fałszywe alarmy',20],['fn','Przeoczone oszustwa',40]];
  el.innerHTML=`<p>Przesuwaj i patrz, co psuje precyzję, a co czułość.</p>${P.map(([k,n,v])=>`<label class="suw">${n}<input type="range" id="m-${k}" min="0" max="100" value="${v}"><output></output></label>`).join('')}<p class="opis" aria-live="polite"></p>`;
  const l=()=>{const [t,f,n]=P.map(([k],i)=>{const v=+$('#m-'+k).value;$$('output',el)[i].textContent=v;return v}),pr=(a,b)=>b?`${a} / ${b} = <b class="duzy">${Math.round(a/b*100)}%</b>`:'<b>nie da się policzyć</b>';$('.opis',el).innerHTML=`Precyzja: ${pr(t,t+f)}<br>Czułość: ${pr(t,t+n)}`};el.oninput=l;l();
});
w('ai-chmura-iot','Chmura','Kto za to odpowiada?',el=>wybor(el,'chmura','Klient czy dostawca? Sytuacja',['Klient','Dostawca'],[['Maszyna wirtualna (IaaS) ma niezałatany system.',0,'W IaaS system operacyjny należy do klienta.'],['W serwerowni zepsuł się dysk.',1,'Sprzęt zawsze należy do dostawcy.'],['Magazyn plików ustawiono jako publiczny.',0,'Ustawienia dostępu są zawsze po stronie klienta.'],['Poczta w modelu SaaS wymaga aktualizacji serwera.',1,'W SaaS klient dostaje gotowy program.'],['Konto administratora nie ma MFA.',0,'Konta i hasła zawsze pilnuje klient.'],['W usłudze PaaS wyszła łatka systemu.',1,'W PaaS systemem zajmuje się dostawca, a klient tylko swoim kodem.']]));
w('czytanie-kodu','Rozpoznaj język','Pary: fragment i język',el=>pary(el,'jezyki',[['if [ -f "$1" ]; then … fi','Bash'],['def licz(x): return x+1','Python'],['Get-ChildItem | Where-Object','PowerShell'],["<?php echo $_GET['id']; ?>",'PHP'],["document.querySelector('p')",'JavaScript'],['#include <stdio.h>','C'],['public static void main','Java'],['Console.WriteLine("Hi");','C#'],["SELECT * FROM osoby WHERE id=1",'SQL'],['func main() { x := 1 }','Go']]));
w('slady-windows','Więcej artefaktów','Pary: ślad i to, o czym mówi',el=>pary(el,'artefakty',[['UserAssist','programy uruchamiane z pulpitu'],['Amcache','programy i ich SHA-1'],['SRUM','zużycie sieci przez programy'],['RecentDocs','ostatnie dokumenty'],['hiberfil.sys','RAM z chwili hibernacji'],['pagefile.sys','strony odłożone z RAM'],['VSS','starsze wersje plików'],['Thumbcache','miniatury skasowanych zdjęć'],['Zone.Identifier','skąd pobrano plik']]));
w('malware-ram','Volatility 3','Znajdź podejrzany proces',el=>{
  const D=[
   [[['System',4,0],['smss.exe',392,1],['wininit.exe',604,0],['services.exe',720,1],['svchost.exe',884,2],['lsass.exe',736,1],['explorer.exe',3320,0],['firefox.exe',5120,1],['svchost.exe',6012,1]],8,'svchost.exe powinien być dzieckiem services.exe. Tutaj uruchomił go pulpit użytkownika.'],
   [[['wininit.exe',604,0],['services.exe',720,1],['spoolsv.exe',2100,2],['lsass.exe',736,1],['explorer.exe',3320,0],['WINWORD.EXE',5932,1],['powershell.exe',6204,2],['notepad.exe',6980,1]],6,'Edytor tekstu nie ma powodu uruchamiać PowerShella. To typowy ślad makra.'],
   [[['wininit.exe',604,0],['services.exe',720,1],['svchost.exe',884,2],['lsass.exe',736,1],['winlogon.exe',612,0],['explorer.exe',3320,0],['lsass.exe',7044,1],['chrome.exe',5120,1]],6,'lsass.exe ma być dokładnie jeden, a rodzicem jest wininit.exe. Drugi udaje system.'],
   [[['wininit.exe',604,0],['services.exe',720,1],['svchost.exe',884,2],['svch0st.exe',4410,2],['svchost.exe',1012,2],['lsass.exe',736,1],['explorer.exe',3320,0]],3,'W nazwie svch0st.exe jest cyfra zero zamiast litery o.']];let i=0,d=0;
  const r=()=>{el.innerHTML=`<p>Wcięcie oznacza, kto kogo uruchomił. Kliknij proces, który tu nie pasuje. Drzewo ${i+1} z ${D.length}.</p><div class="drzewo">${D[i][0].map(([n,p,g],k)=>`<button data-p="${k}" style="--g:${g}"><span class="mono">${n}</span><small>PID ${p}</small></button>`).join('')}</div><p class="opis" aria-live="polite"></p>`};
  el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.dataset.od){i=d=0;r();return}
    if(b.dataset.n){if(++i<D.length)r();else{el.innerHTML=`<p class="opis">Wynik: <b>${d} z ${D.length}</b>.</p>`;if(d===D.length)brawo('drzewo',el);el.insertAdjacentHTML('beforeend','<button data-od="1">Jeszcze raz</button>')}return}
    if(b.dataset.p){const ok=+b.dataset.p===D[i][1];d+=ok;$$('[data-p]',el).forEach((x,k)=>{x.disabled=true;if(k===D[i][1])x.classList.add('para')});$('.opis',el).innerHTML=`<b>${ok?'Dobrze.':'Nie.'}</b> ${D[i][2]} <button class="gl" data-n="1">Dalej</button>`}};r();
});
w('sprawa-raport','Budowa raportu','Fakt czy domysł?',el=>wybor(el,'fakty','Co wpiszesz do ustaleń? Zdanie',['Fakt','Domysł'],[['Plik lista.xlsx otwarto 9 czerwca o 14:02 UTC+2 z konta a.lis.',0,'Jest plik, czas ze strefą i konto. Każdy może to sprawdzić.'],['Anna Lis otworzyła plik, żeby skopiować dane klientów.',1,'Wiadomo tylko, z jakiego konta. Osoba i motyw to domysł.'],['SHA-256 obrazu zgadza się z wartością z protokołu.',0,'To wynik obliczenia, który da się powtórzyć.'],['Podejrzany używał Tora, więc miał coś do ukrycia.',1,'Użycie Tora jest legalne i niczego nie mówi o zamiarze.'],['W logu jest 58 nieudanych logowań z adresu 198.51.100.77.',0,'Liczba i adres pochodzą prosto z logu.'],['Atak przeprowadził ktoś z Rosji, bo adres IP jest rosyjski.',1,'Adres może należeć do VPN, serwera lub przejętego komputera.'],['Nie ustalono, kto siedział przy komputerze.',0,'Granica wiedzy też jest ustaleniem. Warto ją zapisać.']]));

'use strict';
const ZESTAWY={A:['z1','z2','z3'],B:['z4','z5','z6'],C:['z7','z8','z9']};
const LAB2=new URL('lab2.zip',location.href.split('#')[0]).href;
const trafne=(p,v)=>{const n=norm(v||'');return n!==''&&p.o.some(o=>norm(o)===n)};
const zadaniePole=(z,odp={},rozw=true)=>`<section class="zad" data-z="${z.id}"><h2>${z.tytul}</h2><p>${z.opis}</p><div class="kod"><pre>${esc(z.start)}</pre></div>${z.pytania.map((p,i)=>`<div class="pyt"><label for="${z.id}-${i}">${i+1}. ${linia(p.q)}</label><input class="mono" id="${z.id}-${i}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(odp[i]||'')}"><div class="r"></div>${rozw?`<div class="rzad"><button data-s="${i}">Sprawdź</button><button data-r="${i}">Pokaż rozwiązanie</button></div>`:''}</div>`).join('')}</section>`;
const rozwHtml=p=>`<div class="wyj"><b>Odpowiedź: <span class="mono">${esc(p.o[0])}</span></b><br>${linia(p.r)}</div>`;
WIDOKI.praktyka=()=>{
  main.innerHTML=`<h1>Praktyka: dziewięć spraw do rozwiązania</h1>
  <p>Dostajesz pliki i odpowiadasz na pytania o to, co w nich znajdziesz. Pracujesz na własnej maszynie wirtualnej, a na egzaminie próbnym bez internetu.</p>
  <h2>Przygotowanie, około godziny</h2><ol class="kroki">
  <li><div>Zainstaluj maszynę wirtualną z Ubuntu 24.04 według lekcji <a href="#lekcja-wirtualizacja">Wirtualizacja i kontenery</a>.</div></li>
  <li><div>W maszynie otwórz terminal i wpisz po kolei:<div class="kod"><pre>sudo apt update && sudo apt install -y unzip wget
cd ~
wget ${new URL('lab.zip',location.href.split('#')[0])}
unzip lab.zip
cd lab
bash setup.sh</pre></div>Pakiet możesz też <a href="lab.zip" download>pobrać tutaj</a>. Skrypt zainstaluje Autopsy, Wireshark, ExifTool, bazę danych i phpMyAdmin, a potem ustawi uprawnienia plików.</div></li>
  <li><div>Pobierz drugi pakiet, do zadań 7–9. Tu nie ma skryptu, wystarczy rozpakować:<div class="kod"><pre>sudo apt install -y unzip wget sqlite3 sqlitebrowser xxd binutils
cd ~
wget ${LAB2}
unzip lab2.zip</pre></div>Bazy danych obejrzysz też myszą w programie DB Browser for SQLite, który instaluje się razem z resztą.</div></li>
  <li><div>Zrób migawkę maszyny. Do egzaminu na czas odłącz jej sieć w ustawieniach VirtualBoxa.</div></li></ol>
  <p>Nie masz jeszcze maszyny? Zacznij od <a href="#terminal">terminala w przeglądarce</a>. Zadania 1 i 4 zrobisz też w Windows (7-Zip, HxD, Notepad++, PowerShell), poza pytaniem o root.txt. Zadania 7 i 8 także, jeśli doinstalujesz DB Browser for SQLite.</p>
  <h2>Zadania</h2><p>Najpierw bez zegara, ze sprawdzaniem po każdym pytaniu. Egzamin A to zadania 1–3, egzamin B to zadania 4–6, a egzamin C to zadania 7–9, każdy po 120 minut w zakładce <a href="#egzamin">Egzamin</a>. Zadania z egzaminu, który chcesz zrobić na czas, zostaw nieruszone.</p>
  <div class="rzad" id="zz">${DANE.praktyka.map((z,i)=>`<button data-n="${i}">${i+1}. ${z.tytul}</button>`).join('')}</div><div id="zp"></div>`;
  const zp=$('#zp');
  const rys=n=>{const z=DANE.praktyka[n],s=S.lab[z.id]||(S.lab[z.id]={odp:{},ok:{}});$$('#zz button').forEach((b,i)=>b.classList.toggle('gl',i===n));zp.innerHTML=zadaniePole(z,s.odp)+`<p id="zw"></p>`;
    const pod=()=>$('#zw').innerHTML=`<b>Zaliczone: ${Object.keys(s.ok).length} z 10.</b> Próg na teście to 20 punktów z trzech zadań.`;pod();
    zp.oninput=e=>{if(e.target.dataset.i){s.odp[e.target.dataset.i]=e.target.value;zapisz()}};
    zp.onclick=e=>{const b=e.target,i=b.dataset.s??b.dataset.r;if(i==null)return;const d=b.closest('.pyt'),p=z.pytania[i];
      if(b.dataset.r!=null){$('.r',d).innerHTML=rozwHtml(p);return}
      const ok=trafne(p,$('input',d).value);if(ok){const n=!s.ok[i];s.ok[i]=1;if(n)punkty(30);zapisz();pod();odznaki()}
      $('.r',d).innerHTML=ok?`<div class="wyj"><b>Dobrze.</b> ${linia(p.r)}</div>`:'<div class="wyj nie"><b>Jeszcze nie.</b> Sprawdź pisownię albo zajrzyj do rozwiązania.</div>'}};
  $('#zz').onclick=e=>{const n=e.target.dataset.n;if(n!=null)rys(+n)};rys(0);
};

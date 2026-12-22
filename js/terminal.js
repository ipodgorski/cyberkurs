'use strict';
{
// Mały, udawany Linux. Nic nie uruchamia, tylko odpowiada jak prawdziwy terminal.
const P=(x,m=644,o='jan',e={})=>({t:'f',x,m,o,...e}),D=(c,m=755,o='jan')=>({t:'d',c,m,o});
const LOG=[];for(let i=0;i<34;i++)LOG.push(`Jun  3 02:0${i/10|0}:${10+i} srv sshd[${900+i}]: Failed password for root from 203.0.113.9 port ${4000+i} ssh2`);
LOG.splice(9,0,'Jun  3 02:00:19 srv sshd[950]: Failed password for ola from 198.51.100.4 port 5011 ssh2');
LOG.push('Jun  3 02:04:01 srv sshd[990]: Accepted password for ola from 203.0.113.9 port 4999 ssh2');
const swiat=()=>D({home:D({jan:D({
 'notatki.txt':P('Kupic mleko\nHaslo zapisane w pliku haslo.b64\nZadzwonic do Oli\n'),
 'haslo.b64':P('VGFqbmUtMTIz\n'),
 'raport.pdf':P('\u0089PNG\r\n\u001a\nIHDR....',644,'jan',{typ:'PNG image data, 640 x 480, 8-bit/color RGB, non-interlaced'}),
 'zdjecie.jpg':P('\u00ff\u00d8\u00ffExif Pixel 7 2026:05:01 12:30:00',644,'jan',{typ:'JPEG image data, Exif standard, model=Pixel 7',exif:{'File Type':'JPEG','Camera Model Name':'Pixel 7','Date/Time Original':'2026:05:01 12:30:00','GPS Position':`54 deg 21' 8.00" N, 18 deg 38' 56.00" E`}}),
 'skrypt.sh':P('#!/bin/bash\necho "Kod: SOSNA-5"\n',640),
 '.schowek':D({'klucz.txt':P('KLUCZ-DAB-88\n',600,'root'),'lista.csv':P('imie;kwota\nola;100\njan;250\newa;50\n')}),
 'logi':D({'auth.log':P(LOG.join('\n')+'\n')})})}),
 etc:D({passwd:P('root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33::/var/www:/usr/sbin/nologin\njan:x:1000:1000::/home/jan:/bin/bash\nola:x:1001:1001::/home/ola:/bin/bash\n',644,'root'),shadow:P('root:$y$j9T$xxxx:20200:0:99999:7:::\n',640,'root'),'os-release':P('PRETTY_NAME="Ubuntu 24.04 LTS"\n',644,'root')},755,'root'),
 tmp:D({},777,'root'),var:D({log:D({syslog:P('Jun  3 01:00:00 srv systemd[1]: Started.\n',644,'root')},755,'root')},755,'root')},755,'root');
let R,cwd,root,hist;
const reset=()=>{R=swiat();cwd='/home/jan';hist=[]};
const abs=p=>{p=p.replace(/^~/,'/home/jan');const o=[];for(const s of (p[0]==='/'?p:cwd+'/'+p).split('/')){if(!s||s==='.')continue;s==='..'?o.pop():o.push(s)}return'/'+o.join('/')};
const B=(p,s)=>Error(`${p}${s}`);
const wolno=(n,b)=>root||(Math.floor(n.m/(n.o==='jan'?100:1))%10&b);
function wez(p,c){let n=R;for(const s of abs(p).split('/').filter(Boolean)){if(n.t!=='d')throw B(c,`: ${p}: Not a directory`);if(!wolno(n,1))throw B(c,`: ${p}: Permission denied`);n=Object.hasOwn(n.c,s)?n.c[s]:null;if(!n)throw B(c,`: ${p}: No such file or directory`)}return n}
function czyt(p,c){const n=wez(p,c);if(n.t==='d')throw B(c,`: ${p}: Is a directory`);if(!wolno(n,4))throw B(c,`: ${p}: Permission denied`);return n.x}
const rwx=n=>String(n.m).padStart(3,'0').split('').map(d=>(d&4?'r':'-')+(d&2?'w':'-')+(d&1?'x':'-')).join('');
const roz=a=>{const f={},r=[];for(const x of a)/^-[a-zA-Z]+$/.test(x)?[...x.slice(1)].forEach(c=>f[c]=1):r.push(x);return[f,r]};
const wej=(r,i,c)=>r.length?r.map(p=>czyt(p,c)).join(''):i??(()=>{throw B(c,': podaj nazwę pliku')})();
const wier=t=>{const l=t.split('\n');if(l.at(-1)==='')l.pop();return l};
const lac=l=>l.length?l.join('\n')+'\n':'';
const glob=s=>new RegExp('^'+s.replace(/[.+^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*').replace(/\?/g,'.')+'$');
function idz(p,n,f){f(p,n);if(n.t==='d'&&wolno(n,4))for(const k of Object.keys(n.c).sort())idz(p.replace(/\/$/,'')+'/'+k,n.c[k],f)}
const hex=async(t,alg)=>[...new Uint8Array(await crypto.subtle.digest(alg,new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const C={
 pwd:()=>cwd+'\n',whoami:()=>(root?'root':'jan')+'\n',id:()=>root?'uid=0(root) gid=0(root)\n':'uid=1000(jan) gid=1000(jan) groups=1000(jan),27(sudo)\n',
 uname:a=>a.length?(a[0]==='-r'?'6.8.0-51-generic\n':'Linux srv 6.8.0-51-generic x86_64 GNU/Linux\n'):'Linux\n',
 echo:a=>{let n=a[0]==='-n';return(n?a.slice(1):a).join(' ')+(n?'':'\n')},
 cd:a=>{const n=wez(a[0]||'~','bash: cd');if(n.t!=='d')throw B('bash: cd',`: ${a[0]}: Not a directory`);if(!wolno(n,1))throw B('bash: cd',`: ${a[0]}: Permission denied`);cwd=abs(a[0]||'~');return''},
 ls:a=>{const[f,r]=roz(a);return(r.length?r:['.']).map(p=>{const n=wez(p,'ls');if(n.t==='d'&&!wolno(n,4))throw B('ls',`: cannot open directory '${p}': Permission denied`);let l=n.t==='f'?[[p,n]]:Object.entries(n.c).filter(([k])=>f.a||f.A||k[0]!=='.').sort((x,y)=>x[0].replace('.','').localeCompare(y[0].replace('.','')));if(n.t==='d'&&f.a)l=[['.',n],['..',n],...l];return f.l?lac(l.map(([k,x])=>`${x.t==='d'?'d':'-'}${rwx(x)} 1 ${x.o} ${x.o} ${String(x.t==='d'?4096:x.x.length).padStart(5)} cze  3 02:10 ${k}`)):l.length?l.map(x=>x[0]).join('  ')+'\n':''}).join('')},
 cat:(a,i)=>wej(roz(a)[1],i,'cat'),less:(a,i)=>C.cat(a,i),
 head:(a,i)=>hl(a,i,'head',(l,n)=>l.slice(0,n)),tail:(a,i)=>hl(a,i,'tail',(l,n)=>l.slice(-n)),
 wc:(a,i)=>{const[f,r]=roz(a),t=wej(r,i,'wc'),w=wier(t).length,s=t.split(/\s+/).filter(Boolean).length;return(f.l?w:f.w?s:f.c?t.length:`${w} ${s} ${t.length}`)+(r[0]?' '+r[0]:'')+'\n'},
 grep:(a,i)=>{const[f,r]=roz(a);const w=r.shift();if(w==null)throw B('grep',': podaj szukany tekst');const re=new RegExp(f.E||f.P?w:w.replace(/[+?(){}|]/g,'\\$&'),f.i?'gi':'g');const wyn=[];let ile=0;
  const rob=(t,p)=>{wier(t).forEach((l,k)=>{const m=l.match(re);if(!!m===!f.v){ile++;const pre=(p?p+':':'')+(f.n?k+1+':':'');f.o&&m?m.forEach(x=>wyn.push(pre+x)):wyn.push(pre+l)}})};
  if(f.r||f.R)for(const p of r.length?r:['.'])idz(p,wez(p,'grep'),(q,n)=>{if(n.t==='f'&&wolno(n,4)&&!n.typ)rob(n.x,q)});else if(r.length)r.forEach(p=>rob(czyt(p,'grep'),r.length>1?p:''));else rob(wej([],i,'grep'));
  return f.c?ile+'\n':lac(wyn)},
 sort:(a,i)=>{const[f,r]=roz(a);let l=wier(wej(r,i,'sort'));l.sort(f.n?(x,y)=>(parseFloat(x)||0)-(parseFloat(y)||0)||(x<y?-1:1):undefined);if(f.r)l.reverse();if(f.u)l=[...new Set(l)];return lac(l)},
 uniq:(a,i)=>{const[f,r]=roz(a),o=[];for(const l of wier(wej(r,i,'uniq')))o.at(-1)?.[1]===l?o.at(-1)[0]++:o.push([1,l]);return lac(o.map(([n,l])=>f.c?String(n).padStart(7)+' '+l:l))},
 cut:(a,i)=>{let d='\t',f=1;const r=[];for(let k=0;k<a.length;k++){const x=a[k];x.startsWith('-d')?d=x.slice(2)||a[++k]:x.startsWith('-f')?f=+(x.slice(2)||a[++k]):r.push(x)}return lac(wier(wej(r,i,'cut')).map(l=>l.split(d)[f-1]??''))},
 find:a=>{const p=a[0]&&a[0][0]!=='-'?a.shift():'.';const t=[];for(let k=0;k<a.length;k++){const x=a[k],w=a[++k];if(x==='-name')t.push((q)=>glob(w).test(q.split('/').pop()));else if(x==='-iname')t.push(q=>glob(w.toLowerCase()).test(q.split('/').pop().toLowerCase()));else if(x==='-type')t.push((q,n)=>n.t===w);else if(x==='-user')t.push((q,n)=>n.o===w);else throw B('find',`: opcja ${x} nie działa w tym ćwiczeniu`)}const o=[];idz(p,wez(p,'find'),(q,n)=>{if(t.every(g=>g(q,n)))o.push(q)});return lac(o)},
 file:a=>a.map(p=>{const n=wez(p,'file');return`${p}: ${n.t==='d'?'directory':!wolno(n,4)?'regular file, no read permission':n.typ||(n.x.startsWith('#!')?'Bourne-Again shell script, ASCII text executable':'ASCII text')}\n`}).join(''),
 stat:a=>a.map(p=>{const n=wez(p,'stat');return`  File: ${p}\n  Size: ${n.t==='d'?4096:n.x.length}\nAccess: (0${n.m}/${n.t==='d'?'d':'-'}${rwx(n)})  Uid: (${n.o}/${n.o})\nModify: 2026-06-03 02:10:00 +0200\n`}).join(''),
 chmod:a=>{const[m,...r]=a;if(!r.length)throw B('chmod',': podaj uprawnienia i plik');for(const p of r){const n=wez(p,'chmod');if(!root&&n.o!=='jan')throw B('chmod',`: changing permissions of '${p}': Operation not permitted`);if(/^[0-7]{3}$/.test(m))n.m=+m;else{const g=m.match(/^([ugoa]*)([+-])([rwx]+)$/);if(!g)throw B('chmod',`: invalid mode: '${m}'`);const d=String(n.m).padStart(3,'0').split('').map(Number),b=[...g[3]].reduce((s,c)=>s|{r:4,w:2,x:1}[c],0);'ugo'.split('').forEach((k,i)=>{if(!g[1]||g[1].includes('a')||g[1].includes(k))d[i]=g[2]==='+'?d[i]|b:d[i]&~b});n.m=+d.join('')}}return''},
 sha256sum:async(a,i)=>a.length?(await Promise.all(a.map(async p=>`${await hex(czyt(p,'sha256sum'),'SHA-256')}  ${p}\n`))).join(''):`${await hex(i||'','SHA-256')}  -\n`,
 strings:a=>lac((czyt(a[0]||'','strings').match(/[\x20-\x7e]{4,}/g)||[])),
 base64:(a,i)=>{const[f,r]=roz(a),t=wej(r,i,'base64');try{return f.d?decodeURIComponent(escape(atob(t.trim()))):btoa(unescape(encodeURIComponent(t)))+'\n'}catch{throw B('base64',': invalid input')}},
 exiftool:a=>{const n=wez(a.filter(x=>x[0]!=='-')[0]||'','exiftool'),e=n.exif||{'File Type':n.typ?.split(' ')[0]||'TXT'};return lac(Object.entries(e).map(([k,v])=>k.padEnd(32)+': '+v))},
 mkdir:a=>{for(const p of roz(a)[1])wstaw(p,D({}),'mkdir');return''},touch:a=>{for(const p of a){try{wez(p,'touch')}catch{wstaw(p,P(''),'touch')}}return''},
 cp:a=>{const[z,d]=roz(a)[1];const n=wez(z,'cp');czyt(z,'cp');let cel=d||'';try{if(wez(cel,'cp').t==='d')cel+='/'+z.split('/').pop()}catch{}wstaw(cel,{...n,o:root?'root':'jan'},'cp');return''},
 rm:a=>{for(const p of roz(a)[1]){wez(p,'rm');const q=abs(p).split('/'),k=q.pop(),r=wez(q.join('/')||'/','rm');if(!wolno(r,2))throw B('rm',`: cannot remove '${p}': Permission denied`);if(r.c[k].t==='d'&&!roz(a)[0].r)throw B('rm',`: cannot remove '${p}': Is a directory`);delete r.c[k]}return''},
 history:()=>lac(hist.map((h,i)=>`${String(i+1).padStart(5)}  ${h}`)),
 help:()=>'Działają: '+Object.keys(C).sort().join(', ')+'\nŁączenie: |  >  >>  &&  ;   oraz sudo, clear, ./skrypt.sh\n',man:a=>`Pełne instrukcje są w prawdziwym Ubuntu (man ${a[0]||'ls'}). Tu wpisz help.\n`};
const hl=(a,i,c,f)=>{let n=10;const r=[];for(let k=0;k<a.length;k++){const x=a[k];if(x==='-n')n=+a[++k];else if(/^-n?\d+$/.test(x))n=+x.replace(/\D/g,'');else r.push(x)}return lac(f(wier(wej(r,i,c)),n))};
function wstaw(p,n,c){const q=abs(p).split('/'),k=q.pop(),r=wez(q.join('/')||'/',c);if(!wolno(r,2))throw B(c,`: ${p}: Permission denied`);r.c[k]=n}
function tokeny(s){const o=[];let t='',q='',ma=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c===q)q='';else t+=c}else if(c==='"'||c==="'"){q=c;ma=true}else if(/\s/.test(c)){if(t||ma)o.push(t);t='';ma=false}else if('|;<>&'.includes(c)){if(c==='>'&&t==='2'){while(s[i+1]&&/[>\s]/.test(s[i+1]))i++;while(s[i+1]&&!/[\s|;&]/.test(s[i+1]))i++;t='';continue}if(t||ma)o.push(t);t='';ma=false;let d=c;if(s[i+1]===c){d+=c;i++}o.push({op:d})}else if(c==='\\'&&i+1<s.length)t+=s[++i];else t+=c}if(q)throw Error('bash: niedomknięty cudzysłów');if(t||ma)o.push(t);return o}
async function wykonaj(s){
  let out='';const tk=tokeny(s);let kaw=[[]];
  const seg=[[]];for(const t of tk)t.op===';'||t.op==='&&'?seg.push([]):seg.at(-1).push(t);
  for(const g of seg){
    if(!g.length)continue;kaw=[[]];let plik=null,dop=false;
    for(let i=0;i<g.length;i++){const t=g[i];if(t.op==='|')kaw.push([]);else if(t.op==='>'||t.op==='>>'){dop=t.op==='>>';plik=g[++i]}else if(t.op)throw Error('bash: znak '+t.op+' nie działa w tym ćwiczeniu');else kaw.at(-1).push(t)}
    let we;
    for(let a of kaw){
      if(!a.length)throw Error("bash: syntax error near unexpected token `|'");
      a=[...a];root=false;if(a[0]==='sudo'){root=true;a.shift()}
      let c=a.shift();
      a=a.flatMap(x=>/[*?]/.test(x)&&!['find','grep'].includes(c)?(()=>{const m=Object.keys(wez('.','ls').c).filter(k=>k[0]!=='.'&&glob(x).test(k)).sort();return m.length?m:[x]})():[x]);
      if(c==='bash'||c?.startsWith('./')){const p=c==='bash'?a[0]:c,n=wez(p,'bash');if(c!=='bash'&&!wolno(n,1))throw Error(`bash: ${p}: Permission denied`);if(!n.x.startsWith('#!'))throw Error(`${p}: cannot execute`);we=(n.x.match(/echo "(.*)"/)?.[1]||'')+'\n'}
      else if(!Object.hasOwn(C,c))throw Error(`${c}: command not found${/^(awk|sed|nano|vim|apt|dig|ping)$/.test(c)?' (w prawdziwym Ubuntu zadziała, tu ćwiczysz podstawy)':''}`);
      else we=await C[c](a,we);
    }
    root=false;
    if(plik){let st='';if(dop)try{st=czyt(plik,'bash')}catch{}wstaw(plik,P(st+we),'bash')}else out+=we;
  }
  return out;
}
const MISJE=[
 ['Sprawdź, w jakim katalogu jesteś.','pwd',(c,o)=>o==='/home/jan\n'],
 ['Pokaż wszystkie pliki, także ukryte, razem z uprawnieniami.','ls -la',(c,o)=>/\.schowek/.test(o)&&/rwx/.test(o)],
 ['Przeczytaj plik notatki.txt.','cat notatki.txt',(c,o)=>o.includes('Kupic mleko')&&!/grep/.test(c)],
 ['Odkoduj hasło z pliku haslo.b64.','base64 -d haslo.b64',(c,o)=>o.includes('Tajne-123')],
 ['Sprawdź, czym naprawdę jest raport.pdf.','file raport.pdf',(c,o)=>o.includes('raport.pdf: PNG')],
 ['Ustal, jakim telefonem zrobiono zdjecie.jpg i gdzie.','exiftool zdjecie.jpg',(c,o)=>o.includes('GPS Position')],
 ['Znajdź wszystkie pliki, których nazwa kończy się na .txt.','find . -name "*.txt"',(c,o)=>o.includes('klucz.txt')&&o.includes('notatki.txt')&&!/^ls/.test(c)],
 ['Odczytaj .schowek/klucz.txt. Należy do użytkownika root.','sudo cat .schowek/klucz.txt',(c,o)=>o.includes('KLUCZ-DAB-88')],
 ['Dodaj sobie prawo uruchamiania skrypt.sh i uruchom go.','chmod u+x skrypt.sh && ./skrypt.sh',(c,o)=>o.includes('Kod: SOSNA-5')&&/\.\/skrypt/.test(c)],
 ['Policz sumę SHA-256 pliku notatki.txt.','sha256sum notatki.txt',(c,o)=>/^[0-9a-f]{64}  \S*notatki/.test(o)],
 ['Policz, ile nieudanych logowań jest w logi/auth.log.','grep -c "Failed" logi/auth.log',(c,o)=>o.trim()==='35'||o.startsWith('35 ')],
 ['Pokaż udane logowanie w tym samym pliku.','grep Accepted logi/auth.log',(c,o)=>o.includes('Accepted')&&!o.includes('Failed')],
 ['Zrób ranking adresów IP z nieudanych logowań (najwięcej na górze).','grep Failed logi/auth.log | grep -oE "from [0-9.]+" | sort | uniq -c | sort -rn',(c,o)=>/^\s*34 .*203\.0\.113\.9/.test(o)],
 ['Ustaw plikowi notatki.txt uprawnienia tylko dla właściciela: odczyt i zapis.','chmod 600 notatki.txt',()=>{try{return R.c.home.c.jan.c['notatki.txt'].m===600}catch{return false}}],
 ['Sprawdź wersję jądra systemu.','uname -r',(c,o)=>/uname/.test(c)&&o.includes('6.8.0-51-generic')],
 ['Wypisz same nazwy kont z pliku /etc/passwd.','cut -d: -f1 /etc/passwd',(c,o)=>o.startsWith('root\nwww-data\n')],
 ['Pokaż konta, które mogą się zalogować, czyli wiersze /etc/passwd bez słowa nologin.','grep -v nologin /etc/passwd',(c,o)=>o.includes('jan:x:')&&!o.includes('nologin')]];
WIDOKI.terminal=()=>{
  if(!R)reset();
  main.innerHTML=`<h1>Terminal ćwiczeniowy</h1><p>Udawany Ubuntu w przeglądarce. Nic tu nie zepsujesz. Wpisz komendę i naciśnij Enter. Strzałka w górę przywołuje poprzednią. Lista komend: <code>help</code>.</p>
  <div class="dwa"><div><div class="term" id="tm"><div id="wy"></div><form id="tf"><label class="zn" for="ti" id="zn"></label><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false"></form></div><div class="rzad"><button id="rs">Przywróć pliki</button></div></div>
  <div><h2 style="margin-top:0">Misje <span class="dim" id="mi"></span></h2><ul class="misje" id="ml"></ul></div></div>`;
  const wy=$('#wy'),ti=$('#ti'),pr=()=>'jan@srv:'+cwd.replace('/home/jan','~')+'$';
  const pisz=(t,k)=>{if(!t)return;const d=document.createElement('div');if(k)d.className=k;d.textContent=t.replace(/\n$/,'');wy.append(d);$('#tm').scrollTop=1e6};
  const lista=()=>{$('#mi').textContent=MISJE.filter((m,i)=>S.mis[i]).length+' z '+MISJE.length;$('#ml').innerHTML=MISJE.map((m,i)=>`<li class="${S.mis[i]?'ok':''}">${esc(m[0])} <details><summary>Podpowiedź</summary><code>${esc(m[1])}</code></details></li>`).join('')};
  $('#zn').textContent=pr();lista();let hi=hist.length;
  $('#tm').onclick=()=>{if(!String(getSelection()))ti.focus()};
  $('#rs').onclick=()=>{reset();wy.innerHTML='';$('#zn').textContent=pr();hi=0};
  ti.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();hi=Math.max(0,Math.min(hist.length,hi+(e.key==='ArrowUp'?-1:1)));ti.value=hist[hi]||''}};
  $('#tf').onsubmit=async e=>{e.preventDefault();const s=ti.value.trim();ti.value='';pisz(pr()+' '+s,'zn');if(!s)return;hist.push(s);hi=hist.length;
    if(s==='clear'){wy.innerHTML='';return}
    let o='';try{o=await wykonaj(s);pisz(o)}catch(x){root=false;pisz(x.message,'bl')}
    $('#zn').textContent=pr();let n=0;MISJE.forEach((m,i)=>{if(!S.mis[i]&&m[2](s,o)){S.mis[i]=1;n++;pisz('Misja wykonana: '+m[0],'zn')}});if(n){punkty(25*n);zapisz();odznaki();dymek(`<b>Misja wykonana</b><br>+${25*n} punktów`);const ot=$('#ml').scrollTop;lista();$('#ml').scrollTop=ot}$('#tm').scrollTop=1e6};
  if(matchMedia('(min-width:941px)').matches)ti.focus({preventScroll:true});
};
globalThis.__term=wykonaj;globalThis.__misje=MISJE;reset();
}

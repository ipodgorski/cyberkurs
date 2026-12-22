'use strict';
// Przewodnik kursu: sowa Tropka. Nastrój: '' | 'radosc' | 'smutek'. Laptop tylko na stronie startowej.
function sowa(nastroj='',laptop=false){
  const oko=x=>nastroj==='radosc'
    ?`<path d="M${x-15} 84q15-20 30 0" fill="none" stroke="#11143a" stroke-width="7" stroke-linecap="round"/>`
    :`<circle cx="${x}" cy="80" r="13" fill="#11143a"/><circle cx="${x+4.5}" cy="75" r="4.5" fill="#fff"/>${nastroj==='smutek'?`<path d="M${x-25} ${x<100?74:56}L${x+25} ${x<100?56:74}V44H${x-25}Z" fill="#f0ab1f"/>`:''}`;
  const g=nastroj==='radosc';
  return `<svg class="sowa ${nastroj}" viewBox="0 0 200 ${laptop?214:206}" aria-hidden="true">
  <ellipse cx="100" cy="${laptop?204:198}" rx="${laptop?96:58}" ry="7" fill="#11143a" opacity=".28"/>
  <path d="M76 184v12m-10-2h20M124 184v12m-10-2h20" stroke="#ff6b4a" stroke-width="7" stroke-linecap="round"/>
  <path class="skrz" d="${g?'M46 112C14 96 4 66 10 48c20 6 40 26 48 50Z':'M44 104c-20 20-24 52-12 72 14-6 24-24 26-44Z'}" fill="#d98a10"/>
  <path class="skrz" d="${g?'M154 112c32-16 42-46 36-64-20 6-40 26-48 50Z':'M156 104c20 20 24 52 12 72-14-6-24-24-26-44Z'}" fill="#d98a10"/>
  <path d="M40 34c10 2 20 6 28 12 20-8 44-8 64 0 8-6 18-10 28-12-1 14 0 22 2 32 4 20 6 38 4 60-3 38-28 62-66 62s-63-24-66-62c-2-22 0-40 4-60 2-10 3-18 2-32Z" fill="#ffc93c"/>
  <path d="M132 46c8-6 18-10 28-12-1 14 0 22 2 32 4 20 6 38 4 60-3 38-28 62-66 62 40-10 50-60 32-142Z" fill="#f0ab1f"/>
  <path d="M100 112c26 0 40 18 38 40-2 20-18 32-38 32s-36-12-38-32c-2-22 12-40 38-40Z" fill="#fff4d2"/>
  <path d="M80 138q7 8 14 0m12 0q7 8 14 0M92 156q8 8 16 0m-36 0q7 8 14 0m28 0q7 8 14 0" fill="none" stroke="#e2a93a" stroke-width="4" stroke-linecap="round"/>
  <circle cx="69" cy="80" r="29" fill="#fff"/><circle cx="131" cy="80" r="29" fill="#fff"/>
  <circle cx="69" cy="80" r="29" fill="none" stroke="#11143a" stroke-width="6"/><circle cx="131" cy="80" r="29" fill="none" stroke="#11143a" stroke-width="6"/><path d="M95 74q5-5 10 0" fill="none" stroke="#11143a" stroke-width="6"/>
  ${oko(69)}${oko(131)}
  <path d="M90 97q10-8 20 0l-10 17Z" fill="#ff6b4a"/><path d="M100 93q6 0 10 4l-10 17Z" fill="#d94c2d"/>
  ${laptop?`<path d="M36 144h128l8 54H28Z" fill="#11143a"/><path d="M36 144h128l1 7H35Z" fill="#3a4190"/><circle cx="100" cy="172" r="9" fill="none" stroke="#ffc93c" stroke-width="4"/><path d="m107 179 8 8" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/><path d="M16 198h168v5a5 5 0 0 1-5 5H21a5 5 0 0 1-5-5Z" fill="#565fc0"/>`:''}
  </svg>`;
}

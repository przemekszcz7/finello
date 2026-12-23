const element=id=>document.getElementById(id),motyw=element('motyw'),html=document.documentElement;
function ustaw(v){html.dataset.theme=v;motyw.setAttribute('aria-pressed',String(v==='dark'))}
let kolor=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
try{kolor=localStorage.getItem('fn_theme')||kolor}catch{}
ustaw(kolor);motyw.hidden=false;motyw.onclick=()=>{ustaw(html.dataset.theme==='dark'?'light':'dark');try{localStorage.setItem('fn_theme',html.dataset.theme)}catch{}};
const panel=element('filtry');
if(panel){const lista=document.querySelector('tbody'),wiersze=[...lista.rows];panel.hidden=false;
function pokaz(){const kierunek=Number(element('sort').value);let ile=0;
for(const w of [...wiersze].sort((a,b)=>kierunek*(a.dataset.kwota-b.dataset.kwota))){
w.hidden=['konto','karta'].some(k=>element(k).checked&&w.dataset[k]!=='1');lista.append(w);if(!w.hidden)ile++}
panel.querySelector('output').value='Widoczne oferty: '+ile}
panel.onchange=pokaz;pokaz()}
function rozwin(){const karta=element(location.hash.slice(1));if(karta?.matches('article.card'))karta.querySelector('details').open=true}
addEventListener('hashchange',rozwin);rozwin();
// Analityka Umami pozostaje wyłączona.

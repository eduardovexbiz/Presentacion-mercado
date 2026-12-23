{
const $=i=>document.getElementById(i),au=$("au"),mu=$("mu"),viz=$("viz"),card=$("card");
const COL=UNITS.map(()=>["#fff","#e7f1f6"]);
const IC={i:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#098191"/><path d="M12 10.500v6M12 7v.2" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/></svg>',
d:'<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 4 12.700V17H8v-2.300A7 7 0 0 1 12 2z" fill="#f0872a"/><path d="M9 19h6v1.500a1.500 1.500 0 0 1-1.500 1.500h-3A1.500 1.500 0 0 1 9 20.500z" fill="#0b1f40"/></svg>',
e:'<svg viewBox="0 0 24 24"><path d="M12 2 23 21H1z" fill="#d9262f"/><path d="M12 9v6M12 18v.2" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/></svg>',
a:'<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="19" rx="2" fill="#fff"/><path d="M8 9l2 2 4-4M8 15h8" stroke="#f0872a" stroke-width="2.200" fill="none" stroke-linecap="round"/></svg>'};
const KN={i:"Idea",d:"Dato clave",e:"Error común",a:"Aplicación práctica"};
const PLAY='<svg viewBox="0 0 24 24"><path d="M6 3.500l15 8.500-15 8.500z"/></svg>',PAUSE='<svg viewBox="0 0 24 24"><path d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg>';
// Modo lección: ?u=N muestra solo las láminas de esa unidad (la 1 incluye la introducción)
const LU=Math.min(7,Math.max(0,parseInt(new URLSearchParams(location.search).get("u"))||0));
const LO=LU?DECK.findIndex(s=>LU==1||s.u==LU):0,HI=LU?DECK.reduce((a,s,k)=>(s.u==LU||(LU==1&&!s.u))?k:a,0):DECK.length-1;
const avisa=m=>{try{if(parent!==window)parent.postMessage(Object.assign({curso:1,u:LU},m),"*")}catch(e){}};
let i=LO,voz="f",vel=1,cc=true,mus=true,on=false,bt=-1,cp=null,its=[],wire=null,nxt=0;
try{const s=JSON.parse(localStorage.getItem("cex")||"{}");voz=s.voz=="m"?"m":"f";vel=[.8,1,1.15,1.3,1.5].includes(s.vel)?s.vel:1;cc=s.cc!==false;mus=s.mus!==false}catch(e){}
const save=()=>{try{localStorage.setItem("cex",JSON.stringify({voz,vel,cc,mus}))}catch(e){}};
const T=()=>TIEMPOS[voz][i];
function ui(){$("bVo").textContent="Voz: "+(voz=="f"?"ella":"él");$("vf").setAttribute("aria-pressed",voz=="f");$("vm").setAttribute("aria-pressed",voz=="m");$("bRa").textContent=String(vel).replace(".",",")+"×";$("bCc").setAttribute("aria-pressed",cc);$("bMu").setAttribute("aria-pressed",mus);document.body.classList.toggle("noc",!cc);$("bPl").innerHTML=on?PAUSE:PLAY;$("bPl").setAttribute("aria-label",on?"Pausar":"Reproducir");
const t=TIEMPOS[voz].reduce((a,s)=>a+s.d,0)/60;$("dur").textContent=LU?`${HI-LO+1} láminas · unos ${Math.round(TIEMPOS[voz].slice(LO,HI+1).reduce((a,s)=>a+s.d,0)/60)} minutos`:`${DECK.length} láminas · 7 unidades · unos ${Math.round(t)} minutos`}
function fondo(){if(on&&mus)mu.play().catch(()=>{});else mu.pause()}
function play(){const p=au.play();on=true;if(p)p.catch(e=>{if(e.name!="AbortError"){on=false;ui();fondo();$("cap").textContent="No se pudo cargar el audio. Toca reproducir para intentarlo otra vez."}});ui();fondo()}
function pausa(){au.pause();clearTimeout(nxt);on=false;ui();fondo()}
function draw(){const s=DECK[i],c=COL[s.u],r=document.documentElement.style;r.setProperty("--u",c[0]);r.setProperty("--d",c[1]);
$("uname").firstChild.textContent=s.u?`Unidad ${s.u} · ${UNITS[s.u]}`:UNITS[0];$("tit").textContent=s.t;$("tit").className="pop"+(s.t.length>46?" long":"");$("num").textContent=`${i-LO+1} / ${HI-LO+1}`;avisa({lamina:i-LO+1,total:HI-LO+1});
viz.className="";viz.innerHTML=V[s.v.k](s.v);its=[...viz.querySelectorAll(".it")];
$("beats").innerHTML=s.b.map((b,k)=>`<button data-k="${k}" aria-label="${KN[b[0]]}: ${b[1]}"><i></i>${s.b.length>1?KN[b[0]]:""}</button>`).join("");
bt=-1;cp=null;wire=null;lay();tick();if(history.replaceState)try{history.replaceState(null,"","#lamina-"+(i+1))}catch(e){}}
function lay(){const e=viz.firstElementChild;if(!e)return;if(e.tagName=="DIV"||e.tagName=="TABLE"){e.style.transform="";const h=e.offsetHeight,H=viz.clientHeight;if(h>H+1)e.style.transform=`translateY(${(H-h)/2*(getComputedStyle(viz).alignItems=="center"?0:1)}px) scale(${(H/h).toFixed(3)})`}
const f=viz.querySelector(".flow");if(!f)return;const p=[...f.querySelectorAll(".tile")].map(t=>[t.offsetLeft+t.offsetWidth/2,t.offsetTop+parseFloat(getComputedStyle(t.firstElementChild).height)/2]);
const d="M"+p.map(q=>q.map(n=>n.toFixed(1)).join(" ")).join("L"),a=f.querySelectorAll(".wire path");a.forEach(e=>e.setAttribute("d",d));const L=a[1].getTotalLength();a[1].style.strokeDasharray=L;wire={g:a[1],L,t:f.querySelector(".tok"),n:p.length}}
function cuenta(o){const n=+o.dataset.n,t0=performance.now();(function s(t){const q=Math.min(1,Math.max(0,(t-t0)/900)),e=1-(1-q)**3;o.textContent=fmt(n*e)+" "+o.dataset.u;if(q<1&&o.isConnected)requestAnimationFrame(s)})(t0)}
function tick(){const s=DECK[i],tt=T(),idle=!on&&au.currentTime<.05,t=idle?0:au.currentTime,B=tt.b;
// aparición: repartida entre los dos primeros bloques
const fin=B[Math.min(1,B.length-1)][1]*.86;
let z=0;while(z<B.length-1&&t>=B[z+1][0]-.15)z++;const F=z||wire?s.b[z][3]:null;
const N=its.length,cae=(e,k)=>{if(!wire)for(const q of [0,1]){const f=s.b[q]&&s.b[q][3],m=f?its.filter(x=>f.includes(+x.dataset.f)):[],n=m.indexOf(e);if(n>=0)return B[q][0]+(B[q][1]-B[q][0])*.75*n/m.length}return .15+fin*k/N};
its.forEach((e,k)=>{const v=idle||t>=cae(e,k)||(F&&F.includes(+e.dataset.f));if(v!=e.classList.contains("on")){e.classList.toggle("on",v);if(v&&!idle)e.querySelectorAll("output[data-n]").forEach(cuenta)}});
if(wire){const q=idle?1:Math.min(1,t/fin*(wire.n/(wire.n-1||1))),loop=idle||t<fin*1.05?q:((t-fin)/9)%1;wire.g.style.strokeDashoffset=wire.L*(1-q);const m=wire.g.getPointAtLength(wire.L*loop);wire.t.style.transform=`translate(${m.x}px,${m.y}px)`}
let k=0;while(k<B.length-1&&t>=B[k+1][0]-.15)k++;
if(k!=bt){bt=k;const b=s.b[k];card.className=b[0];const un=s.v.k=="unit",L=un?DECK.filter(x=>x.u==s.u).length-1:0,ty=un?"u":b[0];card.className=ty;card.innerHTML=`<div class="pop"><div class="hd">${un?"":IC[b[0]]}<span></span></div><p></p></div>`;
card.querySelector(".hd span").textContent=un?b[1]:s.v.k=="hero"?"Bienvenida":s.v.k=="fin"?"Cierre":KN[b[0]];
card.querySelector("p").textContent=un?`${L} temas, unos ${Math.round(DECK.reduce((a,x,n)=>x.u==s.u?a+TIEMPOS[voz][n].d:a,0)/60)} minutos`:b[1];
[...$("beats").children].forEach((e,n)=>e.classList.toggle("now",n==k));foco();lay()}
[...$("beats").children].forEach((e,n)=>e.firstChild.style.setProperty("--p",idle?0:Math.min(1,Math.max(0,(t-B[n][0])/(B[n][1]-B[n][0])))));
let c="";for(const x of tt.c)if(t>=x[0]-.05)c=x[1];else break;if(idle)c="";if(c!==cp){cp=c;$("cap").textContent=c}}
function foco(){const f=DECK[i].b[bt]&&DECK[i].b[bt][3],h=f&&(on||au.currentTime>.05);viz.classList.toggle("foc",!!h);its.forEach(e=>e.classList.toggle("hi",!!h&&f.includes(+e.dataset.f)))}
// El audio se guarda como blob: así se puede saltar dentro de la lámina aunque el servidor no admita rangos
const blobs=new Map(),url=(v,n)=>`../audio/${v}/${String(n).padStart(2,"0")}.mp3`;
function baja(v,n){if(n>=DECK.length)return Promise.resolve();const k=v+n;let o=blobs.get(k);if(!o){o={u:null};o.p=fetch(url(v,n)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>o.u=URL.createObjectURL(new Blob([b],{type:"audio/mpeg"}))).catch(()=>{blobs.delete(k)});blobs.set(k,o);
if(blobs.size>8){const [a,w]=blobs.entries().next().value;if(a!=voz+i){blobs.delete(a);if(w.u)URL.revokeObjectURL(w.u)}}}return o.p}
function fuente(){const o=blobs.get(voz+i);return o&&o.u||url(voz,i)}
function ir(n,go){clearTimeout(nxt);i=Math.max(LO,Math.min(HI,n));const w=go===undefined?on:go;au.pause();au.src=fuente();baja(voz,i).then(()=>baja(voz,i+1));au.playbackRate=au.defaultPlaybackRate=vel;on=w;draw();if(w)play();else{ui();fondo()}}
window.ir=ir;window.__tick=tick;
function saltar(t){const q=voz+i;baja(voz,i).then(()=>{if(q!=voz+i)return;const f=()=>{au.currentTime=t;tick();foco()},u=fuente();
if(u.startsWith("blob:")&&au.src!=u){au.src=u;au.playbackRate=vel;au.addEventListener("loadedmetadata",f,{once:true});if(on)play();else au.load()}else au.readyState?f():au.addEventListener("loadedmetadata",f,{once:true})})}
function ponVoz(v){if(v==voz)return;const t0=T(),k=bt,w=on,a=au.currentTime>.05;voz=v;save();ir(i,w);if(a)saltar(T().b[k][0]);ui()}
au.addEventListener("ended",()=>{if(i<HI)nxt=setTimeout(()=>ir(i+1,true),650);else{pausa();avisa({fin:1})}});
$("bPl").onclick=()=>on?pausa():(au.ended&&i==HI?ir(LO,true):play());
$("bPr").onclick=()=>au.currentTime>3?(saltar(0)):ir(i-1);$("bNx").onclick=()=>ir(i+1);
$("bVo").onclick=()=>ponVoz(voz=="f"?"m":"f");$("vf").onclick=()=>ponVoz("f");$("vm").onclick=()=>ponVoz("m");
$("bRa").onclick=()=>{const a=[.8,1,1.15,1.3,1.5];vel=a[(a.indexOf(vel)+1)%5];au.playbackRate=au.defaultPlaybackRate=vel;save();ui()};
$("bCc").onclick=()=>{cc=!cc;save();ui()};$("bMu").onclick=()=>{mus=!mus;save();ui();fondo()};
$("beats").onclick=e=>{const b=e.target.closest("button");if(b)saltar(T().b[+b.dataset.k][0])};
$("go").onclick=()=>{$("start").hidden=true;ir(i,true)};
$("bIx").onclick=()=>{$("lix").innerHTML=UNITS.map((u,n)=>!DECK.some((s,k)=>s.u==n&&k>=LO&&k<=HI)?"":`<h3 style="background:${COL[n][0]}">${n?`Unidad ${n}: `:""}${u}</h3>`+DECK.map((s,k)=>s.u==n&&k>=LO&&k<=HI?`<button data-n="${k}" class="${k==i?"cur":""}"><span>${k+1}</span>${s.t}</button>`:"").join("")).join("");$("dIx").showModal();const c=$("lix").querySelector(".cur");if(c)c.scrollIntoView({block:"center"})};
$("lix").onclick=e=>{const b=e.target.closest("button");if(b){$("dIx").close();ir(+b.dataset.n,true)}};
$("lgl").innerHTML=GLOS.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("");window.bGl=$("bGl");$("bGl").onclick=()=>{pausa();$("dGl").showModal()};
document.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target==d)d.close()}));
addEventListener("keydown",e=>{if(!$("start").hidden||document.querySelector("dialog[open]"))return;if(e.key=="ArrowRight")ir(i+1);else if(e.key=="ArrowLeft")ir(i-1);else if(e.key==" "&&e.target.tagName!="BUTTON"){e.preventDefault();$("bPl").click()}});
addEventListener("resize",()=>{lay();tick()});if(document.fonts)document.fonts.ready.then(()=>{lay();tick()});
const desde=()=>{const m=/^#lamina-(\d+)$/.exec(location.hash);return m?Math.max(LO,Math.min(HI+1,+m[1])-1):LO};
addEventListener("hashchange",()=>{if(desde()!=i)ir(desde())});
if(LU){const S=$("start");S.querySelector("h1").textContent=`Lección ${LU}: ${UNITS[LU]}`;S.querySelector(".ed").textContent="Comercio exterior · Edición Venezuela";$("go").textContent="Comenzar lección";document.title=`Lección ${LU} · Comercio exterior`}
$("hero").outerHTML=scene();ir(desde(),false);ui();
(function r(){if(on)tick();requestAnimationFrame(r)})();
}

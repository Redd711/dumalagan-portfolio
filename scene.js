import {pages} from './pages.js';
import * as T from 'three';import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const st=document.getElementById('stage'),sc=document.getElementById('scroll');
const touch=matchMedia('(hover:none)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(top===window)st.style.height=sc.style.height='100vh';
// room for the whole laptop screen; smaller windows get the zoomed-in one
const big=()=>st.clientWidth>st.clientHeight&&st.clientHeight>=520;
// smaller screens zoom into the middle of the laptop's glass: how tall the glass is drawn, and the page size that fits the part you see
const slim=()=>{const w=st.clientWidth,h=st.clientHeight,part=h>w?.66:.94,H=Math.round(h*part);return{part,H,W:Math.min(w,Math.round(H*1.6))}};
// phone bodies are real millimetres / 80
const P=[
 {k:'sol',n:'SoL',mm:[76,165.7,7.9],r:.1,bz:[.03,.034,.052],frame:'#4b4d52',x:-2.75,z:1.15,ry:.26,nx:-1.2,w:"Offline Android journal. JavaScript, Vite, Tailwind CSS, Capacitor.",list:["Built the whole app in plain JavaScript, about 11,000 lines, with 5 screens and 7 entry types.", "Wrote the tool that cuts a PNG sticker sheet into single stickers, using only the canvas.", "Kept shipping after launch. It is now on its 11th release, v2.8."]},
 {k:'habing',n:'Habing Lahi',laptop:1,w:"Filipino heritage site. three.js, JavaScript, HTML and CSS.",list:["Sole developer for a team of five.", "Built a 3D voxel map of the islands that you can drag and filter by region.", "Added voxel scenes that move as you scroll, with ambient audio."],links:[['Visit the site','https://habing-lahi.vercel.app']]},
 {k:'mind',n:'MindCare',mm:[75.19,157.53,8.38],r:.135,bz:[.02,.022,.026],frame:'#23262b',x:2.7,z:1.0,ry:-.2,nx:0,w:"Group project. Android app and smartwatch companion.",list:["Reminds patients to take their medicine. They hold a button to confirm each dose.", "Alerts caregivers when a watch reading is out of range or the patient sends an SOS.", "I redesigned the main screens around the capsule mascot and built the medical profile."]},
 {k:'wika',shots:2,n:'Wika PH',mm:[71.5,149.6,7.95],r:.165,bz:[.021,.021,.021],frame:'#c3ccd6',ios:1,x:4.1,z:1.35,ry:-.36,nx:1.2,w:"App for learning Philippine languages. React Native, TypeScript.",list:["Built the welcome-back screens learners see after 3 and 7 days away.","Fixed lesson popups and a first-time tour that drifted off their targets on some phones.","Test Android builds on a Poco X8 Pro. Filed more than 10 bugs and checked each fix."],links:[['App Store','https://apps.apple.com/ph/app/wika-ph-filipino-languages/id6795520282']]},
 {k:'tape',n:'Meeting minutes app',tape:1,w:"Python, faster-whisper, Vulkan, Tesseract OCR, Gemini API.",list:["Transcribes meetings on my own PC, using its graphics card.", "Reads the text on screen every minute and matches it to the transcript.", "Writes the minutes as a Word file. About 30 minutes of work now takes 5."]},
 {k:'sheet',n:'Resume',sheet:1,w:'I plan and review the work myself. My tools are Claude, OpenCode and ChatGPT.',list:['Wika PH, Mobile Engineer and Android Quality Analyst, Oct 2026 to present.','ExoAsia Innovation Hub, AI-Native Software Intern, Jul to Sep 2026.',"TUP Manila, BS Computer Science, expected 2027. President's Lister and DOST-SEI scholar."],links:[['View resume','files/Dumalagan_Resume.pdf'],['Email me','mailto:reddumalagan@gmail.com'],['GitHub','https://github.com/Redd711'],['LinkedIn','https://www.linkedin.com/in/johnred-dumalagan-bb2092326/']]}];
// experience: the page holds still while the list runs past a marker on the middle line
// held sections: each gives [first stop, last stop, distance between stops]
const STEP=220,zones=[];let jump;
{const ex=document.querySelector('.exp'),win=ex.querySelector('.win'),ol=ex.querySelector('ol'),ln=ex.querySelector('.line'),li=[...ol.children],more=document.getElementById('more');let dots=[],len=0;
// first and last scroll position of the held section; one stop per job in between
const zone=()=>{const a=more.offsetTop+more.clientTop+ex.offsetTop;return[a,a+STEP*(li.length-1),STEP]};zones.push(zone);
// the list follows the scroll all the way; the stops are only where it comes to rest
const run=()=>{const n=li.length-1,p=Math.max(0,Math.min(n,(sc.scrollTop-zone()[0])/STEP)),k=Math.min(n-1,Math.floor(p)),y=dots[k]+(dots[k+1]-dots[k])*(p-k),cur=Math.round(p);ol.style.transform=ln.style.transform=`translateY(${-y}px)`;ln.firstChild.style.height=y+'px';li.forEach((l,i)=>{l.classList.toggle('on',dots[i]<=y+12);l.classList.toggle('cur',i==cur)})};
const fit=()=>{const f=win.clientHeight*.3;ol.style.top=f+'px';dots=li.map(l=>l.offsetTop);len=dots.at(-1);ln.style.top=f+li[0].querySelector('h3').offsetHeight/2+'px';ln.style.height=len+'px';ex.style.height=sc.clientHeight+STEP*(li.length-1)+'px';const last=li.at(-1);ex.nextElementSibling.style.marginTop=Math.min(0,win.offsetTop+f+last.offsetHeight-parseFloat(getComputedStyle(last).paddingBottom)+110-sc.clientHeight)+'px';run()};
ex.classList.add('pin');new ResizeObserver(fit).observe(ol);new ResizeObserver(fit).observe(win);sc.addEventListener('scroll',run,{passive:true})}
// thumbnails under a project swap its big picture
document.querySelectorAll('.snips').forEach(g=>{const b=[...g.children],i=[...g.closest('.says').querySelectorAll('article')].indexOf(g.closest('article')),big=document.querySelectorAll('.work .slide')[i].querySelector('img');b.forEach(x=>x.onclick=()=>{big.src=x.firstChild.src;big.alt=x.getAttribute('aria-label');b.forEach(y=>y.setAttribute('aria-pressed',y===x))})})
// projects: same hold, pictures slide with the scroll and the text swaps
{const wk=document.querySelector('.work'),more=document.getElementById('more'),pics=[...wk.querySelectorAll('.slide')],says=[...wk.querySelectorAll('article')],btn=[...wk.querySelectorAll('.index button')],dot=wk.querySelector('.index i'),n=pics.length-1,S=320;
const zone=()=>{const a=more.offsetTop+more.clientTop+wk.offsetTop;return[a,a+S*n,S]};zones.push(zone);
const run=()=>{const p=Math.max(0,Math.min(n,(sc.scrollTop-zone()[0])/S)),cur=Math.round(p),k=Math.min(n-1,Math.floor(p)),mid=b=>b.offsetLeft+7;
pics.forEach((e,i)=>e.style.transform=`translateY(${(i-p)*100}%)`);says.forEach((e,i)=>{const o=Math.max(0,1-Math.abs(i-p)*2.2);e.style.opacity=o;e.style.visibility=o?'visible':'hidden';e.style.transform=`translateY(${(i-p)*60}px)`});
btn.forEach((b,i)=>b.setAttribute('aria-pressed',i==cur));dot.style.transform=`translateX(${mid(btn[k])+(mid(btn[k+1])-mid(btn[k]))*(p-k)-7}px)`};
const fit=()=>{wk.style.height=sc.clientHeight+S*n+'px';run()};btn.forEach((b,i)=>b.onclick=()=>jump&&jump(zone()[0]+S*i));
wk.classList.add('pin');new ResizeObserver(fit).observe(sc);new ResizeObserver(fit).observe(wk.querySelector('.index'));sc.addEventListener('scroll',run,{passive:true})}
try{
let R;
try{R=new T.WebGLRenderer({antialias:true})}catch(e){window.__deskFail();throw e}
R.setPixelRatio(Math.min(devicePixelRatio,touch?1.5:2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;st.prepend(R.domElement);R.domElement.setAttribute('aria-hidden','true');
const S=new T.Scene();S.background=new T.Color('#0c0203');const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(36,1,.1,80);
await Promise.race([Promise.all(['800','700','500','400'].map(w=>document.fonts.load(w+' 100px "Schibsted Grotesk"'))).catch(()=>{}),new Promise(r=>setTimeout(r,3000))]);
function cv(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const wood=cv(2048,1024,(g,w,h)=>{g.fillStyle='#6d4329';g.fillRect(0,0,w,h);for(let b=0;b<5;b++){g.fillStyle=`rgba(${b%2?30:120},${b%2?14:70},${b%2?6:38},.16)`;g.fillRect(0,b*h/5,w,h/5)}
for(let i=0;i<1500;i++){const y=rnd()*h,a=rnd()*7,p=rnd()*9;g.strokeStyle=`rgba(${rnd()>.5?'32,14,6':'165,110,68'},${rnd()*.2})`;g.lineWidth=rnd()*2.2;g.beginPath();for(let x=0;x<=w;x+=64)g.lineTo(x,y+Math.sin(x/260+p)*a);g.stroke()}
g.fillStyle='rgba(14,5,2,.75)';for(let b=1;b<5;b++)g.fillRect(0,b*h/5,w,3)});
const tagT=cv(3072,256,(g,w,h)=>{g.fillStyle='#fff';g.letterSpacing='-2px';g.font='500 132px "Schibsted Grotesk"';g.fillText('I do the thinking and planning. AI helps me build.',34,150)});
// drawn shadows: crisp near the thing that casts them, softer lower down
const shade=(w,h,f)=>cv(w,h,(g)=>{for(const [b,a,z] of[[3,1,0],[10,0,1]]){const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.filter=`blur(${b}px)`;f(q);q.filter='none';q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';const m=q.createLinearGradient(0,0,0,h);m.addColorStop(.1,`rgba(0,0,0,${a})`);m.addColorStop(1,`rgba(0,0,0,${z})`);q.fillStyle=m;q.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';g.drawImage(c,0,0)}});
const nameT=shade(3072,600,g=>{g.scale(1,1.3);g.letterSpacing='-14px';g.font='800 400px "Schibsted Grotesk"';g.fillText('Red Dumalagan',20,318)});
const signT=shade(1024,1024,g=>{const p=new Path2D('M1 0H332A166.8 166.8 0 0 1 332 333.6H499V500H334A166 166 0 0 1 168 334V498H1V333A166 166 0 0 1 167 167H1Z');g.scale(1.4,1.4);g.translate(150,20);for(let i=0;i<=80;i++){g.fill(p);g.translate(-1.5,2)}});
const wallT=cv(4096,1638,(g,w,h)=>{g.fillStyle='#b9aca2';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){g.fillStyle=`rgba(${rnd()>.5?'255,250,244':'70,55,48'},${rnd()*.05})`;const r=rnd()*22;g.fillRect(rnd()*w,rnd()*h,r,r*.6)}
});
for(const t of[wood,wallT]){t.wrapS=t.wrapT=T.MirroredRepeatWrapping}wood.repeat.set(3,1.6);wallT.repeat.set(3,2);
const M=(c,r,m=0,x={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...x});
const add=(g,m,x,y,z,p=S)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
add(new RB(60,.3,12,3,.04),new T.MeshPhysicalMaterial({map:wood,bumpMap:wood,bumpScale:1.2,roughness:.5,clearcoat:.18,clearcoatRoughness:.45}),8,-.15,2.2);wood.repeat.set(4.5,1.6);
add(new T.PlaneGeometry(60,18),new T.MeshStandardMaterial({map:wallT,bumpMap:wallT,bumpScale:.8,roughness:.95}),8,7,-3.6);wallT.repeat.set(4,3);
// the name is the shadow of one solid bar under the picture light
const dark=map=>new T.MeshBasicMaterial({map,color:'#17100d',transparent:true,opacity:0,toneMapped:false,depthWrite:false});
const NAME="M46 380V99H189Q290 99 290 183Q290 267 179 267H117V380ZM117 213H184Q201 213 211 206Q221 198 221 183Q221 169 211 161Q201 153 182 153H117;M218 380 134 248H212L297 380;M417 385Q386 385 360 372Q334 358 319 333Q303 308 303 274Q303 240 318 216Q333 191 359 177Q385 164 417 164Q435 164 453 169Q471 174 487 188Q502 201 511 226Q521 250 521 288H347V252H460L455 261Q453 243 448 232Q442 220 434 215Q425 210 415 210Q401 210 392 218Q383 227 378 241Q374 256 374 274Q374 302 384 319Q394 336 416 336Q430 336 440 329Q450 322 456 306L517 321Q510 344 494 358Q478 372 458 379Q437 385 417 385;M617 385Q590 385 570 372Q551 359 540 334Q530 309 530 274Q530 239 541 214Q551 190 571 177Q590 164 618 164Q642 164 660 175Q677 186 689 210L682 210V87H751V380H686V338L686 341Q675 364 657 375Q640 385 617 385ZM643 334Q655 334 665 328Q675 321 680 308Q686 294 686 275Q686 245 674 230Q661 214 643 214Q624 214 613 231Q602 247 602 275Q602 303 613 319Q624 334 643 334;M851 380V99H968Q1019 99 1051 115Q1083 132 1099 163Q1114 194 1114 239Q1114 285 1098 316Q1082 348 1050 364Q1017 380 967 380ZM922 320H960Q1040 320 1040 239Q1040 213 1031 195Q1023 177 1005 168Q987 159 960 159H922;M1205 385Q1180 385 1164 374Q1148 362 1141 342Q1134 322 1134 296V169H1203V287Q1203 313 1211 324Q1219 335 1235 335Q1243 335 1251 330Q1259 326 1265 315Q1271 304 1271 283V169H1339V380H1273V331L1274 339Q1264 362 1247 373Q1229 385 1205 385;M1377 380V169H1443V202Q1453 183 1469 173Q1485 164 1506 164Q1529 164 1544 174Q1559 185 1566 206Q1579 183 1597 173Q1615 164 1634 164Q1667 164 1684 187Q1701 209 1701 253V380H1632V251Q1632 242 1630 233Q1628 225 1623 220Q1618 214 1608 214Q1596 214 1588 223Q1580 232 1577 246Q1573 261 1573 279V380H1505V251Q1505 242 1503 233Q1501 225 1496 220Q1490 214 1481 214Q1468 214 1460 223Q1453 231 1449 246Q1445 261 1445 279V380;M1797 385Q1777 385 1759 379Q1742 372 1731 358Q1720 344 1720 321Q1720 297 1734 281Q1748 265 1773 258Q1799 250 1834 250H1861L1858 256V244Q1858 225 1851 216Q1845 207 1829 207Q1815 207 1807 215Q1800 222 1797 238L1729 227Q1733 209 1745 195Q1757 180 1779 172Q1800 163 1833 163Q1862 163 1883 172Q1903 181 1914 201Q1925 222 1925 259V320Q1925 327 1927 329Q1929 331 1935 331H1944V380H1913Q1887 380 1874 367Q1861 354 1861 330V322L1873 327Q1871 336 1866 346Q1861 356 1853 365Q1845 374 1831 379Q1817 385 1797 385ZM1817 340Q1830 340 1839 335Q1848 329 1853 318Q1858 308 1858 293V287H1837Q1818 287 1808 292Q1798 297 1794 304Q1790 311 1790 317Q1790 321 1792 327Q1794 332 1800 336Q1806 340 1817 340;M2021 380Q1993 380 1979 367Q1965 355 1965 330V87H2034V320Q2034 327 2035 329Q2037 331 2043 331H2058V380;M2139 385Q2119 385 2102 379Q2084 372 2073 358Q2062 344 2062 321Q2062 297 2076 281Q2090 265 2116 258Q2141 250 2176 250H2204L2200 256V244Q2200 225 2194 216Q2187 207 2172 207Q2157 207 2150 215Q2142 222 2140 238L2072 227Q2075 209 2087 195Q2100 180 2121 172Q2143 163 2176 163Q2205 163 2225 172Q2246 181 2257 201Q2268 222 2268 259V320Q2268 327 2270 329Q2272 331 2278 331H2286V380H2256Q2229 380 2216 367Q2203 354 2203 330V322L2216 327Q2213 336 2209 346Q2204 356 2196 365Q2187 374 2174 379Q2160 385 2139 385ZM2160 340Q2173 340 2182 335Q2191 329 2196 318Q2201 308 2201 293V287H2180Q2161 287 2151 292Q2140 297 2136 304Q2132 311 2132 317Q2132 321 2134 327Q2137 332 2142 336Q2148 340 2160 340;M2395 461Q2343 461 2317 448Q2291 434 2291 406Q2291 388 2300 378Q2310 367 2323 363Q2316 358 2312 350Q2308 342 2308 333Q2308 321 2316 312Q2323 303 2338 299Q2322 289 2314 274Q2305 258 2305 239Q2305 217 2317 200Q2328 183 2349 173Q2370 164 2398 164Q2426 164 2447 173Q2467 183 2479 200Q2491 217 2491 239Q2491 261 2479 278Q2468 295 2447 305Q2426 314 2398 314H2385Q2368 314 2368 323Q2368 331 2386 331H2428Q2449 331 2464 336Q2479 341 2489 350Q2499 359 2504 371Q2509 383 2509 397Q2509 429 2482 445Q2456 461 2401 461ZM2397 420H2402Q2440 420 2440 397Q2440 389 2433 383Q2427 377 2409 377H2385Q2375 377 2367 382Q2359 387 2359 399Q2359 409 2368 415Q2377 420 2397 420ZM2398 272Q2412 272 2420 264Q2427 255 2427 239Q2427 224 2420 215Q2412 206 2398 206Q2384 206 2376 215Q2369 224 2369 239Q2369 255 2376 264Q2384 272 2398 272;M2428 197V176Q2428 151 2442 138Q2456 126 2484 126H2502V174H2477Q2471 174 2469 177Q2467 179 2467 185V197;M2592 385Q2572 385 2555 379Q2537 372 2526 358Q2515 344 2515 321Q2515 297 2529 281Q2543 265 2569 258Q2594 250 2629 250H2657L2653 256V244Q2653 225 2647 216Q2640 207 2625 207Q2610 207 2603 215Q2595 222 2593 238L2524 227Q2528 209 2540 195Q2552 180 2574 172Q2596 163 2629 163Q2658 163 2678 172Q2699 181 2710 201Q2721 222 2721 259V320Q2721 327 2723 329Q2725 331 2731 331H2739V380H2709Q2682 380 2669 367Q2656 354 2656 330V322L2668 327Q2666 336 2662 346Q2657 356 2649 365Q2640 374 2626 379Q2613 385 2592 385ZM2613 340Q2625 340 2635 335Q2644 329 2649 318Q2654 308 2654 293V287H2633Q2614 287 2604 292Q2593 297 2589 304Q2585 311 2585 317Q2585 321 2587 327Q2589 332 2595 336Q2601 340 2613 340;M2762 380V169H2828V218L2827 209Q2837 187 2854 176Q2872 164 2896 164Q2921 164 2937 175Q2953 187 2960 207Q2967 228 2967 253V380H2898V257Q2898 236 2892 225Q2886 214 2870 214Q2850 214 2840 232Q2830 250 2830 289V380";
const glyph=c=>{const p=new T.Path();let x=0,y=0;for(const [,k,a] of c.matchAll(/([MLHVQ])([^MLHVQ]*)/g)){const n=a.match(/-?\d+/g).map(Number);if(k=='H')for(x of n)p.lineTo(x,-y);else if(k=='V')for(y of n)p.lineTo(x,-y);else for(let i=0;i<n.length;i+=k=='Q'?4:2){if(k=='Q'){p.quadraticCurveTo(n[i],-n[i+1],n[i+2],-n[i+3]);x=n[i+2];y=n[i+3]}else{x=n[i];y=n[i+1];p[k=='M'?'moveTo':'lineTo'](x,-y)}}}return p};
// a real slab with the name cut right through it: feet of the letters at the front, tops toward the wall. Keep it thin and deep: from this low view a thicker one shows only the insides of the cuts
const bar=(()=>{const cut=NAME.split(';').map(s=>s.split('Z').filter(Boolean).map(glyph)),box=new T.Shape([[0,-500],[2986,-500],[2986,-62],[0,-62]].map(v=>new T.Vector2(...v)));box.holes=cut.map(c=>c[0]);
 const g=new T.ExtrudeGeometry([box,...cut.flatMap(c=>c.slice(1).map(h=>new T.Shape(h.getPoints(10))))],{depth:1,bevelEnabled:false,curveSegments:10});
 g.rotateX(-Math.PI/2);g.translate(-1536,0,-62);g.scale(1/3072,.0055,.2/438);
 const n=g.attributes.normal,P=g.attributes.position,c=[],C=['#ff3c78','#d81b5a','#8a1039','#a5134a'].map(v=>new T.Color(v));for(let i=0;i<P.count;i++){const k=Math.abs(n.getY(i))>.5?1:P.getZ(i)>.2-1e-5?0:n.getZ(i)>.5?2:3;C[k].toArray(c,i*3)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));return new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}))})();
const nm=new T.Group(),nameS=new T.Mesh(new T.PlaneGeometry(1,600/3072),dark(nameT)),tagM=new T.MeshStandardMaterial({map:tagT,color:'#210e0c',transparent:true,opacity:0,roughness:.95}),tagl=new T.Mesh(new T.PlaneGeometry(1,1/12),tagM);
nameS.position.y=-300/3072;tagl.position.y=-.215;nm.add(nameS,tagl,bar);S.add(nm);
const steel=M('#8d8a88',.32,1),black=M('#121112',.42,.3),red=M('#a30f22',.3,.25,{clearcoat:1,clearcoatRoughness:.18});
// lamp
const L=new T.Group();L.position.set(-4.75,0,-.5);L.scale.setScalar(1.25);S.add(L);
add(new T.CylinderGeometry(.44,.47,.1,64),red,0,.05,0,L);
const rod=(a,b,r=.032,m=steel)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),o=add(new T.CylinderGeometry(r,r,A.distanceTo(B),20),m,0,0,0,L);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize())};
for(const z of[-.06,.06]){rod([0,.1,z],[-.42,1.35,z],.022);rod([-.42,1.35,z],[.52,2.12,z],.022)}
for(const p of[[0,.14],[-.42,1.35],[.52,2.12]]){const k=add(new T.CylinderGeometry(.075,.075,.2,28),black,p[0],p[1],0,L);k.rotation.x=Math.PI/2}
const H=new T.Group();H.position.set(.62,2.08,0);H.rotation.z=.42;L.add(H);
const sh=new T.LatheGeometry([[.1,.12],[.15,.1],[.19,-.02],[.3,-.22],[.44,-.42],[.45,-.44]].map(p=>new T.Vector2(...p)),72);
add(sh,M('#a30f22',.3,.25,{clearcoat:1,side:T.DoubleSide}),0,0,0,H);add(new T.CylinderGeometry(.1,.12,.16,32),black,0,.16,0,H);
const bulbM=new T.MeshBasicMaterial({color:'#ff5a50',toneMapped:false});const bulb=add(new T.SphereGeometry(.13,32,24),bulbM,0,-.24,0,H);bulb.castShadow=false;
const cord=add(new T.CylinderGeometry(.007,.007,.62,8),steel,.2,-.62,.1,H);cord.rotation.z=-.42;const pull=add(new T.SphereGeometry(.045,20,16),M('#e8ddd0',.4),.074,-.903,.1,H);
const spot=(x,y,z,tx,ty,tz,a,pn)=>{const s=new T.SpotLight('#fff',1,0,a,pn,1.6);s.position.set(x,y,z);s.target.position.set(tx,ty,tz);S.add(s,s.target);return s};
const shadow=(l,r)=>{l.castShadow=true;const s=touch?1024:2048;l.shadow.mapSize.set(s,s);l.shadow.radius=r;l.shadow.bias=-.0006;l.shadow.normalBias=.02;l.shadow.camera.near=.25};
const key=spot(-3.6,4,.3,-.9,-.2,1.2,1.15,.8);shadow(key,8);H.traverse(o=>o.castShadow=false);
const wash=spot(-1.6,8,5,.2,2,-2.4,.8,1),fill=new T.HemisphereLight('#fff','#7a5a48',0);S.add(fill);
const over=spot(1.5,8,5,.8,0,0,.8,1);shadow(over,9);
// the picture light: high and close to the wall, never moves; its shadows are drawn
const pic=spot(.9,13,-1.7,.9,4,-3.6,.93,.8);
const lp=(f)=>{const s=new T.Shape(),X=x=>(x-250)/500,Y=y=>(250-y)/500;f(s,(x,y)=>s.moveTo(X(x),Y(y)),(x,y)=>s.lineTo(X(x),Y(y)),(x,y,r,a,b,cw)=>s.absarc(X(x),Y(y),r/500,a,b,cw));return s},HP=Math.PI/2;
const LG=lp((s,m,l,a)=>{m(1,0);l(332,0);a(332,166.8,166.8,HP,-HP,true);l(499,333.6);l(499,500);l(334,500);a(334,334,166,-HP,-2*HP,true);l(168,498);l(1,498);l(1,333);a(167,333,166,2*HP,HP,true);l(1,167);l(1,0)}),LD=lp((s,m,l,a)=>{m(338.5,45);a(338.5,167.7,122.7,HP,-HP,true);l(338.5,45)});
const ex=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:48});
const sign=new T.Group();S.add(sign);const sf=new T.MeshBasicMaterial({color:'#ff3c78',toneMapped:false}),ss=M('#8c1238',.4,.2);
add(ex(LG,.075),[sf,ss],0,0,0,sign);add(ex(LD,.079),new T.MeshBasicMaterial({color:'#222222',toneMapped:false}),0,0,0,sign);
const signS=new T.Mesh(new T.PlaneGeometry(1.4628,1.4628),dark(signT));signS.position.set(-.0637,-.1914,.002);sign.add(signS);const halo=new T.PointLight('#ff3c78',1,7,1.5);halo.position.set(0,0,.55);sign.add(halo);
const items=[],hits=[];
const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const face=(w,h,r)=>{const g=new T.ShapeGeometry(rr(w,h,r),16),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const slab=(w,h,d,r,b)=>{const g=new T.ExtrudeGeometry(rr(w-2*b,h-2*b,r-b),{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:20});g.translate(0,0,-(d-2*b)/2);return g};
const tl=new T.TextureLoader();let got=0,started_=false;window.__deskLoad(.2);
const U=f=>(window.IMGS||{})[f]||f,shots=p=>p.pics||[1,2,3,4].slice(0,p.shots||4).map(n=>'images/'+p.k+(n>1?'-'+n:'')+'.jpg');
const tex=async f=>{const t=await tl.loadAsync(U(f));t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;if(!started_)window.__deskLoad(.2+.7*Math.min(1,++got/7));return t};
async function glass(p,w,h,r,z,par){if(!p.laptop){const lt=await tex('images/'+p.k+'-logo.jpg');const lo=add(face(w,h,r),new T.MeshBasicMaterial({map:lt,toneMapped:false}),0,(p.bz[2]-p.bz[1])/2,z-.0005,par);lo.castShadow=lo.receiveShadow=false}const t=await tex(p.laptop&&big()?'images/lap.jpg':shots(p)[0]);const m=new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,opacity:0});const o=add(face(w,h,r),m,0,0,z,par);o.castShadow=o.receiveShadow=false;return m}
let lid;const riser=new T.Group();S.add(riser);{const wm=new T.MeshPhysicalMaterial({map:wood,roughness:.55});add(new RB(4.5,.14,2.9,3,.03),wm,0,1.43,0,riser);for(const x of[-2.1,2.1])add(new RB(.14,1.36,2.7,3,.03),wm,x,.68,0,riser)}
// tape recorder with printed minutes
const C=new T.Group();C.position.set(-4.12,0,1.2);C.rotation.y=.24;S.add(C);
add(new RB(1.35,.26,.86,6,.05),M('#272426',.45,.35),0,.15,0,C);add(new RB(1.22,.02,.5,3,.008),steel,0,.285,-.13,C);
const reels=[-.33,.33].map(x=>{const r=new T.Group();r.position.set(x,.305,-.13);C.add(r);add(new T.CylinderGeometry(.215,.215,.025,56),M('#35120f',.35),0,0,0,r);add(new T.CylinderGeometry(.09,.09,.045,40),M('#e6dccf',.45),0,0,0,r);for(let k=0;k<3;k++){const b=add(new RB(.018,.05,.07,2,.004),black,Math.sin(k*2.094)*.045,.005,Math.cos(k*2.094)*.045,r);b.rotation.y=k*2.094}return r});
for(let i=0;i<5;i++)add(new RB(.15,.06,.13,3,.015),i==0?red:M('#d8cdbf',.45),-.44+i*.19,.29,.27,C);
const paperT=cv(512,768,(g,w,h)=>{g.fillStyle='#f3ece0';g.fillRect(0,0,w,h);g.fillStyle='#33241f';g.font='700 42px "Schibsted Grotesk"';g.fillText('Meeting minutes',44,90);g.font='400 25px "Schibsted Grotesk"';['Audio transcribed on my own PC.','On-screen text read every minute.','Gemini writes the summary.','','About 30 minutes of work,','now about 5.'].forEach((s,i)=>g.fillText(s,44,160+i*46))});
const pg=new T.PlaneGeometry(.62,.93,1,20);pg.rotateX(-Math.PI/2);for(let i=0,p=pg.attributes.position;i<p.count;i++)p.setY(i,.012+Math.max(0,-p.getZ(i)-.2)**2*.5);pg.computeVertexNormals();
const paper=add(pg,new T.MeshStandardMaterial({map:paperT,roughness:.9,side:T.DoubleSide}),-.15,0,.92,C);paper.rotation.y=-.1;
// printed resume sheet, flat in front of the laptop
const SH=new T.Group();S.add(SH);
const sheetT=cv(960,1358,(g,w,h)=>{g.fillStyle='#f3ece0';g.fillRect(0,0,w,h);g.fillStyle='#1d1410';g.letterSpacing='-12px';g.font='800 215px "Schibsted Grotesk"';g.fillText('Resume',52,300);g.letterSpacing='0px';g.font='700 92px "Schibsted Grotesk"';g.fillText('Red Dumalagan',52,452);g.font='700 56px "Schibsted Grotesk"';['Wika PH','Oct 2026 to present','ExoAsia Innovation Hub','AI-Native Software Intern','TUP Manila,','BS Computer Science',"President's Lister",'DOST-SEI scholar'].forEach((s,i)=>g.fillText(s,52,590+i*84))});sheetT.anisotropy=16;
const sgp=new T.PlaneGeometry(.95,1.343,1,24);
for(let i=0,p2=sgp.attributes.position;i<p2.count;i++)p2.setZ(i,Math.max(0,p2.getY(i)-.2)**2*.5);
sgp.computeVertexNormals();
const sheet=new T.Mesh(sgp,new T.MeshBasicMaterial({map:sheetT,toneMapped:false,side:T.DoubleSide}));sheet.castShadow=true;SH.add(sheet);
for(const [i,p] of P.entries()){let g;
 if(p.tape)g=C;else if(p.sheet)g=SH;else{g=new T.Group();S.add(g)}
 const it={g,p,a:0,on:0,wake:0};
 if(p.laptop){const alu=M('#8b8d91',.38,.9),W=3.9,D=2.7;
 const b=add(slab(W,D,.13,.13,.03),alu,0,.085,0,g);b.rotation.x=-Math.PI/2;
 const well=add(face(3.42,1.28,.05),M('#1a1b1d',.6,.3),0,.152,-.42,g);well.rotation.x=-Math.PI/2;
 const kg=new RB(.205,.03,.185,2,.02),km=M('#0d0d0f',.5,.1);const keys=new T.InstancedMesh(kg,km,70);const mt=new T.Matrix4();let n=0;for(let r=0;r<5;r++)for(let c=0;c<14;c++)keys.setMatrixAt(n++,mt.makeTranslation(-1.56+c*.24,.163,-.92+r*.235));g.add(keys);
 const sp=add(new RB(1.4,.032,.19,2,.02),km,-.1,.166,.255,g);well.scale.y=1.12;
 const tp=add(face(1.5,.74,.05),M('#7c7e82',.3,.85),0,.1525,.84,g);tp.rotation.x=-Math.PI/2;
 lid=new T.Group();lid.position.set(0,.15,-D/2+.04);g.add(lid);
 add(slab(W,D-.05,.065,.13,.02),alu,0,D/2-.02,-.035,lid);const bz=add(face(W-.05,D-.1,.11),M('#030303',.12,.1),0,D/2-.02,-.0015,lid);bz.castShadow=false;
 const lg=new T.Group();lg.position.set(0,D/2,-.0685);lg.rotation.y=Math.PI;lg.rotation.z=Math.PI;lg.scale.set(.52,.52,.1);lid.add(lg);const e1=add(ex(LG,.03),new T.MeshBasicMaterial({color:'#ff3c78',toneMapped:false}),0,0,0,lg),e2=add(ex(LD,.036),M('#17181a',.4,.3),0,0,0,lg);e1.castShadow=e2.castShadow=false;
 it.m=await glass(p,W-.17,(W-.17)*.625,.06,.0005,lid);lid.children.at(-1).position.y=D/2+.0;
 it.l=new T.PointLight('#9ec0ff',0,2.4,1.6);it.l.position.set(0,.7,1);lid.add(it.l)}
 else if(p.tape||p.sheet){
 it.l=new T.PointLight('#fff0dc',0,3,1.7);g.add(it.l);it.l.position.set(0,p.tape?.7:.45,p.tape?0:.4)}
 else{const [w,h,d]=p.mm.map(v=>v/80),[bs,bt,bb]=p.bz;it.h=h;
 add(slab(w,h,d,p.r+.012,.014),M(p.frame,.3,.85),0,0,0,g);
 const gl=add(face(w-.014,h-.014,p.r),M('#030304',.08,.1,{clearcoat:1}),0,0,d/2+.001,g);gl.castShadow=false;
 it.m=await glass(p,w-2*bs,h-bt-bb,p.r-bs*.7,d/2+.002,g);g.children.at(-1).position.y=(bb-bt)/2;
 const cz=d/2+.004;if(p.ios){const o=add(face(.26,.076,.038),M('#000',.1),0,h/2-.1,cz,g);o.castShadow=false}else{const o=add(new T.CircleGeometry(p.k=='sol'?.021:.018,28),M('#000',.1),0,h/2-.078,cz,g);o.castShadow=false}
 // side buttons
 const bm=M(p.frame,.35,.85);add(new RB(.012,.2,.035,2,.005),bm,w/2+.003,h*.12,0,g);add(new RB(.012,.34,.035,2,.005),bm,p.ios?-w/2-.003:w/2+.003,h*.27,0,g);
 it.l=new T.PointLight(['#fff0dc','','#dffbe9','#cbb6ff'][i]||'#fff0dc',0,3,1.7);it.l.position.z=.55;g.add(it.l);
 const s=new T.Group();S.add(s);it.s=s;add(new RB(.74,.05,.75,4,.02),steel,0,.025,-.22,s);add(new RB(.62,.06,.17,4,.02),black,0,.085,.1,s);const bk=add(new RB(.2,1.2,.035,4,.015),steel,0,.6,-.33,s);bk.rotation.x=-.3}
 const tag=document.createElement('div');tag.className='tag';tag.setAttribute('aria-hidden','true');tag.textContent=p.n;it.tag=tag;items.push(it);
 g.traverse(o=>{if(o.isMesh){o.userData.i=i;hits.push(o)}})}
// tab and toolbar icons use fills only: Chrome garbles SVG strokes on the tilted screen when it repaints
// the laptop shows a browser: five web projects as tabs, each with its own launch page from pages.js
// the texts and pics here feed the phone panel; keep the facts the same in both
const A=[
 {n:'Habing Lahi',bg:'#0d2b45',ink:'#f6e7c8',hi:'#e8b04a',i:'<path d="M32 10 52 21V43L32 54 12 43V21Z" fill="#e8b04a"/><path d="M32 32 52 21V43L32 54Z" fill="#a8452c"/><path d="M32 32 12 21V43L32 54Z" fill="#3f7f73"/>'},
 {n:'EventHive',bg:'#ffd23c',ink:'#3a0d0a',hi:'#b3191d',what:'Campus event finder. HTML, CSS, JavaScript, PostgreSQL.',list:['Built with classmates, for events across the whole campus.','I designed and built the admin dashboard on my own.','Passwords are hashed, and only admins can open the admin pages.'],links:[['Visit the site','https://tup-eventhive.vercel.app']],pics:['eventhive','eventhive-2','eventhive-3','eventhive-4'],i:'<path d="M32 8 52 20V44L32 56 12 44V20Z" fill="#b3191d"/><path d="M32 21 42 27V38L32 44 22 38V27Z" fill="#ffd23c"/>'},
 {n:'PeerNotes',bg:'#4a3fb5',ink:'#eafff3',hi:'#8df0c0',what:'Anonymous note sharing. Node.js, Express, PostgreSQL, Gemini API.',list:['Students share notes without giving a name.','Gemini checks each post on the server before it goes up.','Live on Vercel.'],links:[['Visit the site','https://peer-notes.vercel.app']],pics:['peernotes','peernotes-2'],i:'<path d="M14 10H42L52 20V54H14Z" fill="#8df0c0"/><path d="M22 26H44V30H22ZM22 34H44V38H22ZM22 42H36V46H22Z" fill="#4a3fb5"/>'},
 {n:'UPHSL chatbot',bg:'#a9c8ff',ink:'#10264d',hi:'#1f4fa8',what:'School chatbot. JavaScript, HTML, CSS, Gemini API.',list:['Answers questions from senior high students and people who want to enroll.','Works on phones and laptops.','The chat page and the Gemini backend run separately on Vercel.'],links:[['Visit the site','https://shs-chatbot-eta.vercel.app']],pics:['chatbot-3'],i:'<path d="M8 12H56V44H30L18 55V44H8Z" fill="#1f4fa8"/><path d="M19 25H24V31H19ZM29.500 25H34.500V31H29.500ZM40 25H45V31H40Z" fill="#fff"/>'},
 {n:'Time&Space',bg:'#1c6b3e',ink:'#f1fff5',hi:'#ffcf33',what:'Parking slot detection, by a team of three. Python, RF-DETR, Docker, Roboflow.',list:['Trained the model on about 1,600 images.','Right 95.3% of the time in testing.','Runs offline in Docker and checks the lot about once a second.'],links:[],pics:['timespace','timespace-2','timespace-3'],i:'<path d="M10 8H54V56H10Z" fill="#ffcf33"/><path d="M21.500 48V14.500H35A12 12 0 0 1 35 38.500H28.500V48Z" fill="#26272b"/><path d="M28.500 21.500H35A5 5 0 0 1 35 31.500H28.500Z" fill="#ffcf33"/>'}];
const img=n=>'images/'+n+'.jpg',lapP=P[1];let app=0;
Object.assign(A[0],{what:lapP.w,list:lapP.list,links:lapP.links,pics:['habing','habing-2','habing-3','habing-4']});
const dk=document.createElement('div');dk.id='desk';dk.setAttribute('role','group');dk.setAttribute('aria-label','Laptop screen');st.querySelector('#home').before(dk);
dk.innerHTML=`<div class="world"></div><i class="thumb"></i><div class="tabs"><svg viewBox="0 0 500 500" aria-hidden="true"><path fill="#ff3c78" d="M1 0H332A166.800 166.800 0 0 1 332 333.600H499V500H334A166 166 0 0 1 168 334V498H1V333A166 166 0 0 1 167 167H1Z"/><path fill="#222" d="M338.500 45A122.700 122.700 0 0 1 338.500 290.400Z"/></svg>${A.map(a=>`<button class="tab"><svg viewBox="-6 -6 76 76" style="background:${a.bg}" aria-hidden="true">${a.i}</svg><span>${a.n.replace('&','&amp;')}</span></button>`).join('')}<button class="ib" aria-label="Close the laptop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.700 4.300 12 10.600 18.300 4.300 19.700 5.700 13.400 12 19.700 18.300 18.300 19.700 12 13.400 5.700 19.700 4.300 18.300 10.600 12 4.300 5.700Z"/></svg></button></div><div class="tools"><button class="ib" aria-label="Previous tab"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11H6.400L11.700 5.700 10.300 4.300 2.600 12 10.300 19.700 11.700 18.300 6.400 13H20Z"/></svg></button><button class="ib" aria-label="Next tab"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11H17.600L12.300 5.700 13.700 4.300 21.400 12 13.700 19.700 12.300 18.300 17.600 13H4Z"/></svg></button><button class="ib" aria-label="Reload, back to the top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.500 12A8.500 8.500 0 1 1 17.670 5.650L16.330 7.150A6.500 6.500 0 1 0 18.500 12ZM16.500 2.500H18.500V8H13V6H16.500Z"/></svg></button><p class="url"></p></div>`;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e},tabs=[...dk.querySelectorAll('.tab')],world=dk.querySelector('.world');let wy=0,wg=0,wt=0,wr=0;
const link=([t,h])=>{const a=el('a','',t);a.href=h;if(/^https?:|\.pdf$/i.test(h)){a.target='_blank';a.rel='noopener'}return a};
let unmount=null;
function openApp(i){app=(i+A.length)%A.length;const a=A[app];Object.assign(lapP,{w:a.what,list:a.list,links:a.links,pics:a.pics.map(img)});dk.style.setProperty('--bg',a.bg);
 // a project with no public site says so in the address bar
 const at=a.links.find(l=>/^https:/.test(l[1])),u=at?link([at[1].replace('https://',''),at[1]]):el('span','','No public site, it runs offline');dk.querySelector('.url').replaceChildren(u);
 unmount?.();const pg=el('div','page p'+app);pg.innerHTML=pages[app].html(U);world.replaceChildren(pg);world.scrollTop=wy=wg=0;unmount=pages[app].mount?.(pg,world);mark();
 tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k==app));
 const it=items[1];if(it){it.tx=[];it.n=0;if(!big())show(1,0)}}
tabs.forEach((b,i)=>b.onclick=()=>openApp(i));
[()=>$('#back').click(),()=>openApp(app-1),()=>openApp(app+1),()=>openApp(app)].forEach((f,i)=>dk.querySelectorAll('.ib')[i].onclick=f);
const mark=()=>{const h=world.clientHeight,k=h/world.scrollHeight,t=dk.querySelector('.thumb').style;t.top=world.offsetTop+world.scrollTop*k+'px';t.height=h*k+'px'};world.addEventListener('scroll',mark);
// the wheel and keys scroll the open tab, eased like the rest of the site
const wgo=y=>{wg=Math.max(0,Math.min(world.scrollHeight-world.clientHeight,y));if(!wr){wy=world.scrollTop;wt=performance.now();wr=requestAnimationFrame(wrun)}};
const wrun=n=>{wy+=(wg-wy)*(1-Math.exp(-Math.min(n-wt,50)/90));wt=n;if(Math.abs(wg-wy)<.5)wy=wg;world.scrollTop=wy;wr=wy===wg?0:requestAnimationFrame(wrun)};
dk.addEventListener('wheel',e=>{if(e.ctrlKey)return;e.preventDefault();const k=dk.getBoundingClientRect().width/dk.offsetWidth;wgo((wr?wg:world.scrollTop)+e.deltaY*(e.deltaMode==1?40:e.deltaMode==2?800:1)/k)},{passive:false});
addEventListener('keydown',e=>{if(!dk.classList.contains('on')||e.ctrlKey||e.altKey||e.metaKey||(e.key==' '&&e.target.closest?.('button,a')))return;const h=world.clientHeight*.86,k={ArrowDown:160,ArrowUp:-160,PageDown:h,PageUp:-h,' ':e.shiftKey?-h:h,Home:-1e6,End:1e6}[e.key];if(k){e.preventDefault();wgo((wr?wg:world.scrollTop)+k)}});
// lay the page exactly on the laptop's glass: all of it (1600 x 1000), or the middle part on small screens
let DW=1600,DH=1000,part=1;
function fit(){const b=big(),z=slim();dk.classList.toggle('slim',!b);DW=b?1600:z.W;DH=b?1000:z.H;part=b?1:z.W/(z.H*1.6);dk.style.width=DW+'px';dk.style.height=DH+'px';mark()}
const Q=[[-1,1],[1,1],[1,-1],[-1,-1]];
function lay(){const w=st.clientWidth,h=st.clientHeight,c=Q.map(([x,y])=>{const v=lid.localToWorld(new T.Vector3(x*1.865*part,1.35+y*1.1656,.002)).project(cam);return[(v.x+1)/2*w,(1-v.y)/2*h]});
 const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=c,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy_=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy_)/D,k=(dx1*sy_-sx*dy1)/D;
 dk.style.transform=`matrix3d(${[(x1-x0+g*x1)/DW,(y1-y0+g*y1)/DW,0,g/DW,(x3-x0+k*x3)/DH,(y3-y0+k*y3)/DH,0,k/DH,0,0,1,0,x0,y0,0,1].join()})`}
const grp={x:0};let white=1,wa=white,sel=-1,last_=sel,hov=-1,seated=false,woke=0,open_=0;
const $=s=>document.querySelector(s);
// more screens per device: click a small picture, or the device itself
async function show(i,n){const it=items[i],p=it.p;if(!it.m)return;it.n=n;if(sel==i)[...$('#snips').children].forEach((b,k)=>b.setAttribute('aria-pressed',k==n));it.tx??=[it.m.map];const t=it.tx[n]??=await tex(shots(p)[n]);if(it.n==n)it.m.map=t}
// opening locks the page, so first bring the desk fully back into view
function ui(){if(sel>=0)go(seatAt());if(sel!=1&&app&&big())openApp(0);/* the still picture shows the first tab, so reopen on it */st.classList.toggle('white',!!white);st.classList.toggle('lap',sel==1);st.classList.toggle('open',sel>=0);sc.classList.toggle('lock',sel>=0);if(sel>=0){last_=sel;group();const p=P[sel];$('#panel h2').textContent=sel==1?A[app].n:p.n;$('#plist').replaceChildren(...(p.list||[]).map(s=>{const li=document.createElement('li');li.textContent=s;return li}));$('#panel .what').textContent=p.w;$('#snips').className=p.laptop?'lap':'';$('#snips').replaceChildren(...(items[sel].m&&shots(p)[1]?shots(p):[]).map((f,k)=>{const b=document.createElement('button'),im=new Image();im.src=U(f);im.alt='';b.setAttribute('aria-label',p.n+', screen '+(k+1)+' of '+shots(p).length);b.setAttribute('aria-pressed',k==(items[sel].n||0));b.append(im);b.onclick=()=>show(sel,k);return b}));$('#plinks').replaceChildren(...(p.links||[]).map(link));}}
const seatAt=()=>document.getElementById('track').offsetHeight-sc.clientHeight*1.5;
// one eased scroll for wheel, keys and buttons, on purpose also with reduced motion (Red's call); touch keeps the phone's own momentum
// a spring, so a new target mid-way bends the movement instead of restarting it
let sy=0,sv=0,sg=0,sr=0,sl=0,idle=0,touching=false;
const inZone=y=>zones.map(f=>f()).find(([a,z])=>y>=a-1&&y<=z+1);
const glide=n=>{const d=Math.min(n-sl,50)/1000,w=inZone(sg)&&inZone(sy)?.[0]===inZone(sg)[0]?9:15,x=sy-sg,t=(sv+w*x)*d,q=Math.exp(-w*d);sl=n;sv=(sv-w*t)*q;sy=sg+(x+t)*q;if(Math.abs(sg-sy)<.5&&Math.abs(sv)<8){sy=sg;sv=0}sc.scrollTop=sy;sr=sy===sg?0:requestAnimationFrame(glide)};
const go=y=>{sg=Math.max(0,Math.min(sc.scrollHeight-sc.clientHeight,y));if(!sr){sy=sc.scrollTop;sv=0;sl=performance.now();sr=requestAnimationFrame(glide)}};
const by=d=>{const at=sr?sg:sc.scrollTop,q=inZone(at);let y=at+d;
 if(q){const[a,z,s]=q,r=(at-a)/s;if(Math.abs(d)>=50){const k=d>0?Math.floor(r+.01)+1:Math.ceil(r-.01)-1;if(k>=0&&a+k*s<=z+1)y=a+k*s}}
 else for(const f of zones){const[a,z]=f();if(at<a&&y>a)y=a;else if(at>z&&y<z)y=z}
 go(y)};
// trackpad and touch move freely, then settle on the nearest job
const settle=()=>{const at=sr?sg:sc.scrollTop,q=inZone(at);if(sel<0&&!touching&&q)go(q[0]+Math.round((at-q[0])/q[2])*q[2])};jump=go;
const later=()=>{clearTimeout(idle);idle=setTimeout(settle,130)};
const stop=()=>{cancelAnimationFrame(sr);sr=0;sv=0};
sc.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;e.preventDefault();if(sel<0){by(e.deltaY*(e.deltaMode==1?40:e.deltaMode==2?sc.clientHeight:1));later()}},{passive:false});
sc.addEventListener('scroll',()=>{if(!sr)later()},{passive:true});
sc.addEventListener('touchstart',()=>{touching=true;stop()},{passive:true});for(const t of['touchend','touchcancel'])sc.addEventListener(t,()=>{touching=false;later()},{passive:true});
sc.addEventListener('pointerdown',e=>{if(e.target===sc)stop()});
addEventListener('keydown',e=>{if(sel>=0||e.ctrlKey||e.altKey||e.metaKey||(e.key==' '&&e.target.closest?.('button,a')))return;const h=sc.clientHeight*.85,k={ArrowDown:120,ArrowUp:-120,PageDown:h,PageUp:-h,' ':e.shiftKey?-h:h,Home:-1e6,End:1e6}[e.key];if(k){e.preventDefault();Math.abs(k)==1e6?go(k):by(k)}});
const sit=()=>go(seatAt());
$('#sit').onclick=sit;$('#home').onclick=()=>{if(sel>=0){sel=-1;ui()}go(0)};// arrows go round the desk from left to right
const ord=[4,0,1,2,3,5],step=d=>{if(sel<0)return;sel=ord[(ord.indexOf(sel)+d+6)%6];ui()};$('#next').onclick=()=>step(1);$('#prev').onclick=()=>step(-1);
const back=()=>{if(sel<0)return;sel=-1;ui();kb[last_].focus({preventScroll:true})};$('#back').onclick=back;addEventListener('keydown',e=>{if(e.key=='Escape')back();if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)});
const kb=P.map((p,i)=>{const b=document.createElement('button');b.className='btn sr';b.textContent=p.laptop?'Open the laptop, five web projects':'Open '+p.n;b.onclick=()=>{sel=i;ui();$('#next').focus({preventScroll:true})};b.onfocus=()=>{if(b.matches(':focus-visible')){hov=i;sit()}};b.onblur=()=>hov=-1;st.append(b);return b});
const rc=new T.Raycaster(),mp=new T.Vector2(),par=new T.Vector2();
const vis=o=>{for(let k=o;k&&k!==S;k=k.parent)if(!k.visible)return false;return true};
const at=e=>{const b=R.domElement.getBoundingClientRect();mp.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);rc.setFromCamera(mp,cam);return rc.intersectObjects([...hits,...H.children],false).find(x=>vis(x.object))?.object};
R.domElement.onpointermove=e=>{if(e.pointerType=='touch')return;const o=at(e);par.copy(mp);hov=o&&o.userData.i!=null&&sel<0?o.userData.i:-1;R.domElement.style.cursor=o?'pointer':'default'};
R.domElement.onpointerleave=()=>{hov=-1};
R.domElement.onclick=e=>{const o=at(e);if(!o)return;if(sel>=0){if(o.userData.i==sel&&items[sel].m&&!st.classList.contains('lap'))show(sel,((items[sel].n||0)+1)%shots(P[sel]).length);return}if(o.userData.i!=null){if(!seated)return sit();sel=o.userData.i;hov=-1;ui()}else{white=1-white;ui()}};
const cr=new T.Color(),RC=new T.Color('#ff1a3c'),WC=new T.Color('#ffeedd'),V=(...a)=>new T.Vector3(...a),cp=V(),lk=V(),look=V(0,5,0),v=V(),home=V(),tq=new T.Quaternion(),hq=new T.Quaternion(),E=new T.Euler(),tiltQ=new T.Quaternion().setFromEuler(new T.Euler(55*Math.PI/180,0,0));
// standing, walking up, sitting down
const wide={c:new T.CatmullRomCurve3([V(0,5.3,13.6),V(0,5.2,11.4),V(0,4.5,9.9),V(0,3.15,9.3)]),l:new T.CatmullRomCurve3([V(0,5,-2.4),V(0,3.9,-1.6),V(0,2.1,-.6),V(0,1.3,0)])};
const tall={c:new T.CatmullRomCurve3([V(0,5.6,15),V(0,5.8,14.4),V(0,6.1,13.8),V(0,5.6,13.4)]),l:new T.CatmullRomCurve3([V(0,5.9,-2.4),V(0,4.3,-1.4),V(0,2.2,0),V(0,1.1,.4)])};
function size(){const w=st.clientWidth,h=st.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();group();fit();st.classList.toggle('lap',sel==1);if(sel>=0)go(seatAt())}openApp(0);new ResizeObserver(size).observe(st);size();
function group(){const w=st.clientWidth,h=st.clientHeight,p=P[last_<0?0:last_],o=h*(p.laptop?.8:p.tape?.5:.36),g=Math.min(72,w*.05),t=Math.min(480,w*.4,Math.max(280,w-o-g-150)),l=(w-o-g-t)/2;st.style.setProperty('--pl',l+'px');st.style.setProperty('--pw',t+'px');grp.x=(l+t+g+o/2)/w*2-1}
const place=(t,x,y,z)=>{v.set(x,y,z).project(cam);t.style.left=(v.x+1)/2*st.clientWidth+'px';t.style.top=(1-v.y)/2*st.clientHeight+'px'};
let last=performance.now(),sp_=0,raf=0,pr_t=0,pr_n=0,pr_drop=false,started=false;
// first visit: dark room, the picture light comes on and with it the name, then the room lights and the tagline
let clock_=0;const ramp=(a,b)=>{const x=Math.min(1,Math.max(0,(clock_-a)/(b-a)));return x*x*(3-2*x)};
function intro(n,t){if(clock_<4){clock_+=Math.min(.05,(n-(intro.p||n))/1000)*(sc.scrollTop>4||sel>=0?7:1);intro.p=n}
 const on=ramp(1.4,1.65),room=ramp(2.2,3.1),near=1-Math.min(1,t*1.5),rl=room*(1-.8*near),a=.1+.9*rl,b=(1-.75*near)*(.3+.7*rl);
 R.domElement.style.filter=on<1?`brightness(${on})`:'';st.classList.toggle('lit',room>.5);
 pic.intensity=620*on*near;wash.intensity*=(1-.93*near)*a;over.intensity*=(1-.92*near)*a;key.intensity*=(1-.85*near)*a;fill.intensity*=b;S.environmentIntensity*=b;halo.intensity*=1-.55*near;
 nameS.material.opacity=.9*ramp(1.45,1.9);signS.material.opacity=.8*ramp(1.45,1.9)*near;tagM.opacity=room}
function frame(n){const raw=n-last;const dt=Math.min(raw/1000,.05);last=n;
 if(!pr_drop){pr_t+=raw;pr_n++;if(pr_t>=2000){if(pr_n&&pr_t/pr_n>40){R.setPixelRatio(1);pr_drop=true}pr_t=0;pr_n=0}}
 const e=1-Math.exp(-dt*4.5);
 const max=seatAt(),t0=Math.min(1,sc.scrollTop/max);sp_+=(t0-sp_)*(1-Math.exp(-dt*12));const t=Math.min(1,Math.max(0,sp_)),nar=cam.aspect<1,op=sel>=0;
 st.classList.toggle('moved',t0>.04);seated=t>.93;st.classList.toggle('seated',seated);
 if(t>.75)open_=1;else if(t<.65)open_=0;const la=op&&P[sel].laptop?1:open_;lid.o=(lid.o??0)+(la-(lid.o??0))*(1-Math.exp(-dt*3));lid.rotation.x=(1-lid.o)*Math.PI/2-lid.o*.3;
 if(seated&&!woke)woke=n;if(!open_)woke=0;
 wa+=(white-wa)*e;cr.copy(RC).lerp(WC,wa);key.color.copy(cr);wash.color.copy(cr);over.color.copy(WC);bulbM.color.set('#ff5a50').lerp(WC,wa);
 key.intensity=78+wa*6;wash.intensity=95+wa*150;over.intensity=wa*150;fill.intensity=wa*.55;S.environmentIntensity=.06+wa*.3;halo.intensity=9-wa*5;
 intro(n,t);
 const path=nar?tall:wide;path.c.getPoint(t,cp);path.l.getPoint(t,lk);if(!nar){const k=Math.max(1,1.62/cam.aspect);cp.z=cp.z*k}else cp.z*=Math.max(1,.56/cam.aspect);
 const lap=op&&sel==1;if(op){cp.set(16,2.2,9);lk.set(16,nar?.75:2.85,0)}if(lap){const z=big()?null:slim(),d=(z?2.3312/z.part:Math.max(2.33/.87,3.73/.8/cam.aspect))/.6498,u=z&&nar?-.41:0;/* u slides the view down, so a phone shows the keyboard under the screen */lk.set(16,1.43+.9553*u,-.71-.2955*u);cp.set(16,lk.y+.2955*d,lk.z+.9553*d)}
 if(!calm){cp.x+=par.x*(lap?.1:.22);cp.y+=par.y*(lap?.05:.1)}cam.position.lerp(cp,e);look.lerp(lk,e);cam.lookAt(look);cam.updateMatrixWorld();
 wash.position.x=cam.position.x-1.6;wash.target.position.set(cam.position.x+.2,look.y+.6,-2.4);over.position.x=cam.position.x+1.5;over.target.position.x=cam.position.x+.8;
 nm.scale.setScalar(nar?4.6:9.6);nm.position.set(nar?.1:1.5,nar?7.45:7.05,-3.595);sign.scale.setScalar(nar?1.5:2.15);sign.position.set(nar?-1.43:-5,nar?8.85:6.07,-3.59);L.visible=!nar||!op;L.position.x=nar?-3.3:-4.75;key.position.x=nar?-2.2:-3.6;
 items.forEach((it,i)=>{const p=it.p,g=it.g;it.a+=((sel==i?1:0)-it.a)*e;const a=it.a;
 const wk=woke&&!calm&&n-woke>900+i*380&&n-woke<2000+i*380,lit=sel==i||(p.laptop?open_&&lid.o>.45:p.tape||p.sheet?hov==i:hov==i||(seated&&wk));
 it.on+=((lit?1:0)-it.on)*(1-Math.exp(-dt*9));if(it.m)it.m.opacity=it.on;it.l.intensity=it.on*(p.laptop?2.2:.75);
 if(p.laptop){riser.visible=nar&&!op;riser.position.set(0,0,-.9);home.set(0,nar?1.5:0,nar?-.9:-.45);v.set(16,0,1);g.position.lerpVectors(home,v,a);g.position.y+=Math.sin(Math.PI*a)*.7;place(it.tag,home.x,home.y,home.z+1.55)}
 else if(p.tape||p.sheet){let bx,bz,ry,rx=0,hd=0,sc=1;
  if(p.tape){bx=-4.12;bz=1.2;ry=.24;g.visible=!nar||a>.02}
  else{bx=0;bz=nar?3.9:2.75;ry=0;rx=-Math.PI/2;sc=nar?1-.2*(1-a):1;hd=.6715*sc;g.scale.setScalar(sc)}
  home.set(bx,p.sheet?.02:0,bz);
  v.set(nar?0:grp.x,nar?(p.sheet?.45:.36):-.01,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(nar?6.9:4.1).add(cam.position);
  g.position.lerpVectors(home,v,a);if(hov==i&&!op)g.position.y+=.04*it.on;
  hq.setFromEuler(E.set(rx,ry,0,'YXZ'));tq.setFromEuler(E.set(0,-.2,0));tq.premultiply(cam.quaternion);if(p.tape)tq.multiply(tiltQ);
  g.quaternion.slerpQuaternions(hq,tq,a);place(it.tag,bx,0,bz+(p.sheet?hd-.08:.42))}
 else{const x=nar?p.nx:p.x,z=nar?2.1:p.z,ry=nar?0:p.ry,ln=-.3;it.s.position.set(x,0,z);it.s.rotation.y=ry;home.set(0,.115+it.h/2*Math.cos(ln),-.02-it.h/2*Math.sin(-ln)).applyAxisAngle(V(0,1,0),ry).add(it.s.position);
 v.set(nar?0:grp.x,nar?.37:-.01,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(nar?6.9:4.1).add(cam.position);
 g.position.lerpVectors(home,v,a);if(hov==i&&!op)g.position.y+=.04*it.on;hq.setFromEuler(E.set(ln,ry,0,'YXZ'));tq.setFromEuler(E.set(0,-.2,0));tq.premultiply(cam.quaternion);g.quaternion.slerpQuaternions(hq,tq,a);place(it.tag,x,0,z+.42)}
 it.tag.classList.toggle('on',hov==i&&seated)});
 if(!calm)reels.forEach(r=>r.rotation.y-=dt*.9);if(sc.scrollTop<seatAt()+sc.clientHeight*1.5){R.render(S,cam);const on=lap&&items[1].a>.96&&lid.o>.96;dk.classList.toggle('on',on);if(lap||dk.classList.contains('on')){lid.updateWorldMatrix(true,false);lay()}}if(!started){started=true;window.__deskStart&&window.__deskStart()}if(!document.hidden)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf){cancelAnimationFrame(raf);raf=0}}else if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}});
started_=true;await new Promise(r=>setTimeout(r,60));
// draw everything once behind the loading screen; otherwise the laptop's keys prepare their shader mid-scroll and freeze the page
S.traverse(o=>{if(o.isMesh)o.frustumCulled=false});R.render(S,cam);S.traverse(o=>{if(o.isMesh)o.frustumCulled=true});
cam.position.copy(wide.c.getPoint(0));ui();raf=requestAnimationFrame(frame);
}catch(err){window.__deskFail();console.error(err)}

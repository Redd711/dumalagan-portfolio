import * as T from 'three';import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const st=document.getElementById('stage'),sc=document.getElementById('scroll');
const touch=matchMedia('(hover:none)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(top===window)st.style.height=sc.style.height='100vh';
// phone bodies are real millimetres / 80
const P=[
 {k:'sol',n:'SoL',mm:[76,165.7,7.9],r:.1,bz:[.03,.034,.052],frame:'#4b4d52',x:-2.75,z:1.15,ry:.26,nx:-1.2,w:'An offline Android journal with stickers, washi tape and seven kinds of entry.',d:[['11','releases so far'],['7','entry types'],['~11k','lines of code']]},
 {k:'habing',n:'Habing Lahi',laptop:1,links:[['Visit the site','https://habing-lahi.vercel.app']],w:'A Filipino heritage site with voxel scenes you scroll through and an island map you can drag.',d:[['1','developer, on a team of five'],['3D','map with region filters']]},
 {k:'mind',n:'MindCare',mm:[75.19,157.53,8.38],r:.135,bz:[.02,.022,.026],frame:'#23262b',x:2.7,z:1.0,ry:-.2,nx:0,w:'A group project: an Android app and smartwatch companion that remind patients to take medicine and alert their caregivers.',d:[['3 sec','hold to confirm a dose'],['3 sec','hold to send an SOS'],['2','apps, phone and watch']]},
 {k:'wika',n:'Wika PH',mm:[71.5,149.6,7.95],r:.165,bz:[.021,.021,.021],frame:'#c3ccd6',ios:1,x:4.1,z:1.35,ry:-.36,nx:1.2,w:'A language app for the languages of the Philippines. I test the Android app and fix mobile bugs.',d:[['10+','bugs filed and re-verified']]},
 {k:'tape',n:'Meeting minutes app',tape:1,w:'Transcribes meetings on my own PC, reads the text on screen every minute, and writes the minutes.',d:[['30 to 5','minutes of work per meeting'],['5+','meetings so far']]},
 {k:'sheet',n:'Resume',sheet:1,w:'I build with Claude, OpenCode with DeepSeek V4.1 Flash, and ChatGPT.',list:['Wika PH, Mobile Engineer & Android Quality Analyst, Oct 2026 to present','ExoAsia Innovation Hub, AI-Native Software Intern, Jul to Sep 2026','TUP Manila, BS Computer Science, expected 2027',"President's Lister, DOST-SEI scholar"],d:[],links:[['Download resume','files/Dumalagan_Resume.pdf'],['Email me','mailto:reddumalagan@gmail.com'],['GitHub','https://github.com/Redd711'],['LinkedIn','https://www.linkedin.com/in/johnred-dumalagan-bb2092326/']]}];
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
const nameT=cv(3072,768,(g,w,h)=>{g.fillStyle='#210e0c';g.letterSpacing='-14px';g.font='800 400px "Schibsted Grotesk"';g.fillText('Red Dumalagan',20,380);g.letterSpacing='-2px';g.font='500 132px "Schibsted Grotesk"';g.fillText('I build with AI, and I finish.',34,590)});
const wallT=cv(4096,1638,(g,w,h)=>{g.fillStyle='#b9aca2';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){g.fillStyle=`rgba(${rnd()>.5?'255,250,244':'70,55,48'},${rnd()*.05})`;const r=rnd()*22;g.fillRect(rnd()*w,rnd()*h,r,r*.6)}
});
for(const t of[wood,wallT]){t.wrapS=t.wrapT=T.MirroredRepeatWrapping}wood.repeat.set(3,1.6);wallT.repeat.set(3,2);
const M=(c,r,m=0,x={})=>new T.MeshPhysicalMaterial({color:c,roughness:r,metalness:m,...x});
const add=(g,m,x,y,z,p=S)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
add(new RB(60,.3,12,3,.04),new T.MeshPhysicalMaterial({map:wood,bumpMap:wood,bumpScale:1.2,roughness:.5,clearcoat:.18,clearcoatRoughness:.45}),8,-.15,2.2);wood.repeat.set(4.5,1.6);
add(new T.PlaneGeometry(60,18),new T.MeshStandardMaterial({map:wallT,bumpMap:wallT,bumpScale:.8,roughness:.95}),8,7,-3.6);wallT.repeat.set(4,3);
const nm=new T.Mesh(new T.PlaneGeometry(1,.25),new T.MeshStandardMaterial({map:nameT,transparent:true,roughness:.95}));S.add(nm);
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
const lp=(f)=>{const s=new T.Shape(),X=x=>(x-250)/500,Y=y=>(250-y)/500;f(s,(x,y)=>s.moveTo(X(x),Y(y)),(x,y)=>s.lineTo(X(x),Y(y)),(x,y,r,a,b,cw)=>s.absarc(X(x),Y(y),r/500,a,b,cw));return s},HP=Math.PI/2;
const LG=lp((s,m,l,a)=>{m(1,0);l(332,0);a(332,166.8,166.8,HP,-HP,true);l(499,333.6);l(499,500);l(334,500);a(334,334,166,-HP,-2*HP,true);l(168,498);l(1,498);l(1,333);a(167,333,166,2*HP,HP,true);l(1,167);l(1,0)}),LD=lp((s,m,l,a)=>{m(338.5,45);a(338.5,167.7,122.7,HP,-HP,true);l(338.5,45)});
const ex=(s,d)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:48});
const sign=new T.Group();S.add(sign);const sf=new T.MeshBasicMaterial({color:'#ff3c78',toneMapped:false}),ss=M('#8c1238',.4,.2);
add(ex(LG,.075),[sf,ss],0,0,0,sign);add(ex(LD,.079),new T.MeshBasicMaterial({color:'#222222',toneMapped:false}),0,0,0,sign);
const halo=new T.PointLight('#ff3c78',1,7,1.5);halo.position.set(0,0,.55);sign.add(halo);
const items=[],hits=[];
const rr=(w,h,r)=>{const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
const face=(w,h,r)=>{const g=new T.ShapeGeometry(rr(w,h,r),16),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g};
const slab=(w,h,d,r,b)=>{const g=new T.ExtrudeGeometry(rr(w-2*b,h-2*b,r-b),{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:20});g.translate(0,0,-(d-2*b)/2);return g};
const tl=new T.TextureLoader();
async function screenTex(p){let t;
 if(p.k=='wika')t=cv(512,1096,(g,w,h)=>{g.fillStyle='#634387';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='700 104px "Schibsted Grotesk"';g.textAlign='center';g.textBaseline='middle';g.fillText('Wika PH',w/2,h/2)});
 else t=await tl.loadAsync('images/'+p.k+'.jpg');
 t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t}
async function glass(p,w,h,r,z,par){const t=await screenTex(p);const m=new T.MeshBasicMaterial({map:t,toneMapped:false,transparent:true,opacity:0});const o=add(face(w,h,r),m,0,0,z,par);o.castShadow=o.receiveShadow=false;return m}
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
 const tag=document.createElement('div');tag.className='tag';tag.setAttribute('aria-hidden','true');tag.textContent=p.n;st.append(tag);it.tag=tag;items.push(it);
 g.traverse(o=>{if(o.isMesh){o.userData.i=i;hits.push(o)}})}
let white=1,wa=white,sel=-1,last_=sel,hov=-1,seated=false,woke=0,open_=0;
const $=s=>document.querySelector(s),lampB=$('#lamp');
function ui(){st.classList.toggle('white',!!white);st.classList.toggle('open',sel>=0);sc.classList.toggle('lock',sel>=0);lampB.textContent=white?'Turn on the red light':'Back to the white light';lampB.setAttribute('aria-pressed',!white);if(sel>=0){last_=sel;const p=P[sel];$('#panel h2').textContent=p.n;$('#plist').replaceChildren(...(p.list||[]).map(s=>{const li=document.createElement('li');li.textContent=s;return li}));$('#panel .what').textContent=p.w;$('#panel dl').replaceChildren(...p.d.map(([a,b])=>{const d=document.createElement('div'),x=document.createElement('dt'),y=document.createElement('dd');x.textContent=b;y.textContent=a;d.append(x,y);return d}));$('#plinks').replaceChildren(...(p.links||[]).map(([t,h])=>{const a=document.createElement('a');a.className='btn';a.textContent=t;a.href=h;if(/^https?:/i.test(h)){a.target='_blank';a.rel='noopener'}else if(h.endsWith('.pdf'))a.download='Dumalagan_Resume.pdf';return a}))}}
const sit=()=>sc.scrollTo({top:sc.scrollHeight,behavior:calm?'auto':'smooth'});
lampB.onclick=()=>{white=1-white;ui()};$('#sit').onclick=sit;$('#home').onclick=()=>{if(sel>=0){sel=-1;ui()}sc.scrollTo({top:0,behavior:calm?'auto':'smooth'})};$('#next').onclick=()=>{sel=(sel+1)%P.length;ui()};
const back=()=>{if(sel<0)return;sel=-1;ui();kb[last_].focus({preventScroll:true})};$('#back').onclick=back;addEventListener('keydown',e=>{if(e.key=='Escape')back()});
const kb=P.map((p,i)=>{const b=document.createElement('button');b.className='btn sr';b.textContent='Open '+p.n;b.onclick=()=>{sel=i;ui();$('#next').focus({preventScroll:true})};b.onfocus=()=>{if(b.matches(':focus-visible')){hov=i;sit()}};b.onblur=()=>hov=-1;st.append(b);return b});
const rc=new T.Raycaster(),mp=new T.Vector2(),par=new T.Vector2();
const vis=o=>{for(let k=o;k&&k!==S;k=k.parent)if(!k.visible)return false;return true};
const at=e=>{const b=R.domElement.getBoundingClientRect();mp.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);rc.setFromCamera(mp,cam);return rc.intersectObjects([...hits,pull,bulb,cord],false).find(x=>vis(x.object))?.object};
R.domElement.onpointermove=e=>{if(e.pointerType=='touch')return;const o=at(e);par.copy(mp);hov=o&&o.userData.i!=null&&sel<0?o.userData.i:-1;R.domElement.style.cursor=o?'pointer':'default'};
R.domElement.onpointerleave=()=>{hov=-1};
R.domElement.onclick=e=>{const o=at(e);if(!o||sel>=0)return;if(o.userData.i!=null){if(!seated)return sit();sel=o.userData.i;hov=-1;ui()}else lampB.click()};
const cr=new T.Color(),RC=new T.Color('#ff1a3c'),WC=new T.Color('#ffeedd'),V=(...a)=>new T.Vector3(...a),cp=V(),lk=V(),look=V(0,5,0),v=V(),home=V(),tq=new T.Quaternion(),hq=new T.Quaternion(),E=new T.Euler(),tiltQ=new T.Quaternion().setFromEuler(new T.Euler(55*Math.PI/180,0,0));
// standing, walking up, sitting down
const wide={c:new T.CatmullRomCurve3([V(0,5.3,13.6),V(0,5.2,11.4),V(0,4.5,9.9),V(0,3.15,9.3)]),l:new T.CatmullRomCurve3([V(0,5,-2.4),V(0,3.9,-1.6),V(0,2.1,-.6),V(0,1.3,0)])};
const tall={c:new T.CatmullRomCurve3([V(0,5.6,15),V(0,5.8,14.4),V(0,6.1,13.8),V(0,5.6,13.4)]),l:new T.CatmullRomCurve3([V(0,5.9,-2.4),V(0,4.3,-1.4),V(0,2.2,0),V(0,1.1,.4)])};
function size(){const w=st.clientWidth,h=st.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}new ResizeObserver(size).observe(st);size();
const place=(t,x,y,z)=>{v.set(x,y,z).project(cam);t.style.left=(v.x+1)/2*st.clientWidth+'px';t.style.top=(1-v.y)/2*st.clientHeight+'px'};
let last=performance.now(),sp_=0,raf=0,pr_t=0,pr_n=0,pr_drop=false,started=false;
function frame(n){const raw=n-last;const dt=Math.min(raw/1000,.05);last=n;
 if(!pr_drop){pr_t+=raw;pr_n++;if(pr_t>=2000){if(pr_n&&pr_t/pr_n>40){R.setPixelRatio(1);pr_drop=true}pr_t=0;pr_n=0}}
 const e=1-Math.exp(-dt*(calm?60:4.5));
 const max=sc.scrollHeight-sc.clientHeight,t0=max?sc.scrollTop/max:0;sp_+=(t0-sp_)*e;const t=Math.min(1,Math.max(0,sp_)),nar=cam.aspect<1,op=sel>=0;
 st.classList.toggle('moved',t0>.04);seated=t>.93;st.classList.toggle('seated',seated);
 if(t>.93)open_=1;else if(t<.82)open_=0;const la=op&&P[sel].laptop?1:open_;lid.o=(lid.o??0)+(la-(lid.o??0))*(1-Math.exp(-dt*3));lid.rotation.x=(1-lid.o)*Math.PI/2-lid.o*.3;
 if(seated&&!woke)woke=n;if(!open_)woke=0;
 wa+=(white-wa)*e;cr.copy(RC).lerp(WC,wa);key.color.copy(cr);wash.color.copy(cr);over.color.copy(WC);bulbM.color.set('#ff5a50').lerp(WC,wa);
 key.intensity=78+wa*6;wash.intensity=95+wa*150;over.intensity=wa*150;fill.intensity=wa*.55;S.environmentIntensity=.06+wa*.3;
 const path=nar?tall:wide;path.c.getPoint(t,cp);path.l.getPoint(t,lk);if(!nar){const k=Math.max(1,1.62/cam.aspect);cp.z=cp.z*k}else cp.z*=Math.max(1,.56/cam.aspect);
 if(op){cp.set(16,2.2,9);lk.set(16,nar?.75:1.6,0)}
 if(!calm){cp.x+=par.x*.22;cp.y+=par.y*.1}cam.position.lerp(cp,e);look.lerp(lk,e);cam.lookAt(look);cam.updateMatrixWorld();
 wash.position.x=cam.position.x-1.6;wash.target.position.set(cam.position.x+.2,look.y+.6,-2.4);over.position.x=cam.position.x+1.5;over.target.position.x=cam.position.x+.8;
 nm.scale.setScalar(nar?4.6:9.6);nm.position.set(nar?.1:1.5,nar?6.75:5.95,-3.58);sign.scale.setScalar(nar?1.5:2.15);sign.position.set(nar?-1.43:-5,nar?8.4:6.07,-3.59);halo.intensity=9-wa*5;L.visible=!nar||!op;L.position.x=nar?-3.3:-4.75;key.position.x=nar?-2.2:-3.6;
 items.forEach((it,i)=>{const p=it.p,g=it.g;it.a+=((sel==i?1:0)-it.a)*e;const a=it.a;
 const wk=woke&&!calm&&n-woke>900+i*380&&n-woke<2000+i*380,lit=sel==i||(p.laptop?open_&&lid.o>.45:p.tape||p.sheet?hov==i:hov==i||(seated&&(touch||wk)));
 it.on+=((lit?1:0)-it.on)*(1-Math.exp(-dt*9));if(it.m)it.m.opacity=it.on;it.l.intensity=it.on*(p.laptop?2.2:.75);
 if(p.laptop){riser.visible=nar&&!op;riser.position.set(0,0,-.9);home.set(0,nar?1.5:0,nar?-.9:-.45);v.set(nar?16:17.55,0,nar?1.2:2.1);g.position.lerpVectors(home,v,a);g.position.y+=Math.sin(Math.PI*a)*.7;g.rotation.y=-a*(nar?0:.22);g.scale.setScalar(1-(nar?a*.22:0));place(it.tag,home.x,home.y,home.z+1.55)}
 else if(p.tape||p.sheet){let bx,bz,ry,rx=0,hd=0,sc=1;
  if(p.tape){bx=-4.12;bz=1.2;ry=.24;g.visible=!nar||a>.02}
  else{bx=0;bz=nar?3.9:2.75;ry=0;rx=-Math.PI/2;sc=nar?1-.2*(1-a):1;hd=.6715*sc;g.scale.setScalar(sc)}
  home.set(bx,0,bz);
  v.set(nar?0:.46,nar?(p.sheet?.47:.3):-.01,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(nar?6.4:4.1).add(cam.position);
  g.position.lerpVectors(home,v,a);if(hov==i&&!op)g.position.y+=.04*it.on;
  hq.setFromEuler(E.set(rx,ry,0,'YXZ'));tq.setFromEuler(E.set(0,-.2,0));tq.premultiply(cam.quaternion);if(p.tape)tq.multiply(tiltQ);
  g.quaternion.slerpQuaternions(hq,tq,a);place(it.tag,bx,0,bz+(p.sheet?hd-.08:.42))}
 else{const x=nar?p.nx:p.x,z=nar?2.1:p.z,ry=nar?0:p.ry,ln=-.3;it.s.position.set(x,0,z);it.s.rotation.y=ry;home.set(0,.115+it.h/2*Math.cos(ln),-.02-it.h/2*Math.sin(-ln)).applyAxisAngle(V(0,1,0),ry).add(it.s.position);
 v.set(nar?0:.46,nar?.3:-.01,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(nar?6.4:4.1).add(cam.position);
 g.position.lerpVectors(home,v,a);if(hov==i&&!op)g.position.y+=.04*it.on;hq.setFromEuler(E.set(ln,ry,0,'YXZ'));tq.setFromEuler(E.set(0,-.2,0));tq.premultiply(cam.quaternion);g.quaternion.slerpQuaternions(hq,tq,a);place(it.tag,x,0,z+.42)}
 it.tag.classList.toggle('on',hov==i&&seated)});
 if(!calm)reels.forEach(r=>r.rotation.y-=dt*.9);R.render(S,cam);if(!started){started=true;window.__deskStart&&window.__deskStart()}if(!document.hidden)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf){cancelAnimationFrame(raf);raf=0}}else if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}});
cam.position.copy(wide.c.getPoint(0));ui();raf=requestAnimationFrame(frame);
}catch(err){window.__deskFail();console.error(err)}

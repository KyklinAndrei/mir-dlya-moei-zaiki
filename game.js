import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas=document.querySelector('#world'),scene=new THREE.Scene();
scene.background=new THREE.Color(0x17102f);scene.fog=new THREE.FogExp2(0x24183e,.019);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,180);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
scene.add(new THREE.HemisphereLight(0xd9c7ff,0x44304e,2));
const moonLight=new THREE.DirectionalLight(0xffd9f1,2.1);moonLight.position.set(-8,15,7);moonLight.castShadow=true;moonLight.shadow.mapSize.set(1024,1024);scene.add(moonLight);
const pinkLight=new THREE.PointLight(0xe98bdb,24,28);pinkLight.position.set(0,5,-5);scene.add(pinkLight);
const blueLight=new THREE.PointLight(0x829dff,18,24);blueLight.position.set(8,4,7);scene.add(blueLight);
const mat=(color,rough=.8,metal=0)=>new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal});
const groundMat=mat(0x34445a),grassMat=mat(0x536d72),barkMat=mat(0x62445b),leafMat=mat(0x405d68),pinkMat=mat(0xffa6d9,.45),goldMat=mat(0xffdf8b,.3,.2),stoneMat=mat(0x77718e);
const ground=new THREE.Mesh(new THREE.CircleGeometry(43,80),groundMat);ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
const island=new THREE.Mesh(new THREE.CylinderGeometry(23,26,2,64),mat(0x39324f));island.position.y=-1;island.receiveShadow=true;scene.add(island);
const path=new THREE.Mesh(new THREE.RingGeometry(2.4,4.1,80),mat(0x9a7892));path.rotation.x=-Math.PI/2;path.position.y=.015;scene.add(path);
function addMesh(geo,material,parent,x,y,z,sx=1,sy=1,sz=1){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function tree(x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);addMesh(new THREE.CylinderGeometry(.18*s,.3*s,2.1*s,7),barkMat,g,0,1*s,0);addMesh(new THREE.IcosahedronGeometry(1.05*s,1),leafMat,g,0,2.35*s,0,1,1.12,1);addMesh(new THREE.IcosahedronGeometry(.67*s,1),mat(0x6d6a86),g,.42*s,2.65*s,.1*s);return g}
for(let i=0;i<34;i++){const a=i/34*Math.PI*2,r=14+Math.sin(i*7)*2;tree(Math.cos(a)*r,Math.sin(a)*r,.75+(i%4)*.13)}
// Distant castle silhouette
const castle=new THREE.Group();scene.add(castle);castle.position.set(0,0,-18);
addMesh(new THREE.BoxGeometry(8,5,3),mat(0x78628c),castle,0,2.5,0);
for(let x of [-3.3,3.3]){addMesh(new THREE.CylinderGeometry(.85,.95,7,8),mat(0x9a78aa),castle,x,3.5,0);addMesh(new THREE.ConeGeometry(1.1,2.3,8),pinkMat,castle,x,8.1,0)}
addMesh(new THREE.ConeGeometry(1.8,3,4),goldMat,castle,0,6.4,0);
const moon=addMesh(new THREE.SphereGeometry(2,24,24),mat(0xffe6c2,.5),scene,-11,13,-24);const moonGlow=new THREE.PointLight(0xffd8aa,35,50);moonGlow.position.copy(moon.position);scene.add(moonGlow);
// Flower clusters
for(let i=0;i<75;i++){let a=Math.random()*Math.PI*2,r=5+Math.random()*9,x=Math.cos(a)*r,z=Math.sin(a)*r;const f=new THREE.Group();f.position.set(x,0,z);scene.add(f);addMesh(new THREE.CylinderGeometry(.025,.04,.45,5),grassMat,f,0,.22,0);for(let j=0;j<5;j++){let t=j/5*Math.PI*2;addMesh(new THREE.SphereGeometry(.12,8,6),i%3?pinkMat:goldMat,f,Math.cos(t)*.14,.48,Math.sin(t)*.14,.85,1,.85)}addMesh(new THREE.SphereGeometry(.09,8,6),goldMat,f,0,.48,0)}
// Sparkling fireflies
const bugs=[];for(let i=0;i<95;i++){let o=addMesh(new THREE.SphereGeometry(.035+Math.random()*.035,7,6),new THREE.MeshBasicMaterial({color:i%3?0xffd4ee:0xffe79a}),scene,(Math.random()-.5)*35,Math.random()*5+.4,(Math.random()-.5)*35);bugs.push({o,phase:Math.random()*6,speed:.5+Math.random()})}
// Player bunny: visible low-poly body, ears, face, feet
const player=new THREE.Group();scene.add(player);player.position.set(0,0,5);
const fur=mat(0xffedf5),innerEar=mat(0xf28bbd),eyeMat=mat(0x382344),noseMat=mat(0xff8dbb);
addMesh(new THREE.SphereGeometry(.48,16,12),fur,player,0,.72,0, .86,1.12,.8);
addMesh(new THREE.SphereGeometry(.36,16,12),fur,player,0,1.35,-.08);
for(let s of [-1,1]){addMesh(new THREE.CapsuleGeometry(.12,.58,4,8),fur,player,s*.19,1.9,-.08,.8,1,1).rotation.z=s*-.12;addMesh(new THREE.CapsuleGeometry(.065,.4,4,8),innerEar,player,s*.19,1.91,.015,.7,1,1).rotation.z=s*-.12;addMesh(new THREE.SphereGeometry(.045,8,6),eyeMat,player,s*.13,1.4,-.39);addMesh(new THREE.SphereGeometry(.16,10,8),fur,player,s*.25,.23,-.02,.9,.55,1.2)}
addMesh(new THREE.SphereGeometry(.07,8,6),noseMat,player,0,1.29,-.43);
addMesh(new THREE.SphereGeometry(.19,10,8),fur,player,0,.48,.42);
const playerShadow=new THREE.Mesh(new THREE.CircleGeometry(.65,20),new THREE.MeshBasicMaterial({color:0x100b23,transparent:true,opacity:.35}));playerShadow.rotation.x=-Math.PI/2;playerShadow.position.y=.025;player.add(playerShadow);
// Quest items and interactables
const items=[];function collectible(x,z,type='star',label='Звёздочка',area=0){const group=new THREE.Group();group.position.set(x,.85,z);scene.add(group);const geo=type==='heart'?new THREE.SphereGeometry(.23,10,8):new THREE.OctahedronGeometry(.32,0);const obj=addMesh(geo,type==='heart'?pinkMat:goldMat,group,0,0,0,type==='heart'?1.1:1, type==='heart'?1.1:1, .6);const light=new THREE.PointLight(type==='heart'?0xff8acb:0xffdb7a,2.4,4);group.add(light);items.push({group,type,label,found:false,area});}
[[2,1],[-3,0],[1,-5],[-5,-4],[6,-3],[4,6],[-7,4],[0,-10]].forEach((p,i)=>collectible(p[0],p[1],i===6?'heart':'star',i===6?'Сердечко':'Звёздочка'));
const portals=[];const zones=[['Сад воспоминаний','Найди три волшебных огонька'],['Озеро желаний','Поймай золотую рыбку'],['Замок любви','Открой дверь тремя загадками'],['Звёздная обсерватория','Собери созвездие'],['Облачный город','Доберись до парящих звёзд'],['Долина цветов','Выращивай волшебные цветы'],['Тайный волшебный сад','Найди последние огоньки']];
const portalMat= new THREE.MeshStandardMaterial({color:0xd9a5ff,emissive:0x9d4dbb,emissiveIntensity:1.5,transparent:true,opacity:.8});
for(let i=0;i<6;i++){let a=i/6*Math.PI*2,x=Math.cos(a)*11,z=Math.sin(a)*11;let g=new THREE.Group();g.position.set(x,0,z);scene.add(g);addMesh(new THREE.TorusGeometry(1.05,.12,8,24),portalMat,g,0,1.4,0);addMesh(new THREE.CylinderGeometry(.8,.8,.08,24),stoneMat,g,0,.08,0);portals.push({g,name:zones[i+1][0],desc:zones[i+1][1],index:i+1})}
// Последний портал появляется только после пяти найденных звёзд.
const finalPortal=new THREE.Group();finalPortal.position.set(18,0,0);finalPortal.visible=false;scene.add(finalPortal);addMesh(new THREE.TorusGeometry(1.35,.16,10,32),new THREE.MeshStandardMaterial({color:0xffa9df,emissive:0xff4fae,emissiveIntensity:2}),finalPortal,0,1.5,0);addMesh(new THREE.CylinderGeometry(1,.9,.12,32),goldMat,finalPortal,0,.08,0);portals.push({g:finalPortal,name:'Тайный волшебный сад',desc:'Последний сюрприз',index:6});
let found=0,hearts=0,stars=0,near=null,zone=0,move={x:0,y:0},jump=0,run=false,velY=0,last=0;

// Distinct landmarks make every portal lead to a recognizable place.
const landmarkData=[
 {p:[-10,-13],color:0x79a8a0,kind:'lake'},
 {p:[12,-12],color:0xb18acb,kind:'castle'},
 {p:[15,12],color:0x9a8fe0,kind:'stars'},
 {p:[-2,18],color:0x9ac7e8,kind:'cloud'},
 {p:[-16,10],color:0xe9a4c8,kind:'flowers'},
 {p:[-18,-10],color:0xff9bcf,kind:'secret'}
];
for(const d of landmarkData){
 const islandMat=mat(d.color,.72);
 const disk=addMesh(new THREE.CylinderGeometry(5.2,5.8,1,32),islandMat,scene,d.p[0],-.65,d.p[1]);
 const rim=addMesh(new THREE.TorusGeometry(5.1,.12,8,32),goldMat,scene,d.p[0],-.1,d.p[1]);rim.rotation.x=Math.PI/2;
 if(d.kind==='lake'){
   addMesh(new THREE.CircleGeometry(3.5,32),new THREE.MeshPhysicalMaterial({color:0x5caed1,roughness:.18,metalness:.18,transparent:true,opacity:.8}),scene,d.p[0],.39,d.p[1]).rotation.x=-Math.PI/2;
   for(let j=0;j<4;j++)addMesh(new THREE.ConeGeometry(.5,1.8,7),leafMat,scene,d.p[0]-3+j*2,.8,d.p[1]-3);
 } else if(d.kind==='castle'){
   addMesh(new THREE.BoxGeometry(3.4,3,2.4),mat(0x9a79b8),scene,d.p[0],1.7,d.p[1]);
   for(let j of [-1,1]){addMesh(new THREE.CylinderGeometry(.45,.55,4,8),pinkMat,scene,d.p[0]+j*1.6,2,d.p[1]);addMesh(new THREE.ConeGeometry(.6,1.3,8),goldMat,scene,d.p[0]+j*1.6,4.6,d.p[1]);}
 } else if(d.kind==='stars'){
   for(let j=0;j<7;j++){const s=addMesh(new THREE.OctahedronGeometry(.35),goldMat,scene,d.p[0]+Math.cos(j/7*Math.PI*2)*3,1.2+Math.sin(j)*.8,d.p[1]+Math.sin(j/7*Math.PI*2)*3);s.userData.float=j;}
 } else if(d.kind==='cloud'){
   for(let j=0;j<5;j++)addMesh(new THREE.SphereGeometry(1.05,10,8),new THREE.MeshStandardMaterial({color:0xe2dfff,roughness:.95}),scene,d.p[0]-2+j,1.1+(j%2)*.35,d.p[1]);
 } else if(d.kind==='flowers'){
   for(let j=0;j<18;j++){const a=j/18*Math.PI*2;addMesh(new THREE.SphereGeometry(.22,8,6),j%2?pinkMat:goldMat,scene,d.p[0]+Math.cos(a)*3,.8,d.p[1]+Math.sin(a)*3);}
 } else {
   for(let j=0;j<8;j++){const a=j/8*Math.PI*2;addMesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0xffc7ec}),scene,d.p[0]+Math.cos(a)*3,1.4+Math.sin(j)*.5,d.p[1]+Math.sin(a)*3);}
 }
}



const realmNames=['Озёрная звезда','Замковый огонёк','Звезда созвездия','Облачная искорка','Цветочная звезда','Секретный огонёк'];
landmarkData.forEach((d,i)=>{
 for(let j=0;j<3;j++){
  const a=(j/3)*Math.PI*2;
  collectible(d.p[0]+Math.cos(a)*2.8,d.p[1]+Math.sin(a)*2.8,j===2&&i===5?'heart':'star',realmNames[i],i+1);
 }
});

for(const d of landmarkData){
 const back=new THREE.Group();back.position.set(d.p[0],0,d.p[1]+3.1);scene.add(back);
 addMesh(new THREE.TorusGeometry(.78,.1,8,20),portalMat,back,0,1.05,0);
 addMesh(new THREE.CylinderGeometry(.62,.62,.06,20),stoneMat,back,0,.06,0);
 portals.push({g:back,name:'Вернуться в Сад воспоминаний',index:0,home:true});
}

const $=s=>document.querySelector(s),toast=t=>{let el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),1900)};
function updateHud(){const areaFound=items.filter(it=>it.area===zone&&it.found).length;$('#itemCount').textContent=found+hearts;$('#starCount').textContent=stars;$('#heartCount').textContent=hearts;$('#progressText').textContent=areaFound+' из 3 найдено';$('#progressBar').style.width=Math.min(areaFound/3*100,100)+'%';$('#worldPercent').textContent=Math.round(areaFound/3*100)+'%'}
function modal(title,body,button='Продолжить',cb=()=>{}){$('#modalContent').innerHTML='<div class="big-emoji">✨</div><h2>'+title+'</h2><p>'+body+'</p><button class="primary" id="modalAction">'+button+'</button>';$('#modal').classList.remove('hidden');$('#modalAction').onclick=()=>{$('#modal').classList.add('hidden');cb()}}
$('#closeModal').onclick=()=>$('#modal').classList.add('hidden');
function interact(){if(!near)return;if(near.kind==='item'){near.item.found=true;near.item.group.visible=false;found++;stars++;if(near.item.type==='heart')hearts++;updateHud();save();toast(near.item.label+' найдена! ✨');if(found>=3){$('#questTitle').textContent='Первое испытание пройдено!';toast('Ты открыла новые тропинки! 💗')}near=null;$('#interact').classList.remove('ready');return}
if(near.kind==='portal'){if(near.portal.home){player.position.set(0,0,5);zone=0;$('#areaName').textContent=zones[0][0];$('#questTitle').textContent=zones[0][1];updateHud();toast('Ты вернулась в Сад воспоминаний 🌸');near=null;$('#interact').classList.remove('ready');return}zone=near.portal.index;if(zone===6){updateHud();player.position.set(-18,0,-10);modal('Тайный волшебный сад','Ты дошла до самого сокровенного места этого мира. Каждая звёздочка, каждый цветок и каждый огонёк были оставлены здесь для тебя.','Открыть моё послание 💗',()=>modal('Для моей Зайки','Я очень сильно тебя люблю, Зайка. Ты — самое прекрасное, что есть в моей жизни. Я хочу прожить эту жизнь с тобой.<br><br><b>Навсегда твой ❤️</b>','Обнять виртуально 💞',()=>toast('Весь этот мир создан специально для тебя.')));return}$('#areaName').textContent=zones[zone][0];$('#questTitle').textContent=zones[zone][1];const destinations=[null,[-10,0,-13],[12,0,-12],[15,0,12],[-2,0,18],[-16,0,10],[-18,0,-10]];const dest=destinations[zone];if(dest){player.position.set(dest[0],0,dest[2]);player.rotation.y=0;updateHud();toast('Ты переместилась в новую волшебную локацию!')}modal(zones[zone][0],zone===1?'На озере спрятались волшебные рыбки. Попробуй прикоснуться к воде и загадать желание.':zone===2?'В замке спрятаны три загадки. Каждая правильная отгадка зажигает башню.':zone===3?'Собери сияющие звёзды и повтори узор созвездия.':zone===4?'Облачные мостики ведут к подарку. Прыгай и собирай звёзды!':zone===5?'Посади волшебные семена и полей цветы. Они расцветут прямо на глазах.':'Впереди самое волшебное место. Здесь тебя ждёт особенный сюрприз.','Начать',()=>{toast('Новая глава открыта!')});return}
if(near.kind==='game'){miniGame(near.name)}}
function choiceGame(title,question,options,correct,onWin){
 $('#modalContent').innerHTML='<div class="big-emoji">✨</div><h2>'+title+'</h2><p>'+question+'</p><div class="choice-list">'+options.map((v,i)=>'<button class="primary choice" data-choice="'+i+'">'+v+'</button>').join('')+'</div>';
 $('#modal').classList.remove('hidden');
 $('#modalContent').querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>{
  if(Number(btn.dataset.choice)!==correct){toast('Почти! Попробуй ещё раз 💗');return}
  $('#modal').classList.add('hidden');onWin();
 }));
}
function miniGame(name){
 if(name==='Память'){
  let seen=new Set();
  $('#modalContent').innerHTML='<div class="big-emoji">💗</div><h2>Два маленьких воспоминания</h2><p>Открой обе карточки, чтобы вспомнить наши смешные моменты.</p><button class="primary choice" data-memory="1">Карточка 1 · Информатика</button><button class="primary choice" data-memory="2">Карточка 2 · Ептыкыдык</button><p id="memoryText">Каждая карточка хранит одну историю…</p>';
  $('#modal').classList.remove('hidden');
  const stories={1:'Мы сидели на уроке информатики, я написал какое-то слово, и мы долго смеялись. Само слово забыли, а воспоминание осталось.',2:'«Ептыкыдык» — фраза, которую ты выдала, и над которой мы тоже долго смеялись.'};
  $('#modalContent').querySelectorAll('[data-memory]').forEach(btn=>btn.onclick=()=>{const id=Number(btn.dataset.memory);seen.add(id);$('#memoryText').textContent=stories[id];btn.textContent=id===1?'✓ Воспоминание открыто':'✓ Фраза открыта';if(seen.size===2){const done=document.createElement('button');done.className='primary';done.textContent='Сохранить воспоминания 💗';done.onclick=()=>{$('#modal').classList.add('hidden');stars++;updateHud();save();toast('Два тёплых воспоминания сохранены! +1 звезда')};$('#modalContent').append(done)}});
 }else if(name==='Загадка'){
  choiceGame('Загадка замка','Что становится ярче, когда им делятся, и никогда не заканчивается?',['Секрет','Любовь 💗','Сон'],1,()=>{stars++;updateHud();save();toast('Верно! Ты открыла секрет замка.')});
 }else if(name==='Рыбалка'){
  const target=Math.floor(Math.random()*3);
  choiceGame('Волшебная рыбалка','Поплавки закачались! Нажми на тот, под которым спряталась золотая рыбка.',['Левый поплавок 🎣','Средний поплавок 🎣','Правый поплавок 🎣'],target,()=>{stars++;updateHud();save();toast('Золотая рыбка принесла звезду!')});
 }else if(name==='Сад'){
  choiceGame('Волшебный цветок','Выбери семечко для своего волшебного цветка.',['Розовое 🌷','Звёздное ✨','Сердечное 💗'],1,()=>{hearts++;updateHud();save();toast('Звёздный цветок расцвёл!')});
 }else{
  modal('Секрет найден','Ты нашла ещё одно маленькое чудо этого мира.','Ура!',()=>{stars++;updateHud();save()});
 }
}
$('#interact').onclick=interact;
function setNear(n){near=n;let b=$('#interact');b.disabled=!n;if(n){b.classList.add('ready');b.querySelector('span').textContent=n.label||'Взаимодействовать'}else b.classList.remove('ready')}
function nearest(){let best=null,d=2.2;for(let it of items)if(!it.found){let q=player.position.distanceTo(it.group.position);if(q<d){d=q;best={kind:'item',item:it,label:'Собрать '+it.label}}}for(let p of portals){if(!p.g.visible)continue;let q=player.position.distanceTo(p.g.position);if(q<2.5){d=q;best={kind:'portal',portal:p,label:'Исследовать '+p.name}}}if(player.position.distanceTo(new THREE.Vector3(0,0,5))<1.3){}if(player.position.distanceTo(new THREE.Vector3(0,0,0))<2.5)best={kind:'game',name:'Память',label:'Играть: память'};setNear(best)}
// Floating lanterns as optional mini-game stations
const stations=[{p:[-2,0,3],name:'Загадка'},{p:[3,0,-2],name:'Рыбалка'},{p:[-4,0,-6],name:'Сад'},{p:[0,0,0],name:'Память'}];for(let s of stations){let g=new THREE.Group();g.position.set(...s.p);scene.add(g);addMesh(new THREE.CylinderGeometry(.08,.08,.8,8),goldMat,g,0,.4,0);addMesh(new THREE.SphereGeometry(.22,12,10),new THREE.MeshBasicMaterial({color:0xffc5ec}),g,0,.95,0);s.g=g}
function checkStation(){for(let s of stations)if(player.position.distanceTo(s.g.position)<1.9)return {kind:'game',name:s.name,label:'Играть: '+s.name};return null}
// Touch joystick
const joy=$('#joystick'),knob=$('#joyKnob');let joyId=null;function joyMove(e){let r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),max=34;if(len>max){dx=dx/len*max;dy=dy/len*max}move.x=dx/max;move.y=dy/max;knob.style.transform='translate('+dx+'px,'+dy+'px)'}
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);joyMove(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)joyMove(e)});function joyEnd(e){if(e.pointerId===joyId){joyId=null;move={x:0,y:0};knob.style.transform='translate(0,0)'}}joy.addEventListener('pointerup',joyEnd);joy.addEventListener('pointercancel',joyEnd);
$('#jumpBtn').addEventListener('pointerdown',e=>{e.preventDefault();if(player.position.y<.03)velY=6.8});$('#runBtn').addEventListener('pointerdown',()=>run=true);['pointerup','pointercancel','pointerleave'].forEach(ev=>$('#runBtn').addEventListener(ev,()=>run=false));
$('#bagBtn').onclick=()=>modal('Твой волшебный рюкзачок','⭐ Звёзды: '+stars+'<br>💗 Сердечки: '+hearts+'<br>🌸 Цветы и сувениры: '+found+'<br><br>Каждая находка хранит частичку этого приключения.','Закрыть');
$('#menuBtn').onclick=()=>modal('Маленькое путешествие','Телефон: левый джойстик — ходьба, ↑ — прыжок, » — бег. Компьютер: WASD или стрелки — движение, Shift — бег, пробел — прыжок. Подойди к предмету или порталу и нажми «Взаимодействовать». Прогресс сохраняется на этом устройстве.','Продолжить');
const save=()=>localStorage.setItem('zaika3d-save',JSON.stringify({found:items.filter(i=>i.found).map(i=>items.indexOf(i)),stars,hearts}));try{let s=JSON.parse(localStorage.getItem('zaika3d-save')||'null');if(s){for(let i of s.found||[]){if(items[i]){items[i].found=true;items[i].group.visible=false;found++}}stars=s.stars||0;hearts=s.hearts||0;updateHud()}}catch{}
const keys=new Set();addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','W','A','S','D',' '].includes(e.key))e.preventDefault();keys.add(e.key.toLowerCase());if(e.key===' '&&player.position.y<.03)velY=6.8});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function animate(t){requestAnimationFrame(animate);let dt=Math.min((t-last)/1000||.016,.04);last=t;const kx=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0),ky=(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0);const mx=THREE.MathUtils.clamp(move.x+kx,-1,1),my=THREE.MathUtils.clamp(move.y+ky,-1,1);
let forward=new THREE.Vector3(-Math.sin(player.rotation.y),0,-Math.cos(player.rotation.y)),right=new THREE.Vector3(Math.cos(player.rotation.y),0,-Math.sin(player.rotation.y));let direction=forward.clone().multiplyScalar(-my).add(right.multiplyScalar(mx));if(direction.lengthSq()>.01){direction.normalize();let target=Math.atan2(-direction.x,-direction.z);let diff=Math.atan2(Math.sin(target-player.rotation.y),Math.cos(target-player.rotation.y));player.rotation.y+=diff*Math.min(1,dt*10);let speed=(run||keys.has('shift'))?7:4;player.position.addScaledVector(direction,speed*dt);player.userData.walk=(player.userData.walk||0)+dt*speed*2;player.children[0].position.y=.72+Math.sin(player.userData.walk)*.045;player.children[0].rotation.z=Math.sin(player.userData.walk)*.07}else player.children[0].rotation.z*=.9;
velY-=17*dt;player.position.y=Math.max(0,player.position.y+velY*dt);if(player.position.y===0)velY=0;
player.position.x=THREE.MathUtils.clamp(player.position.x,-36,36);player.position.z=THREE.MathUtils.clamp(player.position.z,-36,36);
let desired=new THREE.Vector3(player.position.x+Math.sin(player.rotation.y)*7,player.position.y+5.3,player.position.z+Math.cos(player.rotation.y)*8);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(player.position.x,player.position.y+1.1,player.position.z);
items.forEach((it,i)=>{if(!it.found){it.group.rotation.y+=dt*.8;it.group.position.y=.85+Math.sin(t*.002+i)*.16}});bugs.forEach((b,i)=>{b.o.position.y+=Math.sin(t*.001*b.speed+b.phase)*dt*.22;b.o.position.x+=Math.cos(t*.0006+b.phase)*dt*.16});
portals.forEach((p,i)=>{p.g.rotation.y+=dt*.3;p.g.children[0].material.emissiveIntensity=1.2+Math.sin(t*.003+i)*.6});stations.forEach(s=>s.g.children[1].position.y=.95+Math.sin(t*.003)*.12);
let n=checkStation();if(!n)nearest();else setNear(n);
if(stars>=5&&!finalPortal.visible){finalPortal.visible=true;toast('Открылся новый путь на востоке — в Тайный волшебный сад! 🌷')}
renderer.render(scene,camera);if(Math.floor(t/1500)!==Math.floor((t-dt*1000)/1500))save()}
requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.8))});
$('#loading').classList.add('done');setTimeout(()=>$('#loading').remove(),800);updateHud();
modal('Для самой прекрасной девочки в моей жизни…','Однажды открылся маленький волшебный мир. Здесь можно гулять, искать сокровища, разгадывать загадки и собирать звёзды. А главное — этот мир создан специально для тебя, Зайка.','Начать приключение ❤️');

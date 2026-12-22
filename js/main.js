import * as THREE from 'three';

const mount=document.querySelector('#classroom');
const intro=document.querySelector('#intro');
const startBtn=document.querySelector('#startLesson');
const backBtn=document.querySelector('#backClass');
const voiceBtn=document.querySelector('#voiceBtn');
const voiceLabel=document.querySelector('#voiceLabel');
const footerNote=document.querySelector('#footerNote');
const statusText=document.querySelector('#statusText');
const caption=document.querySelector('#teacherCaption');
const speakerName=document.querySelector('#speakerName');
const spokenText=document.querySelector('#spokenText');
const voiceHint=document.querySelector('#voiceHint');
const tagLeft=document.querySelector('#tagLeft');
const tagRight=document.querySelector('#tagRight');

// Haqiqiy generativ AI uchun shu manzilga xavfsiz backend ulanadi.
// API kalitini hech qachon GitHub'dagi frontend kodiga yozmang.
const AI_ENDPOINT='';

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9bb5c5);
scene.fog=new THREE.Fog(0x9bb5c5,18,52);
const camera=new THREE.PerspectiveCamera(43,1,.1,100);
const wideCamera=new THREE.Vector3(0,5.8,15.8);
const lessonCamera=new THREE.Vector3(0,4.8,4.2);
camera.position.copy(wideCamera);camera.lookAt(0,2.1,0);

const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xe4f6ff,0x59636c,2.1));
const sun=new THREE.DirectionalLight(0xffedcf,2.5);
sun.position.set(-5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const fill=new THREE.DirectionalLight(0x8dc9ff,1.1);fill.position.set(7,5,-5);scene.add(fill);
const mat=(color,metalness=0,roughness=.55)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(34,34),mat(0x8799a1));
floor.rotation.x=-Math.PI/2;floor.position.y=-.04;floor.receiveShadow=true;scene.add(floor);
const backWall=new THREE.Mesh(new THREE.BoxGeometry(24,9,.25),mat(0xd7e1e1));
backWall.position.set(0,4.45,-8);backWall.receiveShadow=true;scene.add(backWall);
for(const x of [-11.9,11.9]){const w=new THREE.Mesh(new THREE.BoxGeometry(.2,9,16),mat(0xb9cbd0));w.position.set(x,4.45,0);scene.add(w);}

// Doska endi HTML panel emas, sinfxonaning 3D devoridagi yoziladigan sirt.
const boardFrame=new THREE.Mesh(new THREE.BoxGeometry(7.5,3.65,.24),mat(0x62452f,.35,.35));
boardFrame.position.set(0,3.8,-7.78);boardFrame.castShadow=true;scene.add(boardFrame);
const boardCanvas=document.createElement('canvas');boardCanvas.width=1280;boardCanvas.height=640;
const boardCtx=boardCanvas.getContext('2d');
const boardTexture=new THREE.CanvasTexture(boardCanvas);boardTexture.colorSpace=THREE.SRGBColorSpace;
const boardSurface=new THREE.Mesh(new THREE.BoxGeometry(7.22,3.37,.075),new THREE.MeshStandardMaterial({map:boardTexture,roughness:.82,emissive:0x17251f,emissiveIntensity:.12}));
boardSurface.position.set(0,3.8,-7.61);boardSurface.receiveShadow=true;scene.add(boardSurface);
const ledge=new THREE.Mesh(new THREE.BoxGeometry(7.6,.13,.38),mat(0x8b6849));ledge.position.set(0,2.0,-7.52);scene.add(ledge);
function writeBoard({title='안녕하세요',roman='Annyeonghaseyo',meaning='Salom / Assalomu alaykum',note='Koreys tilida salomlashishning odobli shakli.',extra='오늘도 함께 공부해요!' }={}){
 const c=boardCtx,w=boardCanvas.width,h=boardCanvas.height;
 c.clearRect(0,0,w,h);c.fillStyle='#183e3b';c.fillRect(0,0,w,h);
 c.strokeStyle='#a9d5c6';c.lineWidth=3;c.strokeRect(24,24,w-48,h-48);
 c.fillStyle='#9bd9c6';c.font='700 25px Arial';c.fillText('KOREAN SENSEI  •  DARS DOSKASI',58,72);
 c.fillStyle='#f3f8e9';c.font='700 94px Arial';c.fillText(title,60,220);
 c.fillStyle='#9ee7d5';c.font='600 43px Arial';c.fillText(roman,64,292);
 c.strokeStyle='#6faaa0';c.lineWidth=2;c.beginPath();c.moveTo(62,330);c.lineTo(w-62,330);c.stroke();
 c.fillStyle='#fff2c9';c.font='700 39px Arial';wrapText(c,meaning,64,400,w-128,52);
 c.fillStyle='#d2e5dc';c.font='30px Arial';wrapText(c,note,64,485,w-128,42);
 c.fillStyle='#92c8b9';c.font='italic 27px Arial';c.fillText(extra,64,590);
 boardTexture.needsUpdate=true;
}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){
 const words=String(text).split(' ');let line='';
 for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y);line=word;y+=lineHeight;}else line=test;}
 if(line)ctx.fillText(line,x,y);
}
writeBoard();

for(let i=-2;i<=2;i++){
 const win=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.8,.12),mat(0x8fc4d7,.15,.3));
 win.position.set(i*4.3,5.1,-7.78);if(i!==0)scene.add(win);
}
const deskMat=mat(0x9b7958);
for(let z=1;z>=-3;z-=2){
 const desk=new THREE.Mesh(new THREE.BoxGeometry(3.4,.16,1.1),deskMat);desk.position.set(0,.95,z);desk.castShadow=true;scene.add(desk);
 for(const x of [-1.45,1.45])for(const zz of [z-.4,z+.4]){const leg=new THREE.Mesh(new THREE.BoxGeometry(.1,.9,.1),mat(0x3c4d58));leg.position.set(x,.48,zz);scene.add(leg);}
}

function makeRobot(name,primary,accent,secondary,x,z,kind){
 const root=new THREE.Group();root.position.set(x,0,z);scene.add(root);
 const body=new THREE.Group();root.add(body);
 const shell=mat(primary,.62,.24),dark=mat(0x182b3b,.72,.27),glow=mat(accent,.5,.2),trim=mat(secondary,.55,.25);
 const glass=new THREE.MeshPhysicalMaterial({color:0x071521,metalness:.7,roughness:.1,clearcoat:1,clearcoatRoughness:.08});
 const sphere=(r,m)=>new THREE.Mesh(new THREE.SphereGeometry(r,24,18),m);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.49,.72,6,16),shell);torso.position.y=1.55;torso.castShadow=true;body.add(torso);
 const chestPlate=new THREE.Mesh(new THREE.BoxGeometry(.72,.62,.12),trim);chestPlate.position.set(0,1.62,.39);chestPlate.castShadow=true;body.add(chestPlate);
 const chestGlass=new THREE.Mesh(new THREE.BoxGeometry(.49,.24,.035),glass);chestGlass.position.set(0,1.67,.46);body.add(chestGlass);
 const chestLight=new THREE.Mesh(new THREE.BoxGeometry(.3,.035,.025),glow);chestLight.position.set(0,1.68,.485);body.add(chestLight);
 const badge=sphere(.105,glow);badge.position.set(0,1.28,.48);body.add(badge);
 const head=new THREE.Group();head.position.y=2.58;body.add(head);
 const skull=sphere(.58,shell);skull.scale.set(1.04,.94,.9);skull.castShadow=true;head.add(skull);
 const brow=new THREE.Mesh(new THREE.BoxGeometry(.92,.12,.18),dark);brow.position.set(0,.27,.43);head.add(brow);
 const face=new THREE.Mesh(new THREE.BoxGeometry(.88,.43,.16),glass);face.position.set(0,-.025,.49);head.add(face);
 for(const ex of [-.22,.22]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.09,18,14),glow);eye.position.set(ex,.025,.585);head.add(eye);const shine=new THREE.Mesh(new THREE.SphereGeometry(.027,10,8),mat(0xffffff));shine.position.set(ex-.025,.06,.65);head.add(shine);}
 const mouth=new THREE.Mesh(new THREE.BoxGeometry(.22,.035,.025),glow);mouth.position.set(0,-.19,.585);head.add(mouth);
 for(const ex of [-.61,.61]){
  const ear=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.15,20),dark);ear.rotation.z=Math.PI/2;ear.position.set(ex,0,0);head.add(ear);
  const earLight=new THREE.Mesh(new THREE.TorusGeometry(.105,.025,8,24),glow);earLight.position.set(ex*1.12,0,.02);earLight.rotation.y=Math.PI/2;head.add(earLight);
 }
 const antenna=new THREE.Group();antenna.position.set(kind==='strict'?.22:-.22,.55,0);head.add(antenna);
 const antennaStem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.04,.25,10),dark);antennaStem.position.y=.12;antenna.add(antennaStem);
 const antennaTip=sphere(.09,glow);antennaTip.position.y=.27;antenna.add(antennaTip);
 const arms=[];
 for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*.55,2.02,0);body.add(pivot);
  const shoulder=sphere(.26,trim);pivot.add(shoulder);
  const shoulderCap=new THREE.Mesh(new THREE.SphereGeometry(.205,18,14),shell);shoulderCap.position.set(side*.025,.02,.07);pivot.add(shoulderCap);
  const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.15,.47,5,10),shell);upper.position.y=-.34;upper.castShadow=true;pivot.add(upper);
  const elbow=new THREE.Group();elbow.position.y=-.62;pivot.add(elbow);
  const joint=sphere(.14,dark);elbow.add(joint);
  const fore=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.43,5,10),shell);fore.position.y=-.29;fore.castShadow=true;elbow.add(fore);
  const wrist=new THREE.Mesh(new THREE.TorusGeometry(.14,.035,8,24),glow);wrist.position.y=-.5;elbow.add(wrist);
  const hand=sphere(.16,trim);hand.position.y=-.57;elbow.add(hand);
  arms.push({pivot,elbow,side});
 }
 const legs=[];
 for(const side of [-1,1]){
  const hip=new THREE.Group();hip.position.set(side*.24,.94,0);body.add(hip);
  const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.18,.43,5,10),trim);thigh.position.y=-.3;hip.add(thigh);
  const knee=sphere(.15,glow);knee.position.y=-.59;hip.add(knee);
  const shin=new THREE.Mesh(new THREE.CapsuleGeometry(.145,.42,5,10),shell);shin.position.y=-.78;hip.add(shin);
  const boot=new THREE.Mesh(new THREE.BoxGeometry(.36,.19,.53),dark);boot.position.set(0,-1.04,.13);boot.castShadow=true;hip.add(boot);
  const bootLine=new THREE.Mesh(new THREE.BoxGeometry(.29,.035,.035),glow);bootLine.position.set(0,-1.04,.4);hip.add(bootLine);
  legs.push(hip);
 }
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.72,.025,8,48),glow);ring.rotation.x=Math.PI/2;ring.position.y=.05;root.add(ring);
 const shoulderBack=new THREE.Mesh(new THREE.BoxGeometry(.92,.22,.25),dark);shoulderBack.position.set(0,2.14,-.05);body.add(shoulderBack);
 return{name,root,body,head,arms,legs,kind,phase:kind==='strict'?1.3:3.8,mouth,glow};
}
const strict=makeRobot('QAT’IY SENSEI',0xdce8f0,0x40d8ee,0x647f9b,-2.2,-1.8,'strict');
const cheerful=makeRobot('QUVNOQ SENSEI',0xffd28b,0x69edc1,0xb9824b,2.2,-1.8,'cheerful');
const robots=[strict,cheerful];

let mode='intro',transitionStart=0,transitionFrom=null,transitionTo=null;
const clock=new THREE.Clock();
const smooth=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function moveToLesson(){
 if(mode!=='intro')return;
 mode='transition';transitionStart=performance.now();
 transitionFrom={cam:camera.position.clone(),look:new THREE.Vector3(0,2.1,0),poses:robots.map(r=>r.root.position.clone())};
 transitionTo={cam:lessonCamera.clone(),look:new THREE.Vector3(0,3.6,-5.7),poses:[new THREE.Vector3(-3.65,0,-1.25),new THREE.Vector3(3.65,0,-1.25)]};
 intro.classList.add('hidden');caption.classList.remove('hidden');voiceHint.classList.remove('hidden');
 tagLeft.classList.remove('hidden');tagRight.classList.remove('hidden');
 footerNote.classList.add('hidden');startBtn.classList.add('hidden');voiceBtn.classList.remove('hidden');backBtn.classList.remove('hidden');
 statusText.textContent='LESSON MODE';
 say('QAT’IY SENSEI','Bugun koreys tilida salomlashishni o‘rganamiz. Doskaga qarang.',strict,false);
}
function moveToIntro(){
 if(mode!=='lesson')return;
 stopListening();mode='return';transitionStart=performance.now();
 transitionFrom={cam:camera.position.clone(),look:new THREE.Vector3(0,3.6,-5.7),poses:robots.map(r=>r.root.position.clone())};
 transitionTo={cam:wideCamera.clone(),look:new THREE.Vector3(0,2.1,0),poses:[new THREE.Vector3(-2.2,0,-1.8),new THREE.Vector3(2.2,0,-1.8)]};
 caption.classList.add('hidden');voiceHint.classList.add('hidden');tagLeft.classList.add('hidden');tagRight.classList.add('hidden');
 voiceBtn.classList.add('hidden');backBtn.classList.add('hidden');startBtn.classList.remove('hidden');footerNote.classList.remove('hidden');
 footerNote.textContent='Ikki ustoz bilan tanishing';statusText.textContent='VIRTUAL CLASSROOM';
}
startBtn.addEventListener('click',moveToLesson);backBtn.addEventListener('click',moveToIntro);

function say(name,text,korean=false){
 speakerName.textContent=name;spokenText.textContent=text;
 if(!('speechSynthesis'in window))return;
 window.speechSynthesis.cancel();
 const utter=new SpeechSynthesisUtterance(text);
 utter.lang=korean?'ko-KR':'uz-UZ';utter.rate=korean?.82:.94;utter.pitch=name.includes('QUVNOQ')?1.13:.86;
 const voices=window.speechSynthesis.getVoices();
 const preferred=voices.find(v=>korean?v.lang.toLowerCase().startsWith('ko'):v.lang.toLowerCase().startsWith('uz'));
 if(preferred)utter.voice=preferred;
 window.speechSynthesis.speak(utter);
}
function setLessonBoard(title,roman,meaning,note){
 writeBoard({title,roman,meaning,note,extra:'천천히, 정확하게!  •  Birga mashq qilamiz.'});
}
function localTeacherReply(question){
 const q=question.toLowerCase();
 if(/안녕|salom|salomlash/.test(q)){setLessonBoard('안녕하세요','Annyeonghaseyo','Salom / Assalomu alaykum','Hurmatli va odobli salomlashish shakli.');return{teacher:'QAT’IY SENSEI',text:'안녕하세요. Bu odobli salomlashish shakli. Talaffuzini sekin takrorlang: An-nyeong-ha-se-yo.'};}
 if(/감사|rahmat|minnat/.test(q)){setLessonBoard('감사합니다','Gamsahamnida','Rahmat','Minnatdorchilik bildirishning odobli shakli.');return{teacher:'QUVNOQ SENSEI',text:'감사합니다! Bu “rahmat” degani. Koreys tilida juda ko‘p ishlatiladi.'};}
 if(/이름|ism|tanishtir/.test(q)){setLessonBoard('제 이름은…','Je ireumeun…','Mening ismim…','O‘zingizni tanishtirish uchun ishlatiladi.');return{teacher:'QAT’IY SENSEI',text:'제 이름은 Samir입니다. Bu “Mening ismim Samir” degani. Ismni o‘zingiznikiga almashtiring.'};}
 if(/qiyin|어렵|tushunmad/.test(q)){return{teacher:'QUVNOQ SENSEI',text:'Shoshilmang! Avval bitta so‘zni tushunib olaylik, keyin gap tuzamiz. Qayta tushuntirib beraman.'};}
 if(/nima|qanday|tarjima|ma.n/.test(q)){return{teacher:'QAT’IY SENSEI',text:'Savolingizni oldim. Hozircha men boshlang‘ich salomlashish darsidagi so‘zlar bo‘yicha javob bera olaman. Yangi mavzularni AI serveriga ulanganimizdan keyin erkin tushuntiraman.'};}
 return{teacher:'QUVNOQ SENSEI',text:'Qiziq savol! Hozirgi sinov versiyasida men cheklangan dars javoblariga egaman. Keling, avval doskadagi iborani birga mashq qilamiz: 안녕하세요.'};
}
async function askTeachers(question){
 say('QAT’IY SENSEI','Savolingizni eshitdim. Bir oz o‘ylab ko‘raylik.',false);
 if(AI_ENDPOINT){
  try{
   const response=await fetch(AI_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:question,language:'uz',lesson:'Koreys tili boshlang‘ich darsi',teachers:['qat’iy','quvnoq']})});
   if(!response.ok)throw new Error('AI server javob bermadi');
   const data=await response.json();
   const reply=data.reply||data.message;
   if(reply){say(data.teacher||'QUVNOQ SENSEI',reply);return;}
  }catch(error){console.warn('AI backend:',error);}
 }
 const result=localTeacherReply(question);
 setTimeout(()=>say(result.teacher,result.text),450);
}

const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognition=null,listening=false;
function stopListening(){
 if(recognition&&listening){try{recognition.stop();}catch(e){}}
 listening=false;voiceBtn.classList.remove('listening');voiceLabel.textContent='GAPIRISH';
}
function startListening(){
 if(!SpeechRecognition){
  say('QAT’IY SENSEI','Bu brauzer ovoz orqali tinglashni qo‘llamayapti. Chrome brauzerida mikrofon ruxsatini tekshiring.',false);
  return;
 }
 recognition=new SpeechRecognition();recognition.lang='uz-UZ';recognition.interimResults=false;recognition.maxAlternatives=1;
 recognition.onstart=()=>{listening=true;voiceBtn.classList.add('listening');voiceLabel.textContent='TINGLAYAPMAN…';voiceHint.textContent='Savolingizni o‘zbek tilida ayting';};
 recognition.onerror=(event)=>{stopListening();say('QUVNOQ SENSEI',event.error==='not-allowed'?'Mikrofonga ruxsat berilmadi. Brauzer sozlamasidan ruxsat bering.':'Ovozni aniqlashda xatolik bo‘ldi. Yana urinib ko‘ring.');};
 recognition.onend=()=>{stopListening();voiceHint.textContent='Gapirish uchun mikrofonni bosing';};
 recognition.onresult=(event)=>{
  const question=event.results[0][0].transcript;
  voiceHint.textContent='Siz: '+question;
  askTeachers(question);
 };
 try{recognition.start();}catch(e){stopListening();}
}
voiceBtn.addEventListener('click',()=>{if(listening)stopListening();else startListening();});

function resize(){
 const w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return;
 camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
}
new ResizeObserver(resize).observe(mount);resize();

function animate(){
 requestAnimationFrame(animate);
 const now=clock.elapsedTime;
 if(mode==='transition'||mode==='return'){
  const p=Math.min((performance.now()-transitionStart)/1500,1),s=smooth(p);
  camera.position.lerpVectors(transitionFrom.cam,transitionTo.cam,s);
  camera.lookAt(transitionFrom.look.clone().lerp(transitionTo.look,s));
  robots.forEach((r,i)=>r.root.position.lerpVectors(transitionFrom.poses[i],transitionTo.poses[i],s));
  if(p>=1)mode=mode==='transition'?'lesson':'intro';
 }
 robots.forEach((r,i)=>{
  const walking=mode==='intro'||mode==='transition'||mode==='return';
  const phase=now*2.05+r.phase;
  r.body.position.y=walking?Math.abs(Math.sin(phase))*.045:Math.sin(now*1.5+r.phase)*.025;
  r.head.rotation.y=Math.sin(now*.7+r.phase)*.12;
  r.head.rotation.z=Math.sin(now*.9+r.phase)*.035;
  r.legs[0].rotation.x=walking?Math.sin(phase)*.43:0;
  r.legs[1].rotation.x=walking?Math.sin(phase+Math.PI)*.43:0;
  r.arms.forEach((a,j)=>{
   if(mode==='lesson'||mode==='transition'){
    a.pivot.rotation.z=(j===0?-1:1)*(r.kind==='strict'?.38:.65)+Math.sin(now*1.4+i)*.08;
    a.elbow.rotation.z=(j===0?-.35:.25)+Math.sin(now*1.8+j)*.08;
   }else{a.pivot.rotation.z=(j===0?-.12:.12)+Math.sin(phase+j)*.12;a.elbow.rotation.z=.08;}
  });
  r.mouth.scale.y=(listening?1.8:1);
  if(walking)r.root.rotation.y=Math.sin(phase*.5)*.08;
  else r.root.rotation.y=i===0?.12:-.12;
 });
 renderer.render(scene,camera);
}
animate();

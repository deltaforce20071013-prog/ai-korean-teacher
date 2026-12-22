import * as THREE from 'three';

const mount = document.querySelector('#classroom');
const intro = document.querySelector('#intro');
const lessonUI = document.querySelector('#lessonUI');
const startBtn = document.querySelector('#startLesson');
const backBtn = document.querySelector('#backClass');
const footerNote = document.querySelector('#footerNote');
const tagLeft = document.querySelector('#tagLeft');
const tagRight = document.querySelector('#tagRight');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb5c5);
scene.fog = new THREE.Fog(0x9bb5c5, 17, 48);

const camera = new THREE.PerspectiveCamera(43, 1, 0.1, 100);
const wideCamera = new THREE.Vector3(0, 5.8, 15.8);
const lessonCamera = new THREE.Vector3(0, 4.5, 9.2);
camera.position.copy(wideCamera);
camera.lookAt(0, 2.1, 0);

const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdff3ff, 0x58616b, 2.0));
const sun = new THREE.DirectionalLight(0xffedcf, 2.5);
sun.position.set(-5, 10, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(1024,1024);
scene.add(sun);
const fill = new THREE.DirectionalLight(0x8dc9ff, 1.0);
fill.position.set(7,5,-5);
scene.add(fill);

const mat = (color, metalness=0, roughness=.55) => new THREE.MeshStandardMaterial({color,metalness,roughness});
const floorMat = mat(0x8b9ca3);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(34,34),floorMat);
floor.rotation.x=-Math.PI/2; floor.position.y=-.04; floor.receiveShadow=true; scene.add(floor);

const wallMat=mat(0xd7e1e1);
const backWall=new THREE.Mesh(new THREE.BoxGeometry(24,9,.25),wallMat);
backWall.position.set(0,4.45,-8); backWall.receiveShadow=true; scene.add(backWall);
const sideMat=mat(0xb9cbd0);
for(const x of [-11.9,11.9]){
 const w=new THREE.Mesh(new THREE.BoxGeometry(.2,9,16),sideMat);
 w.position.set(x,4.45,0);scene.add(w);
}
const trim=mat(0x315365);
const boardFrame=new THREE.Mesh(new THREE.BoxGeometry(7.3,3.5,.22),mat(0x72543c));
boardFrame.position.set(0,3.8,-7.78);boardFrame.castShadow=true;scene.add(boardFrame);
const boardSurface=new THREE.Mesh(new THREE.BoxGeometry(7.05,3.25,.08),mat(0x244d4b,.05,.8));
boardSurface.position.set(0,3.8,-7.63);scene.add(boardSurface);
const ledge=new THREE.Mesh(new THREE.BoxGeometry(7.4,.12,.35),mat(0x8b6849));
ledge.position.set(0,2.02,-7.55);scene.add(ledge);

for(let i=-2;i<=2;i++){
 const win=new THREE.Mesh(new THREE.BoxGeometry(2.1,2.8,.12),mat(0x8fc4d7,.15,.3));
 win.position.set(i*4.3,5.1,-7.78); if(i!==0)scene.add(win);
}
const deskMat=mat(0x9b7958);
for(let z=1;z>=-3;z-=2){
 const desk=new THREE.Mesh(new THREE.BoxGeometry(3.4,.16,1.1),deskMat);
 desk.position.set(0,.95,z);desk.castShadow=true;scene.add(desk);
 for(const x of [-1.45,1.45])for(const zz of [z-.4,z+.4]){
  const leg=new THREE.Mesh(new THREE.BoxGeometry(.1,.9,.1),mat(0x3c4d58));
  leg.position.set(x,.48,zz);scene.add(leg);
 }
}

function makeRobot(name, primary, accent, x, z, kind){
 const root=new THREE.Group();root.position.set(x,0,z);scene.add(root);
 const body=new THREE.Group();root.add(body);
 const shell=mat(primary,.48,.27), dark=mat(0x263847,.55,.3), glow=mat(accent,.35,.22), glass=new THREE.MeshStandardMaterial({color:0x071522,metalness:.65,roughness:.12});
 const sphere=(r,m)=>new THREE.Mesh(new THREE.SphereGeometry(r,24,18),m);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.48,.75,6,12),shell);
 torso.position.y=1.55;torso.castShadow=true;body.add(torso);
 const chest=new THREE.Mesh(new THREE.BoxGeometry(.48,.24,.08),glow);chest.position.set(0,1.65,.45);body.add(chest);
 const head=new THREE.Group();head.position.y=2.55;body.add(head);
 const skull=sphere(.57,shell);skull.scale.set(1,.9,.85);skull.castShadow=true;head.add(skull);
 const face=new THREE.Mesh(new THREE.BoxGeometry(.78,.38,.13),glass);face.position.set(0,-.04,.46);head.add(face);
 for(const ex of [-.19,.19]){
  const eye=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),glow);eye.position.set(ex,.01,.54);head.add(eye);
 }
 const mouth=new THREE.Mesh(new THREE.BoxGeometry(.2,.035,.025),glow);mouth.position.set(0,-.17,.54);head.add(mouth);
 const earGeo=new THREE.CylinderGeometry(.12,.12,.12,16);
 for(const ex of [-.59,.59]){const ear=new THREE.Mesh(earGeo,dark);ear.rotation.z=Math.PI/2;ear.position.set(ex,0,0);head.add(ear);const e2=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),glow);e2.position.set(ex*1.12,0,0);head.add(e2)}
 const shoulderGeo=new THREE.SphereGeometry(.22,16,12);
 const arms=[];
 for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*.53,2.03,0);body.add(pivot);
  const shoulder=new THREE.Mesh(shoulderGeo,dark);pivot.add(shoulder);
  const upper=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.48,4,8),shell);upper.position.y=-.34;upper.castShadow=true;pivot.add(upper);
  const elbow=new THREE.Group();elbow.position.y=-.62;pivot.add(elbow);
  const fore=new THREE.Mesh(new THREE.CapsuleGeometry(.12,.43,4,8),shell);fore.position.y=-.29;fore.castShadow=true;elbow.add(fore);
  const hand=sphere(.16,glow);hand.position.y=-.56;elbow.add(hand);
  arms.push({pivot,elbow,side});
 }
 const legs=[];
 for(const side of [-1,1]){
  const hip=new THREE.Group();hip.position.set(side*.23,.95,0);body.add(hip);
  const thigh=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.43,4,8),dark);thigh.position.y=-.3;hip.add(thigh);
  const shin=new THREE.Mesh(new THREE.CapsuleGeometry(.14,.42,4,8),shell);shin.position.y=-.75;hip.add(shin);
  const foot=new THREE.Mesh(new THREE.BoxGeometry(.32,.16,.48),dark);foot.position.set(0,-1.02,.12);hip.add(foot);
  legs.push(hip);
 }
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.7,.025,8,48),glow);ring.rotation.x=Math.PI/2;ring.position.y=.05;root.add(ring);
 return {name,root,body,head,arms,legs,kind,homeX:x,homeZ:z,phase:Math.random()*6.28};
}
const strict=makeRobot('Strict Sensei',0xe6edf1,0x37c9db,-2.2,-1.8,'strict');
const kind=makeRobot('Kind Sensei',0xf2b96d,0x63e2b0,2.2,-1.8,'kind');
const robots=[strict,kind];

let mode='intro', transitionStart=0, transitionFrom=null, transitionTo=null;
const clock=new THREE.Clock();
const smooth=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function moveToLesson(){
 if(mode!=='intro')return;
 mode='transition';transitionStart=performance.now();
 transitionFrom={cam:camera.position.clone(),look:new THREE.Vector3(0,2.1,0),poses:robots.map(r=>r.root.position.clone())};
 transitionTo={cam:lessonCamera.clone(),look:new THREE.Vector3(0,3.6,-5.7),poses:[new THREE.Vector3(-3.55,0,-1.3),new THREE.Vector3(3.55,0,-1.3)]};
 intro.classList.add('hidden');lessonUI.classList.remove('hidden');tagLeft.classList.remove('hidden');tagRight.classList.remove('hidden');
 footerNote.textContent='Dars rejimi • Koreys tili';
 startBtn.classList.add('hidden');backBtn.classList.remove('hidden');
}
function moveToIntro(){
 if(mode!=='lesson')return;
 mode='return';transitionStart=performance.now();
 transitionFrom={cam:camera.position.clone(),look:new THREE.Vector3(0,3.6,-5.7),poses:robots.map(r=>r.root.position.clone())};
 transitionTo={cam:wideCamera.clone(),look:new THREE.Vector3(0,2.1,0),poses:[new THREE.Vector3(-2.2,0,-1.8),new THREE.Vector3(2.2,0,-1.8)]};
 lessonUI.classList.add('hidden');tagLeft.classList.add('hidden');tagRight.classList.add('hidden');
 footerNote.textContent='Ikki ustoz bilan tanishing';
 backBtn.classList.add('hidden');startBtn.classList.remove('hidden');
}
startBtn.addEventListener('click',moveToLesson);
backBtn.addEventListener('click',moveToIntro);

function resize(){
 const w=mount.clientWidth,h=mount.clientHeight;
 if(!w||!h)return;
 camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
}
new ResizeObserver(resize).observe(mount);resize();

function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04), now=clock.elapsedTime;
 if(mode==='transition'||mode==='return'){
  const p=Math.min((performance.now()-transitionStart)/1450,1),s=smooth(p);
  camera.position.lerpVectors(transitionFrom.cam,transitionTo.cam,s);
  const look=transitionFrom.look.clone().lerp(transitionTo.look,s);camera.lookAt(look);
  robots.forEach((r,i)=>r.root.position.lerpVectors(transitionFrom.poses[i],transitionTo.poses[i],s));
  if(p>=1)mode=mode==='transition'?'lesson':'intro';
 }
 robots.forEach((r,i)=>{
  const active=mode==='lesson';
  const walking=mode==='intro'||mode==='transition'||mode==='return';
  const phase=now*2.1+r.phase;
  r.body.position.y=walking?Math.abs(Math.sin(phase))*.045:Math.sin(now*1.6+r.phase)*.025;
  r.head.rotation.y=Math.sin(now*.7+r.phase)*.12;
  r.head.rotation.z=Math.sin(now*.9+r.phase)*.035;
  r.legs[0].rotation.x=walking?Math.sin(phase)*.48:0;
  r.legs[1].rotation.x=walking?Math.sin(phase+Math.PI)*.48:0;
  r.arms.forEach((a,j)=>{
   if(active){
    a.pivot.rotation.z=(j===0?-1:1)*(r.kind==='strict'?.38:.65)+Math.sin(now*1.4+i)*.08;
    a.elbow.rotation.z=(j===0?-.35:.25)+Math.sin(now*1.8+j)*.08;
   }else{
    a.pivot.rotation.z=(j===0?-.12:.12)+Math.sin(phase+j)*.12;
    a.elbow.rotation.z=.08;
   }
  });
  if(walking)r.root.rotation.y=Math.sin(phase*.5)*.08;
  else r.root.rotation.y=i===0?.12:-.12;
 });
 renderer.render(scene,camera);
}
animate();
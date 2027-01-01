import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";

let scene, camera, renderer, character, mixer;
let clock = new THREE.Clock();
let naach = false, chalRaha = false;
let rang = localStorage.getItem("charColor") || "#ffffff";

export function pandaBanao(rangHex = "#ffffff", size = 1){
  const g = new THREE.Group();
  const safed = new THREE.MeshStandardMaterial({ color:rangHex, roughness:.55 });
  const kaala = new THREE.MeshStandardMaterial({ color:0x222233, roughness:.6 });
  const gulaabi = new THREE.MeshStandardMaterial({ color:0xff9ecb });
  const chamak = new THREE.MeshBasicMaterial({ color:0xffffff });

  const pet = new THREE.Mesh(new THREE.SphereGeometry(1,36,36), safed);
  pet.scale.set(1, 1.12, .92);
  g.add(pet);
  const petSafed = new THREE.Mesh(new THREE.SphereGeometry(.68,32,32),
    new THREE.MeshStandardMaterial({ color:0xfff7fb, roughness:.7 }));
  petSafed.position.set(0, -.18, .48);
  petSafed.scale.set(1, 1.15, .55);
  g.add(petSafed);
  const sir = new THREE.Mesh(new THREE.SphereGeometry(.78,36,36), safed);
  sir.position.y = 1.48;
  sir.name = "sir";
  g.add(sir);

  [-1,1].forEach(s => {
    const kaan = new THREE.Mesh(new THREE.SphereGeometry(.3,24,24), kaala);
    kaan.position.set(.56*s, 2.08, -.02); g.add(kaan);
    const kaanAndar = new THREE.Mesh(new THREE.SphereGeometry(.16,20,20), gulaabi);
    kaanAndar.position.set(.56*s, 2.08, .2);
    kaanAndar.scale.z = .45; g.add(kaanAndar);
    const ghera = new THREE.Mesh(new THREE.SphereGeometry(.2,24,24), kaala);
    ghera.position.set(.3*s, 1.58, .64);
    ghera.scale.set(.82, 1.18, .42);
    ghera.rotation.z = -.28*s; g.add(ghera);
    const aankh = new THREE.Mesh(new THREE.SphereGeometry(.1,20,20), kaala);
    aankh.position.set(.3*s, 1.6, .78); g.add(aankh);
    const dot = new THREE.Mesh(new THREE.SphereGeometry(.035,10,10), chamak);
    dot.position.set(.34*s, 1.66, .87); g.add(dot);
    const gaal = new THREE.Mesh(new THREE.SphereGeometry(.14,20,20), gulaabi);
    gaal.position.set(.5*s, 1.32, .62);
    gaal.scale.set(1, .72, .35); g.add(gaal);
    const haath = new THREE.Mesh(new THREE.SphereGeometry(.34,24,24), kaala);
    haath.position.set(1.04*s, .38, .08);
    haath.scale.set(.78, 1.25, .78);
    haath.rotation.z = .45*s;
    haath.name = s < 0 ? "leftArm" : "rightArm"; g.add(haath);
    const pair = new THREE.Mesh(new THREE.SphereGeometry(.38,24,24), kaala);
    pair.position.set(.46*s, -1.12, .34);
    pair.scale.set(1, .72, 1.3); g.add(pair);
    const tala = new THREE.Mesh(new THREE.SphereGeometry(.2,18,18), gulaabi);
    tala.position.set(.46*s, -1.2, .78);
    tala.scale.set(1, .62, .35); g.add(tala);
  });

  const naak = new THREE.Mesh(new THREE.SphereGeometry(.13,20,20), kaala);
  naak.position.set(0, 1.38, .76);
  naak.scale.set(1.25, .78, .6); g.add(naak);
  const muh = new THREE.Mesh(
    new THREE.TorusGeometry(.17,.025,10,24,Math.PI), kaala);
  muh.position.set(0, 1.28, .76);
  muh.rotation.z = Math.PI; g.add(muh);
  g.scale.setScalar(size);
  return g;
}
window.pandaBanao = pandaBanao;

let heroChalu = false;
window.heroPandaBanao = () => {
  const box = document.getElementById("heroPanda");
  if(!box || heroChalu) return;
  heroChalu = true;
  const s = new THREE.Scene();
  const c = new THREE.PerspectiveCamera(42, box.clientWidth/190, .1, 50);
  c.position.set(0, .55, 6.4);
  const r = new THREE.WebGLRenderer({ antialias:true, alpha:true });
  r.setSize(box.clientWidth, 190);
  box.appendChild(r.domElement);
  s.add(new THREE.AmbientLight(0xffffff, 1.6));
  const roshni = new THREE.DirectionalLight(0x8b7cff, 2.4);
  roshni.position.set(3,5,4); s.add(roshni);
  const neeli = new THREE.PointLight(0x00c2ff, 18, 12);
  neeli.position.set(-3,1,3); s.add(neeli);
  const panda = pandaBanao(localStorage.getItem("charColor") || "#ffffff", .92);
  s.add(panda);
  const ghadi = new THREE.Clock();
  (function ghumao(){
    if(!document.getElementById("heroPanda")){ heroChalu = false; return; }
    requestAnimationFrame(ghumao);
    const t = ghadi.getElapsedTime();
    panda.position.y = Math.sin(t*2) * .09;
    panda.rotation.y = Math.sin(t*.8) * .38;
    const l = panda.getObjectByName("leftArm");
    const rr = panda.getObjectByName("rightArm");
    if(l) l.position.y = .38 + Math.sin(t*2.4) * .1;
    if(rr) rr.position.y = .38 - Math.sin(t*2.4) * .1;
    r.render(s, c);
  })();
};
setTimeout(() => window.heroPandaBanao(), 300);

function shuruKaro(){
  const box = document.getElementById("charBox");
  if(!box) return;
  rang = localStorage.getItem("charColor") || rang;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, box.clientWidth/340, .1, 100);
  camera.position.set(0, .6, 6.6);
  renderer = new THREE.WebGLRenderer({
    antialias:true, alpha:true, preserveDrawingBuffer:true });
  renderer.setSize(box.clientWidth, 340);
  box.appendChild(renderer.domElement);
  scene.add(new THREE.AmbientLight(0xffffff, 1.55));
  const roshni = new THREE.DirectionalLight(0x8b7cff, 2.3);
  roshni.position.set(3,5,4); scene.add(roshni);
  const neeli = new THREE.PointLight(0x00c2ff, 20, 14);
  neeli.position.set(-3.5,1.5,3); scene.add(neeli);
  const zameen = new THREE.Mesh(new THREE.CircleGeometry(1.7,40),
    new THREE.MeshStandardMaterial({ color:0x1d1d45 }));
  zameen.rotation.x = -Math.PI/2;
  zameen.position.y = -1.52; scene.add(zameen);
  const ghera = new THREE.Mesh(new THREE.TorusGeometry(1.7,.035,10,60),
    new THREE.MeshBasicMaterial({ color:0x6d5cff }));
  ghera.rotation.x = Math.PI/2;
  ghera.position.y = -1.5; scene.add(ghera);
  character = pandaBanao(rang, 1);
  scene.add(character);
  const face = localStorage.getItem("myFace");
  if(face) setTimeout(() => chehraLagao(face), 120);

  let dabaa = false, pehleX = 0;
  renderer.domElement.style.pointerEvents = "auto";
  renderer.domElement.style.touchAction = "none";
  renderer.domElement.onpointerdown = e => { dabaa = true; pehleX = e.clientX; };
  window.onpointerup = () => dabaa = false;
  window.onpointermove = e => {
    if(!dabaa || !character) return;
    character.rotation.y += (e.clientX - pehleX) * .02;
    pehleX = e.clientX;
  };

  chalRaha = true;
  clock.start();
  (function ghumao(){
    if(!chalRaha || !document.getElementById("charBox")) return;
    requestAnimationFrame(ghumao);
    const t = clock.getElapsedTime();
    if(character){
      const l = character.getObjectByName("leftArm");
      const r = character.getObjectByName("rightArm");
      if(naach){
        character.rotation.y += .055;
        character.position.y = Math.abs(Math.sin(t*6)) * .36;
        if(l) l.position.y = .38 + Math.sin(t*6) * .5;
        if(r) r.position.y = .38 - Math.sin(t*6) * .5;
      }else{
        character.position.y = Math.sin(t*2) * .08;
        if(l) l.position.y = .38 + Math.sin(t*2) * .08;
        if(r) r.position.y = .38 - Math.sin(t*2) * .08;
      }
    }
    mixer?.update(.016);
    renderer.render(scene, camera);
  })();
}

window.openCharacter = () => {
  rang = localStorage.getItem("charColor") || rang;
  kholoPanel("My 3D Character", `
    <div id="charBox" style="height:340px;border-radius:24px;
      background:radial-gradient(circle at 50% 20%,#2a2a66,#0d0d1d);
      overflow:hidden"></div>
    <p style="text-align:center;color:#9a9ac2">Ungli se ghuma ke dekho</p>
    <input type="color" id="colorPick" value="${rang}" style="height:52px;padding:4px">
    <button class="bigBtn" onclick="rangBadlo()">Rang Lagao</button>
    <button class="bigBtn ghost" onclick="naachToggle()">Naach Chalu / Band</button>
    <button class="bigBtn ghost" onclick="photoCharacter()">Meri Photo Se Character</button>
    <button class="bigBtn ghost" onclick="chehraHatao()">Wapas Panda Bano</button>
    <input type="file" id="gltfFile" accept=".glb,.gltf">
    <button class="bigBtn ghost" onclick="loadGltf()">GLB / GLTF Andar Lao</button>
    <button class="bigBtn" onclick="photoLo()">Photo Lo, DP Banao</button>
    <button class="bigBtn ghost" onclick="glbDownload()">GLB Download Karo</button>
    <p style="font-size:12px;color:#9a9ac2">
      Rang aur DP account me save hoga. Dusre phone se login
      karega toh wahi character aur wahi DP aayegi.
    </p>`);
  setTimeout(shuruKaro, 70);
  window.playAppMusic?.("character");
};

window.rangBadlo = async () => {
  rang = document.getElementById("colorPick").value;
  localStorage.setItem("charColor", rang);
  scene.remove(character);
  character = pandaBanao(rang, 1);
  scene.add(character);
  if(window.currentUser)
    await window.updateMyProfile({ charColor: rang });
};
window.naachToggle = () => naach = !naach;

window.loadGltf = () => {
  const f = document.getElementById("gltfFile").files[0];
  if(!f) return alert("Pehle .glb ya .gltf file chun bhai");
  new GLTFLoader().load(URL.createObjectURL(f), gltf => {
    scene.remove(character);
    character = gltf.scene;
    const box = new THREE.Box3().setFromObject(character);
    const size = box.getSize(new THREE.Vector3()).length() || 1;
    const center = box.getCenter(new THREE.Vector3());
    const scale = 3.6 / size;
    character.scale.setScalar(scale);
    character.position.sub(center.multiplyScalar(scale));
    scene.add(character);
    if(gltf.animations.length){
      mixer = new THREE.AnimationMixer(character);
      mixer.clipAction(gltf.animations[0]).play();
    }
    alert("Aa gaya bhai, tera 3D model andar hai");
  }, undefined, () => alert("Ye file nahi khuli, .glb wali try kar"));
};

window.photoLo = async () => {
  renderer.render(scene, camera);
  const chhota = document.createElement("canvas");
  chhota.width = chhota.height = 320;
  const x = chhota.getContext("2d");
  x.fillStyle = "#14142a";
  x.fillRect(0,0,320,320);
  x.drawImage(renderer.domElement, 0, 0, 320, 320);
  const photo = chhota.toDataURL("image/jpeg", .82);
  localStorage.setItem("myDP", photo);
  document.getElementById("topDp").innerHTML =
    `<img src="${photo}" draggable="false">`;
  document.getElementById("profileChar").innerHTML =
    `<img src="${photo}" draggable="false">`;
  if(window.currentUser){
    await window.updateMyProfile({ dp: photo, charColor: rang });
    window.chatJudJao?.();
  }
  const a = document.createElement("a");
  a.href = photo;
  a.download = "my-character.jpg";
  a.click();
  alert("DP ban gayi aur account me save ho gayi bhai");
};

window.glbDownload = () => {
  new GLTFExporter().parse(character, result => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([result], { type:"model/gltf-binary" }));
    a.download = "my-character.glb";
    a.click();
  }, () => alert("GLB nahi bana bhai"), { binary:true });
};

window.photoCharacter = () => {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.onchange = () => {
    const f = input.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = c.height = 512;
        const x = c.getContext("2d");
        const size = Math.min(img.width, img.height);
        x.beginPath();
        x.arc(256,256,256,0,Math.PI*2);
        x.clip();
        x.drawImage(img, (img.width-size)/2, (img.height-size)/2.4,
          size, size, 0, 0, 512, 512);
        const photo = c.toDataURL("image/jpeg", .82);
        localStorage.setItem("myFace", photo);
        chehraLagao(photo);
        alert("Ho gaya bhai, ab tu hi character hai");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(f);
  };
  input.click();
};

function chehraLagao(photo){
  if(!character) return;
  const purana = character.getObjectByName("meraChehra");
  if(purana) character.remove(purana);
  const texture = new THREE.TextureLoader().load(photo);
  const chehra = new THREE.Mesh(new THREE.CircleGeometry(.54,36),
    new THREE.MeshBasicMaterial({ map:texture, transparent:true }));
  chehra.name = "meraChehra";
  chehra.position.set(0, 1.48, .79);
  character.add(chehra);
}
window.chehraLagao = chehraLagao;
window.chehraHatao = () => {
  localStorage.removeItem("myFace");
  const c = character?.getObjectByName("meraChehra");
  if(c) character.remove(c);
};
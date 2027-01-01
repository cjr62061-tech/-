import * as THREE from "three";
import { pandaBanao } from "./character.js";

let scene, camera, renderer, panda;
let clock = new THREE.Clock();
let chalu = false, keys = {};
let baitha = false, naach = false;
let mehman = {};
let meraGhar = "";

window.openCozy = () => {
  kholoPanel("Cozy Loft", `
    <div id="cozyBox" style="height:390px;border-radius:24px;
      overflow:hidden;background:#1a1430"></div>
    <div style="display:flex;gap:8px;margin-top:10px">
      <button class="bigBtn ghost" onclick="cozyBaitho()">Sofa Par Baitho</button>
      <button class="bigBtn ghost" onclick="cozyNaacho()">Naacho</button>
    </div>
    <button class="bigBtn" onclick="cozyDostBulao()">
      Dost Ko Bulane Ka Link Copy Karo
    </button>
    <button class="bigBtn ghost" onclick="cozyDostKeGhar()">
      Dost Ke Ghar Jao
    </button>
    <div id="cozyChat" style="font-size:13px;background:#0d0d1d;
      border-radius:16px;padding:9px;margin:9px 0;min-height:46px"></div>
    <div style="display:flex;gap:8px;align-items:center">
      <input id="cozyInput" placeholder="Ghar me bolo..." style="flex:1">
      <button class="bigBtn" style="width:auto;margin:6px 0;padding:14px 18px"
        onclick="cozyBhejo()">Bhejo</button>
    </div>
    <p style="font-size:12px;color:#9a9ac2">
      PC par WASD se chalo. Ye tera ghar hai bhai.
    </p>`);
  setTimeout(cozyShuru, 70);
  window.playAppMusic?.("lofi");
};

window.cozyBaitho = () => { baitha = !baitha; naach = false; };
window.cozyNaacho = () => { naach = !naach; baitha = false; };

function dabba(w, h, d, rang, x, y, z){
  const m = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color:rang, roughness:.82 }));
  m.position.set(x, y, z);
  scene.add(m);
  return m;
}

function cozyShuru(){
  const box = document.getElementById("cozyBox");
  if(!box) return;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a1430);
  camera = new THREE.PerspectiveCamera(55, box.clientWidth / 390, .1, 100);
  renderer = new THREE.WebGLRenderer({ antialias:true });
  renderer.setSize(box.clientWidth, 390);
  renderer.domElement.style.pointerEvents = "auto";
  box.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffe0b3, 1.15));
  const lampRoshni = new THREE.PointLight(0xffb36b, 34, 22);
  lampRoshni.position.set(3.6, 3, -3);
  scene.add(lampRoshni);
  const tvRoshni = new THREE.PointLight(0x00c2ff, 16, 14);
  tvRoshni.position.set(0, 2, 3.6);
  scene.add(tvRoshni);

  dabba(12.5, .2, 10.5, 0x8a5a3b, 0, -.1, 0);
  dabba(12.5, 5.2, .2, 0x3a2f5e, 0, 2.6, -5.1);
  dabba(.2, 5.2, 10.5, 0x322852, -6.2, 2.6, 0);
  dabba(.2, 5.2, 10.5, 0x2c2450, 6.2, 2.6, 0);
  dabba(4.4, .06, 3.2, 0x6d5cff, 0, .04, -.4);

  // Khidki aur taare
  dabba(3.2, 2.3, .1, 0x0d1b3e, -2.6, 2.9, -4.95);
  dabba(3.45, .14, .14, 0xffffff, -2.6, 4.08, -4.9);
  dabba(3.45, .14, .14, 0xffffff, -2.6, 1.72, -4.9);
  dabba(.14, 2.45, .14, 0xffffff, -4.28, 2.9, -4.9);
  dabba(.14, 2.45, .14, 0xffffff, -.92, 2.9, -4.9);
  for(let i = 0; i < 46; i++){
    const tara = new THREE.Mesh(
      new THREE.SphereGeometry(.032, 6, 6),
      new THREE.MeshBasicMaterial({ color:0xffffff }));
    tara.position.set(-4.05 + Math.random() * 2.9,
      1.9 + Math.random() * 2, -4.86);
    scene.add(tara);
  }
  const chaand = new THREE.Mesh(
    new THREE.SphereGeometry(.34, 22, 22),
    new THREE.MeshBasicMaterial({ color:0xfff6d8 }));
  chaand.position.set(-1.45, 3.55, -4.84);
  scene.add(chaand);

  // Sofa
  dabba(3.6, .72, 1.45, 0xff9ecb, 0, .46, -3.45);
  dabba(3.6, 1.15, .36, 0xf27fb0, 0, 1.12, -4.12);
  dabba(.42, .95, 1.45, 0xf27fb0, -1.8, .78, -3.45);
  dabba(.42, .95, 1.45, 0xf27fb0, 1.8, .78, -3.45);
  dabba(.72, .55, .18, 0xffd54d, -.85, .98, -3.88);
  dabba(.72, .55, .18, 0x4dc3ff, .85, .98, -3.88);

  // TV
  dabba(3.35, 1.9, .13, 0x111122, 0, 1.95, 4.72);
  const tv = dabba(3.12, 1.68, .06, 0x00c2ff, 0, 1.95, 4.62);
  tv.material = new THREE.MeshBasicMaterial({ color:0x00c2ff });
  scene.userData.tv = tv;
  dabba(2.5, .16, .55, 0x5e3a1e, 0, .72, 4.45);

  // Lamp
  dabba(.13, 2.25, .13, 0x444466, 3.6, 1.12, -3);
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(.37, 22, 22),
    new THREE.MeshBasicMaterial({ color:0xffd9a0 }));
  bulb.position.set(3.6, 2.48, -3);
  scene.add(bulb);

  // Mez, ped, almari
  dabba(1.9, .13, 1.05, 0x5e3a1e, 0, .56, -1.25);
  [[-.8,-1.65],[.8,-1.65],[-.8,-.85],[.8,-.85]].forEach(([x,z]) =>
    dabba(.11, .56, .11, 0x3d2612, x, .28, z));
  dabba(.55, .75, .55, 0xc94f4f, -4.8, .38, -3.7);
  const patte = new THREE.Mesh(
    new THREE.SphereGeometry(.72, 22, 22),
    new THREE.MeshStandardMaterial({ color:0x2e8b47 }));
  patte.position.set(-4.8, 1.5, -3.7);
  scene.add(patte);

  dabba(.42, 3.5, 2.5, 0x5e3a1e, -5.85, 1.75, 1.5);
  [0xff8c42,0x4dc3ff,0x7ee787,0xffd54d,0xff5ca8].forEach((rang, i) =>
    dabba(.32, .68, .36, rang, -5.58, .75 + i * .68, .85 + (i % 2) * .75));

  // Photo frame
  dabba(1.25, 1.55, .08, 0xffd54d, 3.15, 3, -4.94);
  dabba(1.05, 1.35, .09, 0x8b7cff, 3.15, 3, -4.92);

  panda = pandaBanao(localStorage.getItem("charColor") || "#ffffff", .58);
  panda.position.set(0, 0, .8);
  scene.add(panda);

  mehman = {};
  window.onkeydown = e => keys[e.key.toLowerCase()] = true;
  window.onkeyup = e => keys[e.key.toLowerCase()] = false;

  const input = document.getElementById("cozyInput");
  if(input){
    input.onkeydown = e => { if(e.key === "Enter") cozyBhejo(); };
  }

  chalu = true;
  clock.start();

  (function chalao(){
    if(!chalu || !document.getElementById("cozyBox")) return;
    requestAnimationFrame(chalao);
    const dt = Math.min(clock.getDelta(), .05);
    const t = clock.elapsedTime;

    if(baitha){
      panda.position.set(0, .52 + Math.sin(t * 2) * .025, -3.35);
      panda.rotation.y = 0;
    }else if(naach){
      panda.position.set(0, Math.abs(Math.sin(t * 6)) * .34, -.2);
      panda.rotation.y += .07;
      const l = panda.getObjectByName("leftArm");
      const r = panda.getObjectByName("rightArm");
      if(l) l.position.y = .38 + Math.sin(t * 6) * .45;
      if(r) r.position.y = .38 - Math.sin(t * 6) * .45;
    }else{
      let x = 0, z = 0;
      if(keys["a"] || keys["arrowleft"]) x -= 1;
      if(keys["d"] || keys["arrowright"]) x += 1;
      if(keys["w"] || keys["arrowup"]) z -= 1;
      if(keys["s"] || keys["arrowdown"]) z += 1;
      if(x || z){
        panda.position.x = Math.max(-5.2,
          Math.min(5.2, panda.position.x + x * 3.5 * dt));
        panda.position.z = Math.max(-4.1,
          Math.min(4.1, panda.position.z + z * 3.5 * dt));
        panda.rotation.y = Math.atan2(x, z);
        panda.position.y = Math.abs(Math.sin(t * 9)) * .1;
      }else{
        panda.position.y = Math.sin(t * 2) * .035;
      }
    }

    if(meraGhar && Math.random() < .28){
      window.socket?.emit("cozyMove", {
        x:panda.position.x, z:panda.position.z,
        ghumav:panda.rotation.y,
        haal:baitha ? "baitha" : naach ? "naach" : "chala"
      });
    }

    const tvScreen = scene.userData.tv;
    if(tvScreen) tvScreen.material.color.setHSL((t * .07) % 1, .82, .56);

    camera.position.set(panda.position.x * .45, 4.7, 8.8);
    camera.lookAt(panda.position.x * .55, 1, -1);
    renderer.render(scene, camera);
  })();
}

window.stopCozy = () => {
  chalu = false;
  if(meraGhar) window.socket?.emit("cozyChodo");
  meraGhar = "";
};

function mehmanPanda(naam){
  const rang = ["#ff9ecb","#4dc3ff","#ffd54d","#7ee787","#ff8c42"]
    [naam.length % 5];
  const g = pandaBanao(rang, .58);
  g.position.set(2.1, 0, 1);
  scene.add(g);
  mehman[naam] = g;
  return g;
}

window.cozyDostBulao = () => {
  const mera = window.myProfile?.username;
  if(!mera) return alert("Pehle login kar bhai");
  window.chatJudJao?.();
  meraGhar = mera;
  window.socket?.emit("cozyJoin", { ghar:mera });
  const link = location.origin + location.pathname + "?ghar=" + mera;
  navigator.clipboard?.writeText(link);
  cozyChatDikhao("System", "Link copy ho gaya, dost ko bhej de");
  alert("Link copy ho gaya bhai, dost ko WhatsApp par bhej de");
};

window.cozyDostKeGhar = () => {
  const naam = prompt("Kiske ghar jana hai? Uska username likho");
  if(!naam) return;
  window.chatJudJao?.();
  meraGhar = naam.trim();
  window.socket?.emit("cozyJoin", { ghar:meraGhar });
};

function cozyChatDikhao(naam, text){
  const box = document.getElementById("cozyChat");
  if(!box) return;
  const div = document.createElement("div");
  const b = document.createElement("b");
  b.style.color = "#8b7cff";
  b.innerText = "@" + naam + " ";
  div.appendChild(b);
  div.appendChild(document.createTextNode(text));
  box.appendChild(div);
  while(box.children.length > 5) box.firstChild.remove();
  box.scrollTop = box.scrollHeight;
}

window.cozyBhejo = () => {
  const box = document.getElementById("cozyInput");
  if(!meraGhar){
    alert("Pehle dost ko bulao ya dost ke ghar jao");
    return;
  }
  if(box.value.trim()) window.socket?.emit("cozyChat", box.value);
  box.value = "";
};

window.socket?.on("cozyAaya", ({ naam }) => {
  if(!scene || !panda) return;
  if(!mehman[naam]) mehmanPanda(naam);
  cozyChatDikhao("System", "@" + naam + " ghar me aaya");
  window.socket?.emit("cozyMove", {
    x:panda.position.x, z:panda.position.z,
    ghumav:panda.rotation.y,
    haal:baitha ? "baitha" : naach ? "naach" : "chala"
  });
});

window.socket?.on("cozyMove", ({ naam, x, z, ghumav, haal }) => {
  if(!scene || naam === window.myProfile?.username) return;
  const m = mehman[naam] || mehmanPanda(naam);
  m.position.x = x;
  m.position.z = z;
  m.position.y = haal === "baitha" ? .52 : 0;
  m.rotation.y = ghumav + (haal === "naach" ? .35 : 0);
});

window.socket?.on("cozyChat", ({ naam, text }) =>
  cozyChatDikhao(naam, text));

window.socket?.on("cozyGaya", naam => {
  if(mehman[naam] && scene){
    scene.remove(mehman[naam]);
    delete mehman[naam];
  }
  cozyChatDikhao("System", "@" + naam + " chala gaya");
});
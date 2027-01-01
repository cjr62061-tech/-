import * as THREE from "three";
import { pandaBanao } from "./character.js";

let scene, camera, renderer, player;
let clock = new THREE.Clock();
let gameChalu = false, keys = {}, joy = { x:0, y:0 };
let bots = [], creatures = [], khazane = [];
let meraCreature = null, fightMe = null, boss = null;
let baarish = null, barf = null, jagah = "gaon";

const JAANWAR = [
  { naam:"Lumi Sprout", rang:"#7ee787", type:"Leaf",  power:30, swabhaav:"dost" },
  { naam:"Ember Pup",   rang:"#ff8c42", type:"Fire",  power:45, swabhaav:"gussa" },
  { naam:"Aqua Fin",    rang:"#4dc3ff", type:"Water", power:40, swabhaav:"darpok" },
  { naam:"Rocky Cub",   rang:"#b08968", type:"Rock",  power:55, swabhaav:"chalak" },
  { naam:"Volt Mouse",  rang:"#ffd54d", type:"Volt",  power:50, swabhaav:"chalak" },
  { naam:"Shadow Cat",  rang:"#8b7cff", type:"Dark",  power:65, swabhaav:"gussa" }
];
const BOT_NAAM = ["Milo_Leaf","PikoChan","Rocky99","SanaStar","ArjunPro","MeeraPlay"];
const BADA_ROOP = {
  "Lumi Sprout":"Lumi Tree", "Ember Pup":"Ember Wolf",
  "Aqua Fin":"Aqua Dragon", "Rocky Cub":"Rocky Giant",
  "Volt Mouse":"Volt Tiger", "Shadow Cat":"Shadow Panther"
};

function naamPlate(text, rang = "#ffffff"){
  const c = document.createElement("canvas");
  c.width = 320; c.height = 72;
  const x = c.getContext("2d");
  x.font = "bold 32px Arial";
  x.textAlign = "center";
  x.fillStyle = "rgba(7,8,24,.72)";
  x.beginPath();
  x.roundRect(20, 10, 280, 50, 24);
  x.fill();
  x.strokeStyle = "rgba(139,124,255,.9)";
  x.lineWidth = 3;
  x.stroke();
  x.fillStyle = rang;
  x.fillText(text.slice(0, 18), 160, 46);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(c), transparent: true }));
  sprite.scale.set(2.5, .56, 1);
  return sprite;
}

function pedBanao(x, z){
  const ped = new THREE.Group();
  const tana = new THREE.Mesh(
    new THREE.CylinderGeometry(.18, .28, 1.5, 10),
    new THREE.MeshStandardMaterial({ color:0x7a4a21 }));
  tana.position.y = .75;
  ped.add(tana);
  [[0,2.1,0,1.05],[-.55,1.7,.15,.72],[.55,1.75,-.1,.78]].forEach(([a,b,c,r]) => {
    const patte = new THREE.Mesh(
      new THREE.SphereGeometry(r, 20, 20),
      new THREE.MeshStandardMaterial({ color:0x2e8b47, roughness:.85 }));
    patte.position.set(a, b, c);
    ped.add(patte);
  });
  ped.position.set(x, 0, z);
  ped.scale.setScalar(.85 + Math.random() * .9);
  scene.add(ped);
}

function gharBanao(x, z, rang){
  const ghar = new THREE.Group();
  const deewar = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.7, 4),
    new THREE.MeshStandardMaterial({ color:0xfff2d9 }));
  deewar.position.y = 1.35;
  ghar.add(deewar);
  const chhat = new THREE.Mesh(
    new THREE.ConeGeometry(3.5, 1.9, 4),
    new THREE.MeshStandardMaterial({ color:rang }));
  chhat.position.y = 3.65;
  chhat.rotation.y = Math.PI / 4;
  ghar.add(chhat);
  const darwaza = new THREE.Mesh(
    new THREE.BoxGeometry(.95, 1.7, .12),
    new THREE.MeshStandardMaterial({ color:0x7a4a21 }));
  darwaza.position.set(0, .85, 2.04);
  ghar.add(darwaza);
  [-1.15, 1.15].forEach(a => {
    const khidki = new THREE.Mesh(
      new THREE.BoxGeometry(.75, .75, .1),
      new THREE.MeshBasicMaterial({ color:0x9fdcff }));
    khidki.position.set(a, 1.65, 2.04);
    ghar.add(khidki);
  });
  ghar.position.set(x, 0, z);
  scene.add(ghar);
}

function duniyaBanao(){
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);
  scene.fog = new THREE.Fog(0x87ceeb, 28, 78);
  camera = new THREE.PerspectiveCamera(55, 1.4, .1, 220);

  scene.add(new THREE.AmbientLight(0xffffff, 1.25));
  const suraj = new THREE.DirectionalLight(0xffffff, 2.4);
  suraj.position.set(14, 22, 9);
  scene.add(suraj);

  const zameen = new THREE.Mesh(
    new THREE.PlaneGeometry(94, 94),
    new THREE.MeshStandardMaterial({ color:0x58b368 }));
  zameen.name = "zameen";
  zameen.rotation.x = -Math.PI / 2;
  scene.add(zameen);

  [0, Math.PI / 2].forEach(ghumav => {
    const raasta = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 94),
      new THREE.MeshStandardMaterial({ color:0xd9b380 }));
    raasta.rotation.x = -Math.PI / 2;
    raasta.rotation.z = ghumav;
    raasta.position.y = .025;
    scene.add(raasta);
  });

  const jheel = new THREE.Mesh(
    new THREE.CircleGeometry(7.5, 40),
    new THREE.MeshStandardMaterial({
      color:0x3fa7ff, roughness:.18, metalness:.08 }));
  jheel.rotation.x = -Math.PI / 2;
  jheel.position.set(17, .04, -15);
  scene.add(jheel);

  for(let i = 0; i < 78; i++){
    const x = (Math.random() - .5) * 86;
    const z = (Math.random() - .5) * 86;
    if(Math.abs(x) < 4.5 || Math.abs(z) < 4.5) continue;
    pedBanao(x, z);
  }

  gharBanao(-13, -11, 0xc94f4f);
  gharBanao(13, 11, 0x6d5cff);
  gharBanao(-15, 15, 0x159947);
  gharBanao(16, -4, 0xd96c00);

  player = pandaBanao(
    localStorage.getItem("charColor") || "#ffffff", .62);
  const plate = naamPlate(
    "@" + (window.myProfile?.username || "Tu"), "#ffd54d");
  plate.position.y = 2.75;
  player.add(plate);
  player.position.set(0, 0, 7);
  scene.add(player);

  const botRang = ["#ff9ecb","#4dc3ff","#ffd54d","#7ee787","#ff8c42","#b7adff"];
  bots = BOT_NAAM.map((naam, i) => {
    const bot = pandaBanao(botRang[i], .58);
    bot.position.set((Math.random() - .5) * 32, 0, (Math.random() - .5) * 32);
    const p = naamPlate(naam);
    p.position.y = 2.75;
    bot.add(p);
    scene.add(bot);
    return { mesh:bot, naam, disha:Math.random() * Math.PI * 2, rukna:0 };
  });

  creatures = JAANWAR.map(j => {
    const mesh = pandaBanao(j.rang, .5);
    mesh.position.set((Math.random() - .5) * 38, 0, (Math.random() - .5) * 38);
    const p = naamPlate(j.naam, "#b6ffb6");
    p.position.y = 2.75;
    mesh.add(p);
    scene.add(mesh);
    return { ...j, mesh, jaan:100,
      level:3 + Math.floor(Math.random() * 20),
      disha:Math.random() * Math.PI * 2, yaad:0, haal:"ghumna" };
  });

  meraCreature =
    JSON.parse(localStorage.getItem("meraJaanwar") || "null") ||
    { ...JAANWAR[0], asliNaam:JAANWAR[0].naam, jaan:100, level:10 };

  khazanaBanao(false);
}

function chatBubble(naam, text){
  const box = document.getElementById("gameChat");
  if(!box) return;
  const div = document.createElement("div");
  const b = document.createElement("b");
  b.style.color = "#8b7cff";
  b.innerText = "@" + naam + " ";
  div.appendChild(b);
  div.appendChild(document.createTextNode(text));
  box.appendChild(div);
  while(box.children.length > 4) box.firstChild.remove();
}

function brainChalao(c, dt){
  const doori = c.mesh.position.distanceTo(player.position);
  const faisla = { ghumna:20, bhagna:0, paas:0, ladna:0 };

  if(c.swabhaav === "darpok" && doori < 7) faisla.bhagna = 90;
  if(c.swabhaav === "gussa" && doori < 8) faisla.ladna = 82;
  if(c.swabhaav === "dost" && doori < 8) faisla.paas = 72;
  if(c.swabhaav === "chalak" && doori < 6) faisla.bhagna = 48;
  if(c.yaad < -2) faisla.bhagna += 55;
  if(c.yaad > 2) faisla.paas += 55;
  if(c.jaan < 30) faisla.bhagna += 65;

  c.haal = Object.keys(faisla)
    .reduce((a, b) => faisla[a] > faisla[b] ? a : b);

  const taraf = Math.atan2(
    player.position.x - c.mesh.position.x,
    player.position.z - c.mesh.position.z);

  let speed = 1.25;
  if(c.haal === "bhagna"){ c.disha = taraf + Math.PI; speed = 4.3; }
  if(c.haal === "paas"){ c.disha = taraf; speed = doori > 2.2 ? 2.5 : 0; }
  if(c.haal === "ladna"){
    c.disha = taraf;
    speed = doori > 1.8 ? 3.5 : 0;
    if(doori <= 2 && !fightMe && !boss) fightShuru(c);
  }
  if(c.haal === "ghumna" && Math.random() < .012)
    c.disha = Math.random() * Math.PI * 2;

  c.mesh.position.x += Math.sin(c.disha) * speed * dt;
  c.mesh.position.z += Math.cos(c.disha) * speed * dt;
  c.mesh.position.x = Math.max(-43, Math.min(43, c.mesh.position.x));
  c.mesh.position.z = Math.max(-43, Math.min(43, c.mesh.position.z));
  c.mesh.rotation.y = c.disha;
  c.mesh.position.y = Math.abs(Math.sin(clock.elapsedTime * 6)) * .1;
}

function botChalao(b, dt){
  b.rukna -= dt;
  if(b.rukna <= 0){
    b.disha = Math.random() * Math.PI * 2;
    b.rukna = 2 + Math.random() * 4;
    if(Math.random() < .22){
      chatBubble(b.naam, [
        "nice fight", "koi Cozy Loft aaya", "mera jaanwar level up",
        "fight karega", "ye jagah tagdi hai", "khazana mila kisi ko"
      ][Math.floor(Math.random() * 6)]);
    }
  }
  b.mesh.position.x += Math.sin(b.disha) * 1.9 * dt;
  b.mesh.position.z += Math.cos(b.disha) * 1.9 * dt;
  b.mesh.position.x = Math.max(-41, Math.min(41, b.mesh.position.x));
  b.mesh.position.z = Math.max(-41, Math.min(41, b.mesh.position.z));
  b.mesh.rotation.y = b.disha;
  b.mesh.position.y = Math.abs(Math.sin(clock.elapsedTime * 7)) * .09;
}

function jaanPatti(jaan){
  return `<div style="height:11px;background:#101024;border-radius:8px;margin:7px 0">
    <div style="height:11px;border-radius:8px;
      background:linear-gradient(90deg,#35d07f,#b6e388);
      width:${Math.max(0, Math.min(100, jaan))}%"></div>
  </div>`;
}

function fightShuru(c){
  fightMe = c;
  document.getElementById("fightBox").style.display = "block";
  fightDikhao(c.naam + " ladne aaya. Level " + c.level);
}

function fightDikhao(text){
  const box = document.getElementById("fightBox");
  if(!box || !fightMe) return;
  box.innerHTML = `
    <b>${meraCreature.naam}</b> Jaan ${Math.max(0, Math.round(meraCreature.jaan))}
    ${jaanPatti(meraCreature.jaan)}
    <b>${fightMe.naam}</b> Jaan ${Math.max(0, Math.round(fightMe.jaan))}
    ${jaanPatti(fightMe.jaan)}
    <p>${text}</p>
    <button class="bigBtn" onclick="vaarKaro('halka')">Halka Vaar</button>
    <button class="bigBtn" onclick="vaarKaro('tagda')">Tagda Vaar</button>
    <button class="bigBtn ghost" onclick="pakdo()">Pakdo</button>
    <button class="bigBtn ghost" onclick="khanaDo()">Khana Do</button>
    <button class="bigBtn danger" onclick="fightBand()">Bhaag Jao</button>`;
}

window.vaarKaro = type => {
  if(!fightMe) return;
  const taakat = (type === "tagda"
    ? 18 + Math.random() * 22
    : 8 + Math.random() * 12) + (meraCreature.power || 30) / 12;
  fightMe.jaan -= taakat;
  fightMe.yaad = (fightMe.yaad || 0) - 1;
  if(fightMe.online) window.socket?.emit("fightVaar", taakat);

  if(fightMe.jaan <= 0){
    fightDikhao("Jeet gaya bhai. " + fightMe.naam + " haar gaya");
    window.updateMyProfile?.({
      wins:(window.myProfile?.wins || 0) + 1,
      gems:(window.myProfile?.gems || 100) + 20
    });
    window.levelBadhao?.();
    jaanwarBadaKaro();
    setTimeout(fightBand, 1800);
    return;
  }

  if(fightMe.online){
    fightDikhao("Tune " + Math.round(taakat) +
      " maara. Dushman ke vaar ka ruk...");
    return;
  }

  const uska = fightMe.jaan < 35
    ? 14 + Math.random() * 18
    : 6 + Math.random() * 12;
  meraCreature.jaan -= uska;

  if(meraCreature.jaan <= 0){
    meraCreature.jaan = 100;
    fightDikhao("Tera jaanwar thak gaya, ilaaj ho gaya");
    setTimeout(fightBand, 1800);
    return;
  }
  fightDikhao("Tune " + Math.round(taakat) +
    " maara, usne " + Math.round(uska) + " maara");
};

window.pakdo = () => {
  if(!fightMe || fightMe.online)
    return alert("Online wale ka jaanwar nahi pakad sakte bhai");
  const chance = fightMe.jaan < 35 ? .78 : .3;
  if(Math.random() < chance){
    const naam = prompt("Pakad liya. Iska naam kya rakhega?",
      fightMe.naam) || fightMe.naam;
    meraCreature = { ...fightMe, naam,
      asliNaam:fightMe.naam, jaan:100, mesh:undefined };
    localStorage.setItem("meraJaanwar", JSON.stringify(meraCreature));
    fightDikhao("Ab " + naam + " tera hai");
    if(fightMe.mesh?.parent) scene.remove(fightMe.mesh);
    creatures = creatures.filter(c => c !== fightMe);
    setTimeout(fightBand, 1800);
  }else{
    fightDikhao("Nikal gaya. Pehle jaan kam kar, phir pakad");
  }
};

window.khanaDo = () => {
  if(!fightMe) return;
  fightMe.yaad = (fightMe.yaad || 0) + 3;
  fightMe.jaan = Math.min(100, fightMe.jaan + 20);
  fightDikhao("Khana kha ke khush ho gaya, ab dost banega");
  setTimeout(fightBand, 1500);
};

window.fightBand = () => {
  if(fightMe?.online) window.socket?.emit("fightChodo");
  fightMe = null;
  const box = document.getElementById("fightBox");
  if(box) box.style.display = "none";
};

window.paasWala = () => {
  let sabse = null, doori = 999;
  creatures.forEach(c => {
    const d = c.mesh.position.distanceTo(player.position);
    if(d < doori){ doori = d; sabse = c; }
  });
  if(sabse && doori < 10) fightShuru(sabse);
  else alert("Paas me koi jaanwar nahi bhai, thoda chal ke ja");
};

window.botFight = () => {
  window.chatJudJao?.();
  chatBubble("System", "Asli khiladi dhundh raha hu, 8 second");
  let mila = false;
  window.socket?.emit("fightDhundo", {
    naam:meraCreature.naam, level:meraCreature.level,
    power:meraCreature.power, type:meraCreature.type
  });
  window.socket?.once("fightMila", ({ naam, jaanwar }) => {
    mila = true;
    fightMe = { ...jaanwar, jaan:100, yaad:0, online:true };
    document.getElementById("fightBox").style.display = "block";
    fightDikhao("Asli khiladi mila. @" + naam + " ka " + jaanwar.naam);
  });
  setTimeout(() => {
    if(mila || !document.getElementById("fightBox")) return;
    window.socket?.emit("fightChodo");
    const bot = bots[Math.floor(Math.random() * bots.length)];
    fightMe = { ...JAANWAR[Math.floor(Math.random() * JAANWAR.length)],
      jaan:100, level:meraCreature.level, yaad:0 };
    document.getElementById("fightBox").style.display = "block";
    fightDikhao("Koi online nahi, @" + bot.naam + " bot aaya");
  }, 8000);
};

window.socket?.on("dushmanVaar", vaar => {
  meraCreature.jaan -= vaar;
  if(meraCreature.jaan <= 0){
    meraCreature.jaan = 100;
    if(fightMe) fightDikhao("Tu haar gaya bhai, ilaaj ho gaya");
    setTimeout(fightBand, 1800);
  }else if(fightMe){
    fightDikhao("Dushman ne " + Math.round(vaar) + " maara");
  }
});
window.socket?.on("dushmanBhaga", () => {
  alert("Dushman bhaag gaya, tu jeet gaya");
  fightBand();
});

window.khazanaBanao = (bolo = true) => {
  if(!scene) return;
  khazane.forEach(k => scene.remove(k.mesh));
  khazane = [];
  for(let i = 0; i < 5; i++){
    const g = new THREE.Group();
    const dabba = new THREE.Mesh(
      new THREE.BoxGeometry(1, .65, .72),
      new THREE.MeshStandardMaterial({ color:0x7a4a21 }));
    dabba.position.y = .34;
    g.add(dabba);
    const dhakkan = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, .3, .78),
      new THREE.MeshStandardMaterial({ color:0x9a6228 }));
    dhakkan.position.y = .8;
    dhakkan.name = "dhakkan";
    g.add(dhakkan);
    const taala = new THREE.Mesh(
      new THREE.BoxGeometry(.22, .3, .12),
      new THREE.MeshStandardMaterial({
        color:0xffd54d, metalness:.75, roughness:.28 }));
    taala.position.set(0, .62, .42);
    g.add(taala);
    const chamak = new THREE.PointLight(0xffd54d, 7, 7);
    chamak.position.y = 1.25;
    g.add(chamak);
    g.position.set((Math.random() - .5) * 72, 0, (Math.random() - .5) * 72);
    scene.add(g);
    khazane.push({ mesh:g, khula:false,
      gems:20 + Math.floor(Math.random() * 80) });
  }
  if(bolo) chatBubble("System", "5 khazane chhupe hai, dhundh ke kholo");
};

function khazanaCheck(){
  khazane.forEach(k => {
    if(k.khula) return;
    k.mesh.rotation.y += .012;
    k.mesh.position.y = Math.sin(clock.elapsedTime * 3) * .06;
    if(k.mesh.position.distanceTo(player.position) < 1.9){
      k.khula = true;
      const dhakkan = k.mesh.getObjectByName("dhakkan");
      dhakkan.rotation.x = -1.9;
      dhakkan.position.z = -.36;
      window.updateMyProfile?.({
        gems:(window.myProfile?.gems ?? 100) + k.gems });
      chatBubble("System", "Khazana mila, " + k.gems + " gems");
      alert("Khazana khul gaya bhai. " + k.gems + " gems mile");
      setTimeout(() => scene.remove(k.mesh), 4000);
    }
  });
}

window.bossFight = () => {
  window.chatJudJao?.();
  const dost = prompt(
    "Kis dost ko bulau? Uska username likho\nOnline: " +
    (window.onlineUsers || []).map(u => u.username).join(", "));
  if(!dost) return;
  window.socket?.emit("bossBulao", { dost:dost.trim() });
  chatBubble("System", "@" + dost + " ko bulaya, jawab ka ruk");
};

window.socket?.on("bossBulawa", ({ naam }) => {
  if(confirm("@" + naam + " boss fight me bula raha hai. Saath ladega?")){
    openGame();
    setTimeout(() => window.socket?.emit("bossHaan"), 800);
  }
});
window.socket?.on("bossShuru", b => {
  boss = { ...b };
  document.getElementById("fightBox").style.display = "block";
  bossDikhao("Mega Dragon aa gaya. Dono milke maaro");
});

function bossDikhao(text){
  const box = document.getElementById("fightBox");
  if(!box || !boss) return;
  box.innerHTML = `
    <b>${meraCreature.naam}</b> Jaan ${Math.max(0, Math.round(meraCreature.jaan))}
    ${jaanPatti(meraCreature.jaan)}
    <b>${boss.naam}</b> Jaan ${Math.max(0, Math.round(boss.jaan))}
    <div style="height:13px;background:#101024;border-radius:8px;margin:7px 0">
      <div style="height:13px;border-radius:8px;background:#ff5c5c;
        width:${Math.max(0, boss.jaan / 4)}%"></div>
    </div>
    <p>${text}</p>
    <button class="bigBtn" onclick="bossMaaro('halka')">Halka Vaar</button>
    <button class="bigBtn" onclick="bossMaaro('tagda')">Tagda Vaar</button>
    <button class="bigBtn danger" onclick="bossBand()">Bhaag Jao</button>`;
}

window.bossMaaro = type => {
  if(!boss) return;
  const vaar = type === "tagda"
    ? 26 + Math.random() * 30
    : 12 + Math.random() * 16;
  boss.jaan -= vaar;
  window.socket?.emit("bossVaar", vaar);
  if(boss.jaan <= 0) return bossJeet();

  const uska = 8 + Math.random() * 20;
  meraCreature.jaan -= uska;
  if(meraCreature.jaan <= 0){
    meraCreature.jaan = 100;
    bossDikhao("Tu thak gaya, ilaaj ho gaya, phir maar");
    return;
  }
  bossDikhao("Tune " + Math.round(vaar) +
    " maara, dragon ne " + Math.round(uska) + " maara");
};

window.socket?.on("saathiVaar", ({ naam, vaar }) => {
  if(!boss) return;
  boss.jaan -= vaar;
  if(boss.jaan <= 0) return bossJeet();
  bossDikhao("@" + naam + " ne " + Math.round(vaar) + " maara");
});

function bossJeet(){
  bossDikhao("Dragon mar gaya. Dono jeet gaye");
  window.socket?.emit("bossMara");
  window.updateMyProfile?.({
    gems:(window.myProfile?.gems ?? 100) + 150,
    wins:(window.myProfile?.wins ?? 0) + 1
  });
  window.levelBadhao?.();
  jaanwarBadaKaro();
  setTimeout(bossBand, 2500);
}
window.socket?.on("bossJeet", () => {
  if(boss) bossDikhao("Dragon mar gaya. Dono jeet gaye");
  setTimeout(bossBand, 2500);
});
window.bossBand = () => {
  boss = null;
  const box = document.getElementById("fightBox");
  if(box) box.style.display = "none";
};

window.mausamBadlo = kaisa => {
  if(!scene) return;
  const rang = {
    din:0x87ceeb, shaam:0xff9a5c, raat:0x0d1430, baarish:0x5a6b7d
  }[kaisa];
  scene.background = new THREE.Color(rang);
  scene.fog.color.set(rang);

  if(kaisa === "raat") taareBanao();
  if(kaisa === "baarish") baarishShuru();
  else if(baarish){ scene.remove(baarish); baarish = null; }

  scene.traverse(o => {
    if(o.isAmbientLight) o.intensity = kaisa === "raat" ? .45 : 1.25;
    if(o.isDirectionalLight) o.intensity = kaisa === "raat" ? .5 : 2.4;
  });
};

function taareBanao(){
  if(scene.getObjectByName("taare")) return;
  const g = new THREE.Group();
  g.name = "taare";
  for(let i = 0; i < 260; i++){
    const t = new THREE.Mesh(
      new THREE.SphereGeometry(.09, 6, 6),
      new THREE.MeshBasicMaterial({ color:0xffffff }));
    t.position.set((Math.random() - .5) * 115,
      19 + Math.random() * 24, (Math.random() - .5) * 115);
    g.add(t);
  }
  const chaand = new THREE.Mesh(
    new THREE.SphereGeometry(2.5, 26, 26),
    new THREE.MeshBasicMaterial({ color:0xfff6d8 }));
  chaand.position.set(25, 27, -35);
  g.add(chaand);
  scene.add(g);
}

function baarishShuru(){
  if(baarish) return;
  baarish = new THREE.Group();
  const boond = new THREE.MeshBasicMaterial({
    color:0xaad4ff, transparent:true, opacity:.72 });
  for(let i = 0; i < 520; i++){
    const b = new THREE.Mesh(
      new THREE.CylinderGeometry(.013, .013, .52, 4), boond);
    b.position.set((Math.random() - .5) * 60,
      Math.random() * 23, (Math.random() - .5) * 60);
    baarish.add(b);
  }
  scene.add(baarish);
}

window.asliMausam = () => {
  const ghanta = new Date().getHours();
  if(ghanta >= 6 && ghanta < 17) mausamBadlo("din");
  else if(ghanta < 19) mausamBadlo("shaam");
  else mausamBadlo("raat");
};

window.jagahBadlo = kahan => {
  if(!scene) return;
  jagah = kahan;
  const zameenRang = { gaon:0x58b368, barf:0xeaf6ff, registan:0xedc98a };
  const aasmaan = { gaon:0x87ceeb, barf:0xcfe8ff, registan:0xffd9a0 };

  scene.getObjectByName("zameen")?.material.color.set(zameenRang[kahan]);
  scene.background = new THREE.Color(aasmaan[kahan]);
  scene.fog.color.set(aasmaan[kahan]);

  ["barfCheez", "registCheez"].forEach(naam => {
    const purana = scene.getObjectByName(naam);
    if(purana) scene.remove(purana);
  });

  if(kahan === "barf") barfBanao();
  if(kahan === "registan") registanBanao();

  player.position.set(0, 0, 7);
  creatures.forEach(c => c.mesh.position.set(
    (Math.random() - .5) * 36, 0, (Math.random() - .5) * 36));
  khazanaBanao(false);
  chatBubble("System",
    kahan === "barf" ? "Barf wale pahad par aa gaya" :
    kahan === "registan" ? "Registan me aa gaya, garmi hai" :
    "Wapas gaon aa gaya");
};

function barfBanao(){
  const g = new THREE.Group();
  g.name = "barfCheez";
  [[-23,-23,11],[25,-19,9],[-27,15,8],[27,21,12]].forEach(([x,z,h]) => {
    const pahad = new THREE.Mesh(
      new THREE.ConeGeometry(h * .75, h, 7),
      new THREE.MeshStandardMaterial({ color:0xdcecf7, roughness:.9 }));
    pahad.position.set(x, h / 2, z);
    g.add(pahad);
    const topi = new THREE.Mesh(
      new THREE.ConeGeometry(h * .3, h * .38, 7),
      new THREE.MeshStandardMaterial({ color:0xffffff }));
    topi.position.set(x, h * .82, z);
    g.add(topi);
  });
  const aadmi = pandaBanao("#ffffff", .72);
  aadmi.position.set(5, 0, -6);
  g.add(aadmi);
  scene.add(g);

  if(!barf){
    barf = new THREE.Group();
    const safed = new THREE.MeshBasicMaterial({ color:0xffffff });
    for(let i = 0; i < 420; i++){
      const f = new THREE.Mesh(new THREE.SphereGeometry(.06, 6, 6), safed);
      f.position.set((Math.random() - .5) * 56,
        Math.random() * 21, (Math.random() - .5) * 56);
      barf.add(f);
    }
    scene.add(barf);
  }
}

function registanBanao(){
  const g = new THREE.Group();
  g.name = "registCheez";
  for(let i = 0; i < 15; i++){
    const teela = new THREE.Mesh(
      new THREE.SphereGeometry(3 + Math.random() * 4, 18, 12),
      new THREE.MeshStandardMaterial({ color:0xe0b878 }));
    teela.scale.y = .28;
    teela.position.set((Math.random() - .5) * 72,
      -.42, (Math.random() - .5) * 72);
    g.add(teela);
  }
  [[-21,-21],[23,-15]].forEach(([x,z]) => {
    const p = new THREE.Mesh(
      new THREE.ConeGeometry(7, 7, 4),
      new THREE.MeshStandardMaterial({ color:0xd9b380 }));
    p.rotation.y = Math.PI / 4;
    p.position.set(x, 3.5, z);
    g.add(p);
  });
  for(let i = 0; i < 22; i++){
    const c = new THREE.Group();
    const hara = new THREE.MeshStandardMaterial({ color:0x2e8b47 });
    const tana = new THREE.Mesh(
      new THREE.CylinderGeometry(.24, .29, 1.9, 10), hara);
    tana.position.y = .95;
    c.add(tana);
    [-1, 1].forEach(s => {
      const baah = new THREE.Mesh(
        new THREE.CylinderGeometry(.15, .15, .82, 8), hara);
      baah.position.set(.43 * s, 1.25, 0);
      baah.rotation.z = .5 * s;
      c.add(baah);
    });
    c.position.set((Math.random() - .5) * 68, 0, (Math.random() - .5) * 68);
    g.add(c);
  }
  scene.add(g);
}

window.jaanwarBadaKaro = () => {
  if(!meraCreature) return;
  meraCreature.level = (meraCreature.level || 10) + 1;
  meraCreature.power = (meraCreature.power || 30) + 4;
  if(meraCreature.level === 15 && BADA_ROOP[meraCreature.asliNaam]){
    const purana = meraCreature.naam;
    meraCreature.asliNaam = BADA_ROOP[meraCreature.asliNaam];
    meraCreature.power += 40;
    setTimeout(() => alert(
      purana + " bada ho gaya. Ab ye hai " +
      meraCreature.asliNaam + ". Taakat bahut badh gayi"), 650);
  }
  localStorage.setItem("meraJaanwar", JSON.stringify(meraCreature));
};

window.meraJaanwarDikhao = () => {
  const j = meraCreature ||
    JSON.parse(localStorage.getItem("meraJaanwar") || "null") ||
    { naam:"Lumi Sprout", asliNaam:"Lumi Sprout", type:"Leaf",
      level:10, power:30, jaan:100 };
  kholoPanel("My Creature", `
    <div id="creatureBox" style="height:230px;border-radius:24px;
      background:radial-gradient(circle at 50% 20%,#2a2a66,#0d0d1d)"></div>
    <h2 style="text-align:center">${j.naam}</h2>
    <p style="text-align:center;color:#9a9ac2">
      ${j.asliNaam || j.naam} | ${j.type} type</p>
    <div class="stats">
      <div><b>${j.level}</b><span>Level</span></div>
      <div><b>${j.power}</b><span>Taakat</span></div>
      <div><b>${Math.round(j.jaan)}</b><span>Jaan</span></div>
    </div>
    <p style="color:#9a9ac2;font-size:13px">
      Level 15 par ye bada roop lega. Har jeet par 1 level badhta hai.
    </p>
    <button class="bigBtn ghost" onclick="jaanwarNaamBadlo()">Naam Badlo</button>
    <button class="bigBtn" onclick="openGame()">Game Me Jao</button>`);

  setTimeout(() => {
    const box = document.getElementById("creatureBox");
    if(!box) return;
    const s = new THREE.Scene();
    const c = new THREE.PerspectiveCamera(42, box.clientWidth / 230, .1, 50);
    c.position.set(0, .5, 6.2);
    const r = new THREE.WebGLRenderer({ antialias:true, alpha:true });
    r.setSize(box.clientWidth, 230);
    box.appendChild(r.domElement);
    s.add(new THREE.AmbientLight(0xffffff, 1.6));
    const roshni = new THREE.DirectionalLight(0x8b7cff, 2.3);
    roshni.position.set(3, 5, 4);
    s.add(roshni);
    const jaanwar = pandaBanao(j.rang || "#7ee787", .9);
    s.add(jaanwar);
    const ghadi = new THREE.Clock();
    (function ghumao(){
      if(!document.getElementById("creatureBox")) return;
      requestAnimationFrame(ghumao);
      const t = ghadi.getElapsedTime();
      jaanwar.position.y = Math.sin(t * 2.2) * .09;
      jaanwar.rotation.y = Math.sin(t * .85) * .4;
      r.render(s, c);
    })();
  }, 70);
};

window.jaanwarNaamBadlo = () => {
  const j = meraCreature ||
    JSON.parse(localStorage.getItem("meraJaanwar") || "null");
  if(!j) return;
  const naam = prompt("Naya naam kya rakhega?", j.naam);
  if(!naam) return;
  j.naam = naam;
  meraCreature = j;
  localStorage.setItem("meraJaanwar", JSON.stringify(j));
  meraJaanwarDikhao();
};

window.openGame = () => {
  if(window.myProfile?.banned) return alert("Bhai tu ban hai");
  kholoPanel("Game 3D World", `
    <div id="gameBox" style="height:390px;border-radius:24px;
      overflow:hidden;background:#87ceeb"></div>
    <div id="gameChat" style="font-size:13px;background:#0d0d1d;
      border-radius:16px;padding:9px;margin:9px 0;min-height:46px"></div>
    <div id="fightBox" style="display:none;background:#14142a;
      border:1px solid #3a3a70;border-radius:20px;padding:15px"></div>

    <div style="display:flex;gap:7px;margin:9px 0">
      <button class="bigBtn ghost" onclick="mausamBadlo('din')">Din</button>
      <button class="bigBtn ghost" onclick="mausamBadlo('shaam')">Shaam</button>
      <button class="bigBtn ghost" onclick="mausamBadlo('raat')">Raat</button>
      <button class="bigBtn ghost" onclick="mausamBadlo('baarish')">Baarish</button>
    </div>
    <div style="display:flex;gap:7px;margin:9px 0">
      <button class="bigBtn ghost" onclick="jagahBadlo('gaon')">Gaon</button>
      <button class="bigBtn ghost" onclick="jagahBadlo('barf')">Barf Pahad</button>
      <button class="bigBtn ghost" onclick="jagahBadlo('registan')">Registan</button>
    </div>

    <div style="display:flex;gap:10px;align-items:center">
      <div id="joystick" style="width:112px;height:112px;border-radius:50%;
        background:#17172b;border:1px solid #33335c;position:relative;flex:none;
        touch-action:none">
        <div id="stick" style="width:47px;height:47px;border-radius:50%;
          background:linear-gradient(135deg,#6d5cff,#00c2ff);
          position:absolute;left:32px;top:32px;
          box-shadow:0 8px 22px rgba(109,92,255,.55)"></div>
      </div>
      <div style="flex:1">
        <button class="bigBtn" onclick="paasWala()">Paas Wale Se Fight</button>
        <button class="bigBtn ghost" onclick="botFight()">Online Fight</button>
      </div>
    </div>
    <button class="bigBtn ghost" onclick="bossFight()">Boss Fight, Dost Ke Saath</button>
    <button class="bigBtn ghost" onclick="khazanaBanao()">Naye Khazane Chhupao</button>
    <p style="font-size:12px;color:#9a9ac2">
      PC par WASD ya teer wale button. Jaanwar ke paas ja,
      wo khud sochega bhagna hai ya ladna.
    </p>`);
  window.playAppMusic?.("game");
  setTimeout(gameShuru, 70);
};

function gameShuru(){
  const box = document.getElementById("gameBox");
  if(!box) return;
  duniyaBanao();
  renderer = new THREE.WebGLRenderer({ antialias:true });
  renderer.setSize(box.clientWidth, 390);
  renderer.domElement.style.pointerEvents = "auto";
  camera.aspect = box.clientWidth / 390;
  camera.updateProjectionMatrix();
  box.appendChild(renderer.domElement);
  setTimeout(() => window.asliMausam?.(), 220);

  const joyBox = document.getElementById("joystick");
  const stick = document.getElementById("stick");
  let dabaa = false;

  function joyMove(e){
    const r = joyBox.getBoundingClientRect();
    let x = e.clientX - r.left - 56;
    let y = e.clientY - r.top - 56;
    const l = Math.hypot(x, y) || 1;
    if(l > 36){ x = x / l * 36; y = y / l * 36; }
    stick.style.left = (32 + x) + "px";
    stick.style.top = (32 + y) + "px";
    joy = { x:x / 36, y:y / 36 };
  }
  joyBox.onpointerdown = e => { dabaa = true; joyMove(e); };
  joyBox.onpointermove = e => { if(dabaa) joyMove(e); };
  window.onpointerup = () => {
    dabaa = false;
    joy = { x:0, y:0 };
    if(stick){ stick.style.left = "32px"; stick.style.top = "32px"; }
  };

  window.onkeydown = e => keys[e.key.toLowerCase()] = true;
  window.onkeyup = e => keys[e.key.toLowerCase()] = false;

  gameChalu = true;
  clock.start();

  (function chalao(){
    if(!gameChalu || !document.getElementById("gameBox")) return;
    requestAnimationFrame(chalao);
    const dt = Math.min(clock.getDelta(), .05);

    let x = joy.x, z = joy.y;
    if(keys["a"] || keys["arrowleft"]) x -= 1;
    if(keys["d"] || keys["arrowright"]) x += 1;
    if(keys["w"] || keys["arrowup"]) z -= 1;
    if(keys["s"] || keys["arrowdown"]) z += 1;

    if(x || z){
      player.position.x += x * 6.2 * dt;
      player.position.z += z * 6.2 * dt;
      player.position.x = Math.max(-43, Math.min(43, player.position.x));
      player.position.z = Math.max(-43, Math.min(43, player.position.z));
      player.rotation.y = Math.atan2(x, z);
      player.position.y = Math.abs(Math.sin(clock.elapsedTime * 9)) * .11;
    }

    bots.forEach(b => botChalao(b, dt));
    if(!fightMe && !boss) creatures.forEach(c => brainChalao(c, dt));
    khazanaCheck();

    if(baarish){
      baarish.children.forEach(b => {
        b.position.y -= 23 * dt;
        if(b.position.y < 0) b.position.y = 23;
      });
      baarish.position.x = player.position.x;
      baarish.position.z = player.position.z;
    }
    if(barf){
      barf.visible = jagah === "barf";
      if(barf.visible){
        barf.children.forEach((f, i) => {
          f.position.y -= 2.3 * dt;
          f.position.x += Math.sin(clock.elapsedTime * 2 + i) * dt * .8;
          if(f.position.y < 0) f.position.y = 21;
        });
        barf.position.x = player.position.x;
        barf.position.z = player.position.z;
      }
    }

    camera.position.set(player.position.x, 9.5, player.position.z + 11.5);
    camera.lookAt(player.position.x, 1, player.position.z);
    renderer.render(scene, camera);
  })();
}

window.stopGame = () => {
  gameChalu = false;
  fightMe = null;
  boss = null;
};
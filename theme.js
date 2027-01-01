import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const WORLDS = {
  nebula:{ naam:"Dream Nebula", baat:"Purple · Stars", icon:"🌌",
    bg:"#070812", panel:"#14142a", aasmaan:0x160a38, fog:0x2a1160,
    crystal:0xa855f7, roshni:0xc4b5fd,
    button:"linear-gradient(135deg,#6d5cff,#00c2ff)", text:"#ffffff" },
  sunset:{ naam:"Sunset Valley", baat:"Warm · Calm", icon:"🌅",
    bg:"#1b0714", panel:"#331024", aasmaan:0x3b1030, fog:0x7c2d4e,
    crystal:0xff8c42, roshni:0xffd0a8,
    button:"linear-gradient(135deg,#ff5ca8,#ffb36b)", text:"#fff5fa" },
  ocean:{ naam:"Ocean Glow", baat:"Cool · Deep", icon:"🌊",
    bg:"#041423", panel:"#0d2b45", aasmaan:0x04263f, fog:0x075985,
    crystal:0x22d3ee, roshni:0xa5f3fc,
    button:"linear-gradient(135deg,#0077ff,#00e5ff)", text:"#eef9ff" },
  jungle:{ naam:"Hara Jungle", baat:"Green · Fresh", icon:"🌿",
    bg:"#06150d", panel:"#12301f", aasmaan:0x0a2e1a, fog:0x166534,
    crystal:0x4ade80, roshni:0xbbf7d0,
    button:"linear-gradient(135deg,#1faa59,#b6e388)", text:"#f2fff6" },
  sona:{ naam:"Golden Forest", baat:"Gold · Premium", icon:"👑",
    bg:"#171006", panel:"#33240d", aasmaan:0x2e1d05, fog:0x92400e,
    crystal:0xffd54d, roshni:0xfde68a,
    button:"linear-gradient(135deg,#b8860b,#ffd54d)", text:"#fff8df" },
  aag:{ naam:"Laal Aag", baat:"Red · Fiery", icon:"🔥",
    bg:"#1a0505", panel:"#361010", aasmaan:0x30060a, fog:0x991b1b,
    crystal:0xff5c5c, roshni:0xfecaca,
    button:"linear-gradient(135deg,#d90429,#ff8c42)", text:"#fff3f0" }
};
const CHAR = {
  panda:{ naam:"Panda", hindi:"पांडा", icon:"🐼", shareer:0xffffff, haath:0x1f2937, kaan:"gol" },
  fox:{ naam:"Fox", hindi:"लोमड़ी", icon:"🦊", shareer:0xf97316, haath:0x7c2d12, kaan:"nukila" },
  cat:{ naam:"Cat", hindi:"बिल्ली", icon:"🐱", shareer:0xd6d3d1, haath:0x78716c, kaan:"nukila" },
  robot:{ naam:"Robot", hindi:"रोबोट", icon:"🤖", shareer:0xc7d2fe, haath:0x4f46e5, kaan:"antenna" }
};
let st = JSON.parse(localStorage.getItem("theme3d") || "null") || {
  world:"nebula", char:"panda", motion:"naacho", size:1, speed:1,
  chamak:72, kan:85, glow:64, particles:true, mausam:"taare", auto:true
};
if(!WORLDS[st.world]) st.world = "nebula";
let scene, camera, renderer, charGroup, haathL, haathR, aankhein = [];
let taare, kanPoints, crystalList = [], islandList = [], frameId = null;
let kon = 0, ghumao = 0, dabaa = false, puranaX = 0;

const saveSt = () => localStorage.setItem("theme3d", JSON.stringify(st));

function themeLagao(id){
  st.world = WORLDS[id] ? id : "nebula";
  const t = WORLDS[st.world];
  let style = document.getElementById("meraTheme");
  if(!style){
    style = document.createElement("style");
    style.id = "meraTheme";
    document.head.appendChild(style);
  }
  style.innerHTML = `
    body{background:${t.bg}!important;color:${t.text}!important}
    #panel,#drawer,.bubble,.userRow,.profileCard{
      background:${t.panel}!important;color:${t.text}!important}
    .bigBtn{background:${t.button}!important;color:#fff!important}
    .bigBtn.ghost{background:rgba(127,127,180,.14)!important}
    .bigBtn.danger{background:linear-gradient(135deg,#d90429,#ff5c5c)!important}
    .bigBtn.good{background:linear-gradient(135deg,#159947,#35d07f)!important}
    .bigBtn.gold{background:linear-gradient(135deg,#b8860b,#ffd54d)!important;color:#241a00!important}
    input,textarea,select{background:${t.panel}!important;
      color:${t.text}!important;border:1px solid #555577!important}
    .composer input,.searchBox input{
      background:transparent!important;border:0!important}`;
  saveSt();
}
function naamLagao(){
  const naam = localStorage.getItem("appNaam") || "Hamara AI";
  document.title = naam;
  const jagah = document.getElementById("appName");
  if(jagah) jagah.innerText = naam;
}
function aksharLagao(size){
  document.documentElement.style.fontSize = size + "px";
  localStorage.setItem("aksharSize", size);
}

function gola(rang, size, x, y, z, chamakdaar){
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(size, 32, 32),
    new THREE.MeshStandardMaterial({
      color:rang, roughness:.55, metalness:.08,
      emissive:chamakdaar ? rang : 0x000000,
      emissiveIntensity:chamakdaar ? .55 : 0
    }));
  m.position.set(x, y, z);
  return m;
}
function characterBanao(){
  const c = CHAR[st.char];
  const g = new THREE.Group();
  const shareer = gola(c.shareer, .72, 0, .72, 0);
  shareer.scale.y = 1.12;
  const pet = gola(0xffffff, .5, 0, .62, .38);
  pet.scale.set(.85, 1.05, .55);
  const sir = gola(c.shareer, .62, 0, 1.78, 0);
  g.add(shareer, pet, sir);
  [-1, 1].forEach(s => {
    let kaan;
    if(c.kaan === "nukila"){
      kaan = new THREE.Mesh(
        new THREE.ConeGeometry(.2, .48, 20),
        new THREE.MeshStandardMaterial({ color:c.haath, roughness:.6 }));
      kaan.position.set(.4 * s, 2.42, 0);
      kaan.rotation.z = -.22 * s;
    } else if(c.kaan === "antenna"){
      kaan = gola(0x38bdf8, .13, .3 * s, 2.55, 0, true);
    } else {
      kaan = gola(c.haath, .22, .44 * s, 2.28, 0);
    }
    g.add(kaan);
    const aankhSafed = gola(0xffffff, .15, .24 * s, 1.88, .52);
    const aankh = gola(0x111827, .085, .24 * s, 1.88, .64);
    aankhein.push(aankh);
    g.add(aankhSafed, aankh);
    const gaal = gola(0xfda4af, .11, .42 * s, 1.62, .5);
    gaal.scale.z = .4;
    g.add(gaal);
    const pair = gola(c.haath, .24, .34 * s, .12, .18);
    pair.scale.set(1, .55, 1.35);
    g.add(pair);
  });
  const naak = gola(0x111827, .09, 0, 1.68, .6);
  naak.scale.set(1.25, .75, .6);
  g.add(naak);
  const haathBanao = s => {
    const pivot = new THREE.Group();
    pivot.position.set(.66 * s, 1.12, 0);
    const haath = gola(c.haath, .2, .2 * s, -.34, 0);
    haath.scale.set(.8, 1.7, .8);
    pivot.add(haath);
    pivot.rotation.z = .35 * s;
    g.add(pivot);
    return pivot;
  };
  haathL = haathBanao(-1);
  haathR = haathBanao(1);
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(.42, .07, 14, 40),
    new THREE.MeshStandardMaterial({
      color:WORLDS[st.world].crystal, emissive:WORLDS[st.world].crystal,
      emissiveIntensity:.8, roughness:.3 }));
  collar.position.set(0, 1.28, .12);
  collar.rotation.x = 1.25;
  g.add(collar, gola(0xffd54d, .11, 0, 1.05, .62, true));
  g.scale.setScalar(st.size);
  return g;
}

function duniyaBanao(){
  const box = document.getElementById("duniya3d");
  if(!box) return;
  const w = WORLDS[st.world];
  scene = new THREE.Scene();
  scene.background = new THREE.Color(w.aasmaan);
  scene.fog = new THREE.Fog(w.fog, 9, 26);
  camera = new THREE.PerspectiveCamera(46, box.clientWidth / 360, .1, 100);
  renderer = new THREE.WebGLRenderer({ antialias:true });
  renderer.setSize(box.clientWidth, 360);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  box.innerHTML = "";
  box.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff, .75));
  const suraj = new THREE.DirectionalLight(w.roshni, 2.4);
  suraj.position.set(4, 7, 5);
  scene.add(suraj);
  const chamakLight = new THREE.PointLight(w.crystal, 28, 14);
  chamakLight.position.set(0, 3.4, 2.5);
  scene.add(chamakLight);

  const island = new THREE.Group();
  const ghaas = new THREE.Mesh(
    new THREE.CylinderGeometry(2.35, 2.05, .42, 48),
    new THREE.MeshStandardMaterial({ color:0x2f9e44, roughness:.85 }));
  const chattan = new THREE.Mesh(
    new THREE.ConeGeometry(2.02, 2.5, 9),
    new THREE.MeshStandardMaterial({ color:0x4a3b5c, roughness:1, flatShading:true }));
  chattan.position.y = -1.42;
  chattan.rotation.x = Math.PI;
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, .045, 12, 80),
    new THREE.MeshStandardMaterial({
      color:w.crystal, emissive:w.crystal, emissiveIntensity:1.6 }));
  ring.position.y = .24;
  ring.rotation.x = Math.PI / 2;
  island.add(ghaas, chattan, ring);
  island.position.y = -.55;
  scene.add(island);
  islandList = [island];

  [[-3.6, 1.3, -3.2, .8], [3.7, 1.9, -3.8, .65],
   [-2.9, -.4, -4.6, .5], [3.1, -.7, -2.6, .45]].forEach(([x, y, z, s]) => {
    const chhota = island.clone();
    chhota.position.set(x, y, z);
    chhota.scale.setScalar(s);
    scene.add(chhota);
    islandList.push(chhota);
  });

  crystalList = [];
  [[-1.75, .65, .7, .42], [1.8, .55, .45, .34], [-1.35, .42, -1, .26],
   [1.45, .4, -1.1, .24], [0, .3, -1.85, .3]].forEach(([x, y, z, s]) => {
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(s),
      new THREE.MeshStandardMaterial({
        color:w.crystal, emissive:w.crystal, emissiveIntensity:1.1,
        roughness:.15, metalness:.25, transparent:true, opacity:.92 }));
    crystal.position.set(x, y - .35, z);
    crystal.scale.y = 1.9;
    scene.add(crystal);
    crystalList.push(crystal);
  });

  [[-1.55, -1.15], [1.6, -1.3]].forEach(([x, z]) => {
    const ped = new THREE.Group();
    const tana = new THREE.Mesh(
      new THREE.CylinderGeometry(.09, .13, .8, 10),
      new THREE.MeshStandardMaterial({ color:0x6b4423, roughness:1 }));
    tana.position.y = .4;
    ped.add(tana);
    [[0, 1.15, 0, .48], [-.3, .92, .1, .34], [.3, .95, -.08, .36]]
      .forEach(([px, py, pz, s]) => ped.add(gola(0xf9a8d4, s, px, py, pz)));
    ped.position.set(x, -.32, z);
    scene.add(ped);
  });

  const chand = gola(0xf5f3ff, .72, 4.4, 4.4, -8, true);
  scene.add(chand);

  const taaraGeo = new THREE.BufferGeometry();
  const taaraPos = [];
  for(let i = 0; i < 900; i++)
    taaraPos.push((Math.random() - .5) * 34,
      Math.random() * 15 - 3, -Math.random() * 16 - 4);
  taaraGeo.setAttribute("position",
    new THREE.Float32BufferAttribute(taaraPos, 3));
  taare = new THREE.Points(taaraGeo, new THREE.PointsMaterial({
    color:0xffffff, size:.055, transparent:true, opacity:.95 }));
  scene.add(taare);

  const kanGeo = new THREE.BufferGeometry();
  const kanPos = [];
  for(let i = 0; i < 420; i++)
    kanPos.push((Math.random() - .5) * 10,
      Math.random() * 7 - 1.5, (Math.random() - .5) * 7);
  kanGeo.setAttribute("position",
    new THREE.Float32BufferAttribute(kanPos, 3));
  kanPoints = new THREE.Points(kanGeo, new THREE.PointsMaterial({
    color:st.mausam === "barish" ? 0x7dd3fc
      : st.mausam === "barf" ? 0xffffff : w.crystal,
    size:st.mausam === "taare" ? .07 : .05,
    transparent:true, opacity:.9 }));
  kanPoints.visible = st.particles;
  scene.add(kanPoints);

  aankhein = [];
  charGroup = characterBanao();
  charGroup.position.y = -.32;
  scene.add(charGroup);

  const el = renderer.domElement;
  el.style.touchAction = "none";
  el.onpointerdown = e => { dabaa = true; puranaX = e.clientX; };
  el.onpointermove = e => {
    if(!dabaa) return;
    ghumao += (e.clientX - puranaX) * .008;
    puranaX = e.clientX;
  };
  el.onpointerup = el.onpointerleave = () => dabaa = false;

  cancelAnimationFrame(frameId);
  const ghadi = new THREE.Clock();
  const chalao = () => {
    frameId = requestAnimationFrame(chalao);
    if(!document.getElementById("duniya3d")) return;
    const t = ghadi.getElapsedTime() * st.speed;
    if(st.auto && !dabaa) ghumao += .0022;
    camera.position.set(Math.sin(ghumao) * 7.4, 2.15,
      Math.cos(ghumao) * 7.4);
    camera.lookAt(0, 1.05, 0);
    islandList.forEach((x, i) => {
      x.position.y += Math.sin(t * 1.1 + i * 1.7) * .0016;
      x.rotation.y += .0007;
    });
    crystalList.forEach((x, i) => {
      x.rotation.y += .018;
      x.position.y += Math.sin(t * 2 + i) * .0018;
    });
    if(kanPoints.visible){
      kanPoints.rotation.y += .0016;
      kanPoints.position.y = st.mausam === "taare"
        ? Math.sin(t * .7) * .16
        : -((t * (st.mausam === "barish" ? 1.4 : .45)) % 2);
    }
    taare.material.opacity = .65 + Math.sin(t * 2.2) * .3;

    charGroup.position.y = -.32 + Math.abs(Math.sin(t * 2)) * .045;
    charGroup.rotation.set(0, Math.sin(t * .7) * .12, 0);
    haathL.rotation.z = -.35;
    haathR.rotation.z = .35;
    if(st.motion === "naacho"){
      charGroup.position.y = -.32 + Math.abs(Math.sin(t * 5)) * .22;
      charGroup.rotation.z = Math.sin(t * 5) * .13;
      charGroup.rotation.y = Math.sin(t * 2.5) * .45;
      haathL.rotation.z = -2.35 + Math.sin(t * 5) * .55;
      haathR.rotation.z = 2.35 - Math.sin(t * 5) * .55;
    }
    if(st.motion === "koodo"){
      charGroup.position.y = -.32 + Math.abs(Math.sin(t * 3.4)) * .72;
      charGroup.scale.y = st.size * (1 + Math.sin(t * 6.8) * .045);
      haathL.rotation.z = -2.7;
      haathR.rotation.z = 2.7;
    } else charGroup.scale.y = st.size;
    if(st.motion === "ghumo") charGroup.rotation.y = t * 2.2;
    if(st.motion === "haath"){
      haathR.rotation.z = 2.75 + Math.sin(t * 7) * .48;
      charGroup.rotation.z = Math.sin(t * 3.5) * .045;
    }
    const palak = (t % 3.4) > 3.28 ? .12 : 1;
    aankhein.forEach(a => a.scale.y = palak);
    renderer.render(scene, camera);
  };
  chalao();
}

const FOOTER = [["Duniya","🌍"],["Rang","🎨"],["Character","🐼"],
  ["Motion","🏃"],["Save","💾"],["Menu","☰"]];
window.openTheme = () => {
  kholoPanel("3D Theme Studio ✨", `
    <div style="border-radius:24px;overflow:hidden;background:#0b0b20">
      <div id="themeBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.97);padding:8px 2px">
        ${FOOTER.map(([n, i]) => `
          <button id="themefoot-${n}" onclick="themeFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;
              font-size:11px;padding:8px 0;border-radius:15px">
            <span style="font-size:20px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  themeFooter("Duniya");
};

function previewHtml(){
  return `
    <div style="position:relative;border-radius:23px;overflow:hidden;
         border:1px solid #4c3a8a">
      <div id="duniya3d" style="height:360px"></div>
      <span style="position:absolute;top:13px;left:13px;padding:8px 14px;
        border-radius:999px;background:rgba(0,0,0,.55);font-weight:bold">
        ● LIVE 3D</span>
      <span style="position:absolute;right:13px;bottom:13px;padding:8px 14px;
        border-radius:999px;background:rgba(0,0,0,.55)">
        ${CHAR[st.char].icon} ${CHAR[st.char].naam} · ${st.motion}</span>
      <span style="position:absolute;left:13px;bottom:13px;padding:8px 14px;
        border-radius:999px;background:rgba(0,0,0,.55);font-size:13px">
        👆 Ungli ghumao</span>
    </div>`;
}
function sliderHtml(naam, key, min, max, step, dikhao){
  return `
    <p style="margin:15px 0 5px">${naam}
      <b style="float:right">${dikhao}</b></p>
    <input type="range" min="${min}" max="${max}" step="${step}"
      value="${st[key]}" style="width:100%"
      oninput="themeSetting('${key}',this.value)">`;
}
window.themeSetting = (key, value) => {
  st[key] = parseFloat(value);
  saveSt();
  if(key === "size" && charGroup) charGroup.scale.setScalar(st.size);
};

window.themeFooter = n => {
  FOOTER.forEach(([x]) => {
    const b = document.getElementById("themefoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#7c3aed,#db2777)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("themeBeech");
  if(n === "Duniya") box.innerHTML = `
    ${previewHtml()}
    <div style="display:flex;justify-content:space-between;align-items:center;
         margin-top:15px">
      <b style="font-size:22px">✨ Theme Worlds</b>
      <button onclick="st.auto=!st.auto;saveSt();themeFooter('Duniya')"
        style="padding:10px 15px;border-radius:999px;border:1px solid #4c3a8a;
          background:${st.auto ? "#6d28d9" : "#17172b"};color:#fff">
        Auto Rotate ${st.auto ? "ON" : "OFF"}</button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:12px">
      ${Object.entries(WORLDS).map(([id, w]) => `
        <button onclick="themeChuno('${id}')"
          style="padding:18px 12px;border-radius:20px;color:#fff;text-align:left;
            background:linear-gradient(150deg,${w.panel},#0b0b20);
            border:${st.world === id ? "3px solid #a855f7" : "1px solid #33335c"}">
          <span style="font-size:48px">${w.icon}</span>
          <b style="display:block;font-size:18px;margin-top:9px">
            ${w.naam} ${st.world === id ? "✓" : ""}</b>
          <span style="color:#c7d2fe">${w.baat}</span>
        </button>`).join("")}
    </div>`;
  if(n === "Rang") box.innerHTML = `
    ${previewHtml()}
    <b style="display:block;font-size:22px;margin:16px 0 5px">🎨 Rang Aur Chamak</b>
    ${sliderHtml("☀️ Brightness", "chamak", 30, 120, 1, st.chamak + "%")}
    ${sliderHtml("✨ Particles", "kan", 0, 100, 1, st.kan + "%")}
    ${sliderHtml("💎 Glow", "glow", 0, 100, 1, st.glow + "%")}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:15px">
      ${[["taare","⭐ Taare"],["barish","🌧️ Barish"],["barf","❄️ Barf"]]
        .map(([id, naam]) => `
        <button onclick="st.mausam='${id}';saveSt();themeFooter('Rang')"
          style="padding:16px 4px;border-radius:17px;color:#fff;
            border:1px solid #4c3a8a;
            background:${st.mausam === id ? "#6d28d9" : "#17172b"}">
          ${naam}</button>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:15px"
      onclick="themeFooter('Duniya')">✦ Duniya Par Lagao</button>`;
  if(n === "Character") box.innerHTML = `
    ${previewHtml()}
    <div style="display:flex;justify-content:space-between;align-items:center;
         margin-top:15px">
      <div><b style="font-size:27px">${CHAR[st.char].naam} 👑</b><br>
        <span style="color:#9a9ac2">Cute · 3D · Animated</span></div>
      <span style="padding:10px 16px;border-radius:999px;background:#312e81">
        🐾 Selected ✓</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px">
      ${Object.entries(CHAR).map(([id, c]) => `
        <button onclick="charChuno('${id}')"
          style="padding:17px 4px;border-radius:19px;color:#fff;
            background:${st.char === id ? "#312e81" : "#12122a"};
            border:${st.char === id ? "3px solid #a855f7" : "1px solid #33335c"}">
          <span style="font-size:52px;display:block">${c.icon}</span>
          <b style="display:block;margin-top:8px">${c.naam}</b>
          <span style="color:#c7d2fe">${c.hindi}</span>
        </button>`).join("")}
    </div>
    ${sliderHtml("⛶ Size · आकार", "size", .7, 1.35, .01,
      Math.round(st.size * 100) + "%")}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:13px">
      <button class="bigBtn ghost" onclick="ghumao+=1.2">↻ Ghumao</button>
      <button class="bigBtn ghost" onclick="themeFooter('Motion')">✦ Animation</button>
      <button class="bigBtn ghost" onclick="themeFooter('Rang')">☀️ Glow</button>
    </div>`;
  if(n === "Motion") box.innerHTML = `
    ${previewHtml()}
    <div style="display:flex;justify-content:space-between;align-items:center;
         margin-top:15px">
      <b style="font-size:23px">🏃 Motion Chuno</b>
      <span style="color:#9a9ac2">4 Styles</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:12px">
      ${[["naacho","🐼🎵","Naacho","नाचो"],["koodo","🐼","Koodo","कूदो"],
         ["ghumo","↻","Ghumo","घूमो"],["haath","👋","Haath Hilao","हाथ हिलाओ"]]
        .map(([id, icon, naam, hindi]) => `
        <button onclick="motionChuno('${id}')"
          style="padding:19px 13px;border-radius:20px;color:#fff;text-align:left;
            background:${st.motion === id
              ? "linear-gradient(145deg,#db2777,#7c3aed)" : "#12122a"};
            border:${st.motion === id ? "3px solid #f9a8d4" : "1px solid #33335c"}">
          <span style="font-size:42px">${icon}</span>
          <b style="display:block;font-size:20px;margin-top:8px">
            ${naam} ${st.motion === id ? "✓" : ""}</b>
          <span style="color:#e0e7ff">${hindi}</span>
        </button>`).join("")}
    </div>
    ${sliderHtml("⏱️ Speed · स्पीड", "speed", .5, 2, .1, st.speed + "x")}
    <button onclick="st.particles=!st.particles;saveSt();themeFooter('Motion')"
      style="display:flex;justify-content:space-between;align-items:center;
        width:100%;padding:17px;margin-top:13px;border-radius:19px;
        background:#12122a;border:1px solid #33335c;color:#fff;font-size:18px">
      <b>✨ Particles</b>
      <span style="width:66px;height:38px;border-radius:999px;display:grid;
        place-items:center;background:${st.particles ? "#0284c7" : "#334155"}">
        ${st.particles ? "ON" : "OFF"}</span>
    </button>`;
  if(n === "Save"){
    const presets = JSON.parse(localStorage.getItem("themePresets") || "[]");
    box.innerHTML = `
      ${previewHtml()}
      <b style="display:block;font-size:22px;margin:16px 0 11px">💾 Meri Theme Save</b>
      <input id="presetNaam" placeholder="Theme ka naam, jaise Meri Duniya">
      <button class="bigBtn gold" style="margin-top:11px"
        onclick="presetSave()">💾 Save Karo</button>
      ${presets.map((p, i) => `
        <div style="display:flex;gap:12px;align-items:center;padding:15px;
             margin:11px 0;border-radius:19px;background:#12122a;
             border:1px solid #33335c">
          <span style="font-size:46px">${WORLDS[p.st.world]?.icon || "🌌"}</span>
          <div style="flex:1"><b>${p.naam}</b><br>
            <span style="color:#9a9ac2;font-size:13px">
              ${CHAR[p.st.char]?.naam} · ${p.st.motion}</span></div>
          <button class="bigBtn" style="width:auto;padding:11px 17px"
            onclick="presetLagao(${i})">Lagao</button>
          <button onclick="presetHatao(${i})"
            style="background:none;border:none;color:#fff">✕</button>
        </div>`).join("") || "<p style='color:#9a9ac2'>Abhi koi theme save nahi hai</p>"}`;
  }
  if(n === "Menu") box.innerHTML = `
    ${previewHtml()}
    <div style="padding:17px;margin-top:14px;border-radius:21px;
         background:rgba(127,127,180,.1);border:1px solid #33335c">
      <b style="font-size:20px">✎ App Ka Naam</b>
      <input id="nayaAppNaam" placeholder="App ka naam likho"
        style="margin-top:12px;font-size:19px">
      <button class="bigBtn" onclick="appNaamBadlo()">Naam Lagao</button>
    </div>
    <div style="padding:17px;margin-top:13px;border-radius:21px;
         background:rgba(127,127,180,.1);border:1px solid #33335c">
      <b style="font-size:20px">A✦ Font Size</b>
      <input type="range" min="14" max="21"
        value="${localStorage.getItem("aksharSize") || 16}"
        oninput="aksharBadlo(this.value)" style="width:100%;margin-top:14px">
    </div>
    <button class="bigBtn ghost" style="margin-top:13px"
      onclick="photoLo()">📷 Photo Lo</button>
    <button class="bigBtn danger" onclick="themeReset()">
      ↻ Pehle Wala Kar Do</button>`;
    const naamBox = document.getElementById("nayaAppNaam");
    if(naamBox) naamBox.value = localStorage.getItem("appNaam") || "Hamara AI";
  }
  duniyaBanao();
};

window.themeChuno = id => { themeLagao(id); themeFooter("Duniya"); };
window.charChuno = id => { st.char = id; saveSt(); themeFooter("Character"); };
window.motionChuno = id => { st.motion = id; saveSt(); themeFooter("Motion"); };
window.appNaamBadlo = () => {
  const naam = document.getElementById("nayaAppNaam").value.trim();
  if(!naam) return alert("Naam likh toh sahi bhai");
  localStorage.setItem("appNaam", naam.slice(0, 30));
  naamLagao();
  alert("Ho gaya bhai, ab app ka naam hai: " + naam);
};
window.aksharBadlo = size => aksharLagao(size);
window.presetSave = () => {
  const naam = document.getElementById("presetNaam").value.trim() || "Meri Duniya";
  const presets = JSON.parse(localStorage.getItem("themePresets") || "[]");
  presets.unshift({ naam, st:{ ...st } });
  localStorage.setItem("themePresets", JSON.stringify(presets.slice(0, 20)));
  alert("Theme save ho gayi brother 💾");
  themeFooter("Save");
};
window.presetLagao = i => {
  const presets = JSON.parse(localStorage.getItem("themePresets") || "[]");
  st = { ...st, ...presets[i].st };
  themeLagao(st.world);
  saveSt();
  themeFooter("Duniya");
};
window.presetHatao = i => {
  const presets = JSON.parse(localStorage.getItem("themePresets") || "[]");
  presets.splice(i, 1);
  localStorage.setItem("themePresets", JSON.stringify(presets));
  themeFooter("Save");
};
window.photoLo = () => {
  if(!renderer) return;
  renderer.render(scene, camera);
  const a = document.createElement("a");
  a.href = renderer.domElement.toDataURL("image/png");
  a.download = "meri-3d-duniya.png";
  a.click();
};
window.themeReset = () => {
  st = { world:"nebula", char:"panda", motion:"naacho", size:1, speed:1,
    chamak:72, kan:85, glow:64, particles:true, mausam:"taare", auto:true };
  localStorage.removeItem("appNaam");
  localStorage.removeItem("aksharSize");
  themeLagao("nebula");
  naamLagao();
  aksharLagao(16);
  themeFooter("Duniya");
};
window.stopTheme = () => cancelAnimationFrame(frameId);

themeLagao(st.world);
naamLagao();
aksharLagao(localStorage.getItem("aksharSize") || 16);
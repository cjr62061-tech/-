import * as THREE from "three";

let mera = JSON.parse(localStorage.getItem("meraJanwar") || "null") || {
  naam: "Chintu", shareer: "Dragon", kaan: "Chhote",
  pankh: "Chhote", poonch: "Lambi",
  rang: 0x14b8a6, petRang: 0xfff3d6, style: "Laal Rumal", level: 5
};
let mereSaare = JSON.parse(localStorage.getItem("mereJanwar") || "[]");
let scene, camera, renderer, janwar, pankhL, pankhR, poonchHissa, sirHissa;
let chalRaha = false, dance = false, ghumav = 0;

const chip = (group, naam) => `
  <button onclick="chuno('${group}','${naam}')"
    style="padding:10px 15px;border-radius:999px;border:1px solid #4c3a8a;
      font-weight:bold;color:#fff;
      background:${mera[group] === naam
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
    ${naam}</button>`;

const pankti = (naam, group, list) => `
  <div style="display:flex;align-items:center;gap:8px;margin:11px 0;flex-wrap:wrap">
    <b style="width:58px">${naam}</b>
    ${list.map(x => chip(group, x)).join("")}
  </div>`;

window.openCharacter = () => {
  kholoPanel("My Creature", `
    <div style="border-radius:24px;overflow:hidden;
         background:linear-gradient(180deg,#2a1065,#0d0d24);
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:12px;padding:15px 16px;
           background:linear-gradient(145deg,#7c3aed,#4c1d95)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f43e.png"
             style="width:48px;height:48px">
        <div>
          <b style="font-size:21px;display:block">My Creature</b>
          <span style="opacity:.9;font-size:13px">Apna janwar banao</span>
        </div>
        <button onclick="paasa()" style="margin-left:auto;width:48px;height:48px;
          border-radius:50%;border:2px solid #c084fc;background:#2a1065;
          color:#fff;font-size:20px">⚄</button>
      </div>

      <b id="naamUpar" style="display:block;text-align:center;
         font-size:24px;padding-top:12px">${mera.naam}</b>
      <div id="stage" style="height:300px;touch-action:none"></div>

      <div id="neeche" style="padding:4px 16px 16px"></div>

      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Banao","✦"],["Rang","◐"],["Style","♟"],["Mere","🐾"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="cfoot-${n}" onclick="cFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:12px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:19px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  stageBanao();
  cFooter("Banao");
};

window.chuno = (group, naam) => {
  mera[group] = naam;
  janwarBadlo();
  cFooter(group === "style" ? "Style" : "Banao");
};
window.rangChuno = (group, rang) => {
  mera[group] = rang;
  janwarBadlo();
  cFooter("Rang");
};
window.naamBadla = v => {
  mera.naam = v || "Chintu";
  document.getElementById("naamUpar").innerText = mera.naam;
};
window.paasa = () => {
  const chun = list => list[Math.floor(Math.random() * list.length)];
  mera.shareer = chun(["Dragon","Lomdi","Gol","Kachhua"]);
  mera.kaan = chun(["Chhote","Bade","Nukile","Gol"]);
  mera.pankh = chun(["Chhote","Bade","Patle","Nahi"]);
  mera.poonch = chun(["Lambi","Chhoti","Ghunghrali"]);
  mera.rang = chun([0xe53935,0x1e88e5,0x43a047,0xfb8c00,0x8e24aa,0xec407a,0x14b8a6]);
  mera.style = chun(["Laal Rumal","Neeli Topi","Gulabi Ribbon","Sunehra Taj","Koi Nahi"]);
  janwarBadlo();
  cFooter("Banao");
};

window.cFooter = n => {
  ["Banao","Rang","Style","Mere","Menu"].forEach(x => {
    const b = document.getElementById("cfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("neeche");

  if(n === "Banao") box.innerHTML = `
    <input value="${mera.naam}" oninput="naamBadla(this.value)"
      placeholder="Naam likho" style="margin-bottom:6px">
    ${pankti("Shareer","shareer",["Dragon","Lomdi","Gol","Kachhua"])}
    ${pankti("Kaan","kaan",["Chhote","Bade","Nukile","Gol"])}
    ${pankti("Pankh","pankh",["Chhote","Bade","Patle","Nahi"])}
    ${pankti("Poonch","poonch",["Lambi","Chhoti","Ghunghrali"])}
    <button class="bigBtn gold" onclick="saveKaro()">Save Karo</button>`;

  if(n === "Rang"){
    const gole = (group, list) => `
      <div style="display:flex;gap:11px;flex-wrap:wrap;margin:10px 0 16px">
        ${list.map(r => `
          <button onclick="rangChuno('${group}',${r})"
            style="width:50px;height:50px;border-radius:50%;
              background:#${r.toString(16).padStart(6,"0")};
              border:${mera[group] === r ? "4px solid #fff" : "2px solid #ffffff44"}">
          </button>`).join("")}
      </div>`;
    box.innerHTML = `
      <b>Shareer Ka Rang</b>
      ${gole("rang",[0xe53935,0x1e88e5,0x43a047,0xfb8c00,0x8e24aa,0xec407a,0x14b8a6,0xffd54d])}
      <b>Pet Ka Rang</b>
      ${gole("petRang",[0xfff3d6,0xffffff,0xffe0b2,0xb3e5fc,0xf8bbd0])}
      <button class="bigBtn gold" onclick="saveKaro()">Save Karo</button>`;
  }

  if(n === "Style") box.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0">
      ${["Laal Rumal","Neeli Topi","Gulabi Ribbon","Sunehra Taj","Kaala Chashma","Koi Nahi"]
        .map(s => `
        <button onclick="chuno('style','${s}')"
          style="padding:16px 8px;border-radius:17px;color:#fff;font-weight:bold;
            border:${mera.style === s ? "2px solid #ffd54d" : "1px solid #4c3a8a"};
            background:#17172b">${s}</button>`).join("")}
    </div>
    <div style="display:flex;gap:9px">
      <button class="bigBtn" onclick="dance=!dance">Dance Karo</button>
      <button class="bigBtn ghost" onclick="ghumav+=Math.PI/2">Ghumao</button>
    </div>`;

  if(n === "Mere") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b>${mereSaare.length} Janwar Saved</b>
      <button class="bigBtn ghost" style="width:auto;padding:9px 14px"
        onclick="cFooter('Banao')">+ Naya Banao</button>
    </div>
    ${mereSaare.length ? `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:12px">
        ${mereSaare.map((j,i) => `
          <div style="padding:15px;border-radius:19px;text-align:center;
               background:#17172b;
               border:${i === 0 ? "2px solid #ffd54d" : "1px solid #4c3a8a"}">
            <div style="width:62px;height:62px;margin:auto;border-radius:50%;
                 background:#${j.rang.toString(16).padStart(6,"0")}"></div>
            <b style="display:block;margin-top:9px">${j.naam}</b>
            <span style="color:#c084fc;font-size:13px">
              ${j.shareer} · Lv ${j.level}</span>
            <button class="bigBtn" style="margin-top:10px"
              onclick="gameMeLeJao(${i})">Game Me Le Jao</button>
          </div>`).join("")}
      </div>` : `<p style="color:#9a9ac2">Abhi koi save nahi hai.
        Banao me ja ke Save Karo dabao.</p>`}`;

  if(n === "Menu") box.innerHTML = `
    <b style="font-size:19px">${mera.naam} · Level ${mera.level}</b>
    <div style="height:12px;background:#333;border-radius:99px;margin:10px 0">
      <div style="height:12px;width:64%;border-radius:99px;
           background:linear-gradient(90deg,#a855f7,#ec407a)"></div>
    </div>
    ${[["Naam Badlo","cFooter('Banao')"],
       ["Photo Banao","photoBanao()"],
       ["Dance Karo","dance=!dance"],
       ["Game Me Le Jao","gameMeLeJao(-1)"],
       ["Firebase Save","alert('Firebase last me lagega bhai, abhi phone me save hai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:6px 0" onclick="${f}">${t}</button>
    `).join("")}
    <p style="color:#9a9ac2;font-size:13px">
      Tumhare paas ${mereSaare.length} saved janwar hai.</p>`;
};

window.saveKaro = () => {
  localStorage.setItem("meraJanwar", JSON.stringify(mera));
  const hai = mereSaare.findIndex(j => j.naam === mera.naam);
  if(hai >= 0) mereSaare[hai] = {...mera};
  else mereSaare.unshift({...mera});
  localStorage.setItem("mereJanwar", JSON.stringify(mereSaare));
  alert(mera.naam + " save ho gaya bhai.");
  cFooter("Mere");
};

window.gameMeLeJao = i => {
  const j = i >= 0 ? mereSaare[i] : mera;
  const haal = JSON.parse(localStorage.getItem("janwarDuniya") || "null") || {
    coin:500, xp:0, level:1, team:[], pakde:[],
    bag:{gola:20,badaGola:5,dawa:8,gift:2,goli:3},
    kapda:0xe53935, ladki:false, style:"koi nahi"
  };
  haal.team[0] = {
    id: 999, naam: j.naam, kism: "Khaas", rang: j.rang,
    shareer: ["Dragon","Lomdi","Gol","Kachhua"].indexOf(j.shareer),
    level: j.level, hp: 80, hamla: 24, raksha: 14
  };
  haal.style = j.style;
  localStorage.setItem("janwarDuniya", JSON.stringify(haal));
  alert(j.naam + " game ka main janwar ban gaya. Game kholo, saath chalega.");
};

window.photoBanao = () => {
  renderer.render(scene, camera);
  const a = document.createElement("a");
  a.href = renderer.domElement.toDataURL("image/png");
  a.download = mera.naam + ".png";
  a.click();
};

function stageBanao(){
  const box = document.getElementById("stage");
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, box.clientWidth / 300, .1, 100);
  camera.position.set(0, 2.1, 7);
  camera.lookAt(0, 1.1, 0);
  renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true,
    preserveDrawingBuffer:true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(box.clientWidth, 300);
  renderer.shadowMap.enabled = true;
  box.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xcfefff, 0x2a1065, 1.2));
  const roshni = new THREE.SpotLight(0xffffff, 90, 30, .55, .5);
  roshni.position.set(0, 8, 4);
  roshni.castShadow = true;
  scene.add(roshni);
  const baingani = new THREE.PointLight(0xa855f7, 22, 18);
  baingani.position.set(-4, 3, 3);
  scene.add(baingani);

  const stage = new THREE.Mesh(
    new THREE.CylinderGeometry(2.35, 2.6, .32, 48),
    new THREE.MeshStandardMaterial({ color:0x2b2452, metalness:.45, roughness:.3 }));
  stage.position.y = -.16;
  stage.receiveShadow = true;
  scene.add(stage);
  const kinara = new THREE.Mesh(
    new THREE.TorusGeometry(2.42, .045, 10, 64),
    new THREE.MeshBasicMaterial({ color:0xa855f7 }));
  kinara.rotation.x = Math.PI / 2;
  kinara.position.y = .02;
  scene.add(kinara);

  janwarBadlo();

  let puranaX = null;
  box.onpointerdown = e => puranaX = e.clientX;
  box.onpointermove = e => {
    if(puranaX === null) return;
    ghumav += (e.clientX - puranaX) * .012;
    puranaX = e.clientX;
  };
  box.onpointerup = box.onpointerleave = () => puranaX = null;

  chalRaha = true;
  let samay = 0;
  (function loop(){
    if(!chalRaha) return;
    requestAnimationFrame(loop);
    samay += .05;
    if(janwar){
      janwar.rotation.y += (ghumav - janwar.rotation.y) * .12;
      janwar.position.y = dance
        ? Math.abs(Math.sin(samay * 5)) * .38
        : Math.sin(samay * 2) * .045;
      if(dance) janwar.rotation.z = Math.sin(samay * 5) * .13;
      else janwar.rotation.z = 0;
      if(pankhL) pankhL.rotation.z = .45 + Math.sin(samay * (dance ? 11 : 4)) * .32;
      if(pankhR) pankhR.rotation.z = -.45 - Math.sin(samay * (dance ? 11 : 4)) * .32;
      if(poonchHissa) poonchHissa.rotation.y = Math.sin(samay * 3.4) * .42;
      if(sirHissa) sirHissa.rotation.z = Math.sin(samay * 1.7) * .05;
    }
    renderer.render(scene, camera);
  })();
}

function janwarBadlo(){
  if(!scene) return;
  if(janwar) scene.remove(janwar);
  janwar = janwarBanao();
  scene.add(janwar);
}

function janwarBanao(){
  const g = new THREE.Group();
  const rang = new THREE.MeshStandardMaterial({ color:mera.rang, roughness:.55 });
  const pet = new THREE.MeshStandardMaterial({ color:mera.petRang, roughness:.65 });
  const kaala = new THREE.MeshStandardMaterial({ color:0x1c1c28 });
  const safed = new THREE.MeshStandardMaterial({ color:0xffffff });
  pankhL = pankhR = poonchHissa = null;

  if(mera.shareer === "Gol"){
    const s = new THREE.Mesh(new THREE.SphereGeometry(.95, 28, 28), rang);
    s.position.y = .98; s.castShadow = true; g.add(s);
    sirHissa = g;
  } else if(mera.shareer === "Kachhua"){
    const khol = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), rang);
    khol.position.y = .68; khol.scale.y = .58; khol.castShadow = true;
    sirHissa = new THREE.Group(); sirHissa.position.set(0, .82, .95);
    const sir = new THREE.Mesh(new THREE.SphereGeometry(.42, 24, 24), pet);
    sir.castShadow = true; sirHissa.add(sir);
    g.add(khol, sirHissa);
  } else {
    const s = new THREE.Mesh(new THREE.SphereGeometry(.82, 28, 28), rang);
    s.position.y = .92; s.scale.y = 1.08; s.castShadow = true;
    const petHissa = new THREE.Mesh(new THREE.SphereGeometry(.58, 24, 24), pet);
    petHissa.position.set(0, .82, .42); petHissa.scale.set(.82, 1.05, .62);
    sirHissa = new THREE.Group(); sirHissa.position.y = 1.95;
    const sir = new THREE.Mesh(new THREE.SphereGeometry(.66, 28, 28), rang);
    sir.castShadow = true; sirHissa.add(sir);
    const naak = new THREE.Mesh(new THREE.SphereGeometry(.2, 18, 18), pet);
    naak.position.set(0, -.16, .58); naak.scale.set(1.25, .75, .8);
    sirHissa.add(naak);
    g.add(s, petHissa, sirHissa);
    [-.48,.48].forEach(x => {
      const pair = new THREE.Mesh(new THREE.CapsuleGeometry(.2,.35,6,12), rang);
      pair.position.set(x, .3, .28); pair.castShadow = true; g.add(pair);
      const haath = new THREE.Mesh(new THREE.CapsuleGeometry(.15,.32,6,12), rang);
      haath.position.set(x * 1.55, 1.05, .18);
      haath.rotation.z = x > 0 ? -.5 : .5; g.add(haath);
    });
  }

  // Aankhein
  const aankhY = mera.shareer === "Gol" ? 1.18 : .14;
  const aankhZ = mera.shareer === "Gol" ? .88 : .6;
  [-.25,.25].forEach(x => {
    const aankh = new THREE.Mesh(new THREE.SphereGeometry(.13, 18, 18), kaala);
    aankh.position.set(x, aankhY, aankhZ);
    const chamak = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 10), safed);
    chamak.position.set(x + .045, aankhY + .05, aankhZ + .1);
    (mera.shareer === "Gol" ? g : sirHissa).add(aankh, chamak);
  });

  // Kaan ya seeng
  if(mera.shareer !== "Gol" && mera.shareer !== "Kachhua"){
    [-.42,.42].forEach(x => {
      let kaan;
      if(mera.kaan === "Gol"){
        kaan = new THREE.Mesh(new THREE.SphereGeometry(.22, 18, 18), rang);
        kaan.position.set(x, .52, 0);
      } else {
        const bada = mera.kaan === "Bade" ? .72 : .44;
        kaan = new THREE.Mesh(new THREE.ConeGeometry(.19, bada, 12),
          mera.kaan === "Nukile" ? pet : rang);
        kaan.position.set(x, .62, 0);
        kaan.rotation.z = x > 0 ? -.28 : .28;
      }
      kaan.castShadow = true;
      sirHissa.add(kaan);
    });
  }

  // Pankh
  if(mera.pankh !== "Nahi"){
    const size = mera.pankh === "Bade" ? 1.05 : mera.pankh === "Patle" ? .62 : .8;
    const pankhBanao = side => {
      const jod = new THREE.Group();
      jod.position.set(side * .62, 1.42, -.34);
      const pankh = new THREE.Mesh(new THREE.CircleGeometry(size, 3),
        new THREE.MeshStandardMaterial({ color:mera.petRang, side:THREE.DoubleSide }));
      pankh.position.x = side * size * .55;
      pankh.rotation.z = side * .5;
      jod.add(pankh);
      return jod;
    };
    pankhL = pankhBanao(-1); pankhR = pankhBanao(1);
    g.add(pankhL, pankhR);
  }

  // Poonch
  poonchHissa = new THREE.Group();
  poonchHissa.position.set(0, .62, -.72);
  const lambai = mera.poonch === "Lambi" ? .85 : .42;
  const poonch = new THREE.Mesh(new THREE.CapsuleGeometry(.15, lambai, 6, 12), rang);
  poonch.position.set(0, .18, -lambai / 2);
  poonch.rotation.x = 1.05;
  poonchHissa.add(poonch);
  if(mera.poonch === "Ghunghrali"){
    const gola = new THREE.Mesh(new THREE.TorusGeometry(.24,.1,10,22), pet);
    gola.position.set(0,.48,-lambai); poonchHissa.add(gola);
  }
  g.add(poonchHissa);

  // Style
  const styleRang = {"Laal Rumal":0xe53935,"Neeli Topi":0x1e88e5,
    "Gulabi Ribbon":0xec407a,"Sunehra Taj":0xffd54d,
    "Kaala Chashma":0x212121}[mera.style];
  if(styleRang){
    const mat = new THREE.MeshStandardMaterial({ color:styleRang });
    if(mera.style === "Laal Rumal"){
      const rumal = new THREE.Mesh(new THREE.TorusGeometry(.55,.16,12,28), mat);
      rumal.position.y = 1.48; rumal.rotation.x = Math.PI / 2; g.add(rumal);
    } else if(mera.style === "Kaala Chashma"){
      const chashma = new THREE.Mesh(new THREE.BoxGeometry(.82,.2,.08), mat);
      chashma.position.set(0,.16,.64); sirHissa.add(chashma);
    } else {
      const topi = new THREE.Mesh(
        new THREE.ConeGeometry(.42,.55,20), mat);
      topi.position.y = .72; sirHissa.add(topi);
    }
  }
  return g;
}

window.stopCharacter = () => {
  chalRaha = false;
  renderer?.dispose();
};
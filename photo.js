import { makeImage } from "./brain-link.js";

let photoImg = null, bgImg = null;
let filterNaam = "Asli", frameNaam = "Chamak";
let stickerList = [];
let chamak = 100, rangTez = 100;

const FILTER = {
  "Asli": "",
  "Garam": "sepia(.45) saturate(1.5) hue-rotate(-12deg)",
  "Thanda": "saturate(1.3) hue-rotate(18deg) brightness(1.05)",
  "Purana": "sepia(.85) contrast(.92) brightness(.95)",
  "Kaala Safed": "grayscale(1) contrast(1.12)",
  "Chamakdaar": "saturate(1.9) contrast(1.15)",
  "Naram": "brightness(1.12) saturate(.82) contrast(.9)"
};
const FRAME = {
  "Chamak": ["#ec4899","#8b5cf6"],
  "Sunehra": ["#f59e0b","#fde68a"],
  "Neela": ["#06b6d4","#2563eb"],
  "Hara": ["#22c55e","#a3e635"],
  "Koi Nahi": ["transparent","transparent"]
};
const STICKER = {
  "Taaj":"1f451","Dil":"1f497","Taara":"2b50",
  "Titli":"1f98b","Phool":"1f338","Aag":"1f525",
  "Chand":"1f319","Panda":"1f43c","Gubbara":"1f388","Heera":"1f48e"
};

window.openPhoto = () => {
  kholoPanel("Photo Jaadu", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#ec4899,#6d28d9)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1fa84.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:24px;display:block">Photo Jaadu</b>
          <span style="opacity:.92;font-size:14px">Photo ko jaadu banao</span>
        </div>
      </div>

      <div style="padding:13px">
        <canvas id="photoCanvas" width="800" height="800"
          style="width:100%;border-radius:24px;touch-action:none;
                 box-shadow:0 16px 36px rgba(0,0,0,.5)"></canvas>
        <input type="file" id="photoFile" accept="image/*"
          onchange="photoChuni(this)" style="margin-top:12px">
        <div id="photoNeeche"></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Jaadu","✦"],["Filter","☰"],["Sticker","☺"],["Frame","▣"],["Mere","◎"]]
          .map(([n,i]) => `
          <button id="pfoot-${n}" onclick="pFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:12px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  stickerGhaseeto();
  photoBanaoCanvas();
  pFooter("Jaadu");
};

window.photoChuni = input => {
  const f = input.files[0];
  if(!f) return;
  const img = new Image();
  img.onload = () => { photoImg = img; bgImg = null; photoBanaoCanvas(); };
  img.src = URL.createObjectURL(f);
};

function photoBanaoCanvas(){
  const c = document.getElementById("photoCanvas");
  if(!c) return;
  const x = c.getContext("2d");
  const grad = x.createLinearGradient(0,0,800,800);
  grad.addColorStop(0,"#7dd3fc"); grad.addColorStop(.55,"#bbf7d0");
  grad.addColorStop(1,"#fbcfe8");
  x.fillStyle = grad; x.fillRect(0,0,800,800);

  const cover = (img, bx, by, bw, bh) => {
    const scale = Math.max(bw / img.width, bh / img.height);
    const w = img.width * scale, h = img.height * scale;
    x.drawImage(img, bx + (bw - w) / 2, by + (bh - h) / 2, w, h);
  };

  x.save();
  x.filter = (FILTER[filterNaam] + ` brightness(${chamak}%) saturate(${rangTez}%)`).trim();
  if(bgImg){
    cover(bgImg, 0, 0, 800, 800);
    if(photoImg){
      x.save();
      x.beginPath();
      x.roundRect(150, 150, 500, 500, 42);
      x.clip();
      cover(photoImg, 150, 150, 500, 500);
      x.restore();
    }
  } else if(photoImg){
    cover(photoImg, 0, 0, 800, 800);
  } else {
    x.font = "300px Arial";
    x.textAlign = "center";
    x.fillText("🐼", 400, 520);
    x.font = "bold 38px Arial";
    x.fillStyle = "#312e81";
    x.fillText("Apni photo chuno bhai", 400, 640);
  }
  x.restore();

  stickerList.forEach(s => {
    if(s.img) x.drawImage(s.img, s.x - s.size/2, s.y - s.size/2, s.size, s.size);
  });

  if(frameNaam !== "Koi Nahi"){
    const fg = x.createLinearGradient(0,0,800,800);
    fg.addColorStop(0, FRAME[frameNaam][0]);
    fg.addColorStop(1, FRAME[frameNaam][1]);
    x.strokeStyle = fg;
    x.lineWidth = 26;
    x.beginPath();
    x.roundRect(14, 14, 772, 772, 42);
    x.stroke();
  }
}

function stickerGhaseeto(){
  const c = document.getElementById("photoCanvas");
  let pakda = null;
  const jagah = e => {
    const r = c.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) / r.width * 800,
      y: (e.clientY - r.top) / r.height * 800
    };
  };
  c.onpointerdown = e => {
    const p = jagah(e);
    pakda = [...stickerList].reverse().find(s =>
      Math.hypot(s.x - p.x, s.y - p.y) < s.size / 2 + 20);
  };
  c.onpointermove = e => {
    if(!pakda) return;
    const p = jagah(e);
    pakda.x = p.x; pakda.y = p.y;
    photoBanaoCanvas();
  };
  c.onpointerup = c.onpointerleave = () => pakda = null;
}

window.pFooter = n => {
  ["Jaadu","Filter","Sticker","Frame","Mere"].forEach(x => {
    const b = document.getElementById("pfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("photoNeeche");

  if(n === "Jaadu") box.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:13px 0">
      <button class="bigBtn ghost" onclick="pFooter('Sticker')">Sticker Lagao</button>
      <button class="bigBtn ghost" onclick="backgroundBadlo()">Background Badlo</button>
      <button class="bigBtn" onclick="aiJaadu()">AI Jaadu</button>
    </div>
    <input id="jaaduIn" placeholder="AI ko batao, kaisi photo banau? English me">
    <button class="bigBtn gold" onclick="photoDownload()">Download Karo</button>`;

  if(n === "Filter") box.innerHTML = `
    <b style="display:block;margin:13px 0 4px">Filter</b>
    <div style="display:flex;gap:10px;overflow:auto;padding:8px 0">
      ${Object.keys(FILTER).map(f => `
        <button onclick="filterLagao('${f}')"
          style="min-width:92px;padding:13px 6px;border-radius:17px;color:#fff;
            background:#17172b;
            border:${filterNaam === f ? "2px solid #ec4899" : "1px solid #33335c"}">
          ${f}</button>`).join("")}
    </div>
    <label>Roshni ${chamak}%</label>
    <input type="range" min="60" max="140" value="${chamak}"
      oninput="chamak=this.value;photoBanaoCanvas()">
    <label>Rang ki tez ${rangTez}%</label>
    <input type="range" min="40" max="180" value="${rangTez}"
      oninput="rangTez=this.value;photoBanaoCanvas()">`;

  if(n === "Sticker") box.innerHTML = `
    <b style="display:block;margin:13px 0">Sticker chuno, phir ungli se ghaseeto</b>
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">
      ${Object.entries(STICKER).map(([naam, code]) => `
        <button onclick="stickerLagao('${code}')"
          style="padding:10px 2px;border-radius:16px;background:#17172b;
                 border:1px solid #33335c;color:#fff;font-size:11px">
          <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${code}.png"
               style="width:44px;height:44px;display:block;margin:auto">${naam}
        </button>`).join("")}
    </div>
    <button class="bigBtn ghost" style="margin-top:12px"
      onclick="stickerList=[];photoBanaoCanvas()">Saare Sticker Hatao</button>`;

  if(n === "Frame") box.innerHTML = `
    <b style="display:block;margin:13px 0">Frame chuno</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
      ${Object.keys(FRAME).map(f => `
        <button onclick="frameLagao('${f}')"
          style="padding:20px 4px;border-radius:18px;color:#fff;font-weight:bold;
            background:linear-gradient(145deg,${FRAME[f][0]},${FRAME[f][1]});
            border:${frameNaam === f ? "3px solid #fff" : "none"}">
          ${f}</button>`).join("")}
    </div>`;

  if(n === "Mere"){
    const saved = JSON.parse(localStorage.getItem("meriPhoto") || "[]");
    box.innerHTML = `
      <b style="display:block;margin:13px 0">Meri Saved Photo</b>
      ${saved.length ? `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
          ${saved.map(src => `
            <img src="${src}" style="width:100%;border-radius:18px">`).join("")}
        </div>` : `<p style="color:#9a9ac2">Abhi koi save nahi hai.</p>`}
      <button class="bigBtn gold" style="margin-top:12px"
        onclick="photoSave()">Ye Photo Save Karo</button>`;
  }
};

window.filterLagao = f => { filterNaam = f; photoBanaoCanvas(); pFooter("Filter"); };
window.frameLagao = f => { frameNaam = f; photoBanaoCanvas(); pFooter("Frame"); };

window.stickerLagao = code => {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    stickerList.push({ img, x:400, y:300, size:150 });
    photoBanaoCanvas();
  };
  img.src = `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${code}.png`;
};

window.aiJaadu = async () => {
  const baat = document.getElementById("jaaduIn")?.value.trim() ||
    "cute panda in a magical flower garden, sparkles, 3d render";
  alert("AI photo bana raha hai bhai, 20 second ruk");
  try{
    const src = await makeImage(baat + ", colorful, detailed, square");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { photoImg = img; bgImg = null; photoBanaoCanvas(); };
    img.src = src;
  }catch(e){ alert("Photo nahi bani bhai, phir try karo"); }
};

window.backgroundBadlo = async () => {
  if(!photoImg) return alert("Pehle apni photo chuno bhai");
  const baat = document.getElementById("jaaduIn")?.value.trim() ||
    "beautiful sunset beach background";
  alert("Naya background ban raha hai bhai, ruk");
  try{
    const src = await makeImage(baat + ", no people, square");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { bgImg = img; photoBanaoCanvas(); };
    img.src = src;
  }catch(e){ alert("Background nahi bana bhai"); }
};

window.photoDownload = () => {
  const a = document.createElement("a");
  a.href = document.getElementById("photoCanvas").toDataURL("image/png");
  a.download = "photo-jaadu.png";
  a.click();
};

window.photoSave = () => {
  const saved = JSON.parse(localStorage.getItem("meriPhoto") || "[]");
  saved.unshift(document.getElementById("photoCanvas").toDataURL("image/jpeg", .72));
  localStorage.setItem("meriPhoto", JSON.stringify(saved.slice(0, 8)));
  alert("Photo save ho gayi bhai.");
  pFooter("Mere");
};
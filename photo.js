import { makeImage } from "./brain-link.js";
let asliPhoto = null, abWali = null;

window.openPhotoAI = () => {
  kholoPanel("Photo Jaadu", `
    <input type="file" id="photoFile" accept="image/*">
    <button class="bigBtn" onclick="photoLoad()">Photo Chuno</button>
    <canvas id="photoCanvas" width="640" height="640"
      style="width:100%;border-radius:22px;background:#0d0d1d;
      margin:10px 0;border:1px solid #2b2b55"></canvas>
    <div style="display:flex;gap:7px;flex-wrap:wrap">
      <button class="bigBtn ghost" style="flex:1" onclick="photoEffect('cartoon')">Cartoon</button>
      <button class="bigBtn ghost" style="flex:1" onclick="photoEffect('anime')">Anime</button>
      <button class="bigBtn ghost" style="flex:1" onclick="photoEffect('purana')">Purana</button>
    </div>
    <div style="display:flex;gap:7px;flex-wrap:wrap">
      <button class="bigBtn ghost" style="flex:1" onclick="photoEffect('kala')">Kala Safed</button>
      <button class="bigBtn ghost" style="flex:1" onclick="photoEffect('neon')">Neon</button>
      <button class="bigBtn ghost" style="flex:1" onclick="photoEffect('asli')">Asli</button>
    </div>
    <h3>Background Badlo</h3>
    <div style="display:flex;gap:7px;flex-wrap:wrap">
      <button class="bigBtn ghost" style="flex:1" onclick="bgBadlo('aasmaan')">Aasmaan</button>
      <button class="bigBtn ghost" style="flex:1" onclick="bgBadlo('jungle')">Jungle</button>
      <button class="bigBtn ghost" style="flex:1" onclick="bgBadlo('raat')">Raat</button>
      <button class="bigBtn ghost" style="flex:1" onclick="bgBadlo('sona')">Sunehra</button>
    </div>
    <h3>Sticker Lagao</h3>
    <div id="stickerLine" style="display:flex;gap:8px;flex-wrap:wrap"></div>
    <input id="photoText" placeholder="Photo par kya likhu?">
    <button class="bigBtn ghost" onclick="photoParLikho()">Photo Par Likho</button>
    <button class="bigBtn" onclick="photoAIcartoon()">AI Se Cartoon Banao</button>
    <button class="bigBtn good" onclick="photoDownload()">Download Karo</button>
    <button class="bigBtn" onclick="photoDPbanao()">Isko DP Banao</button>
    <p style="font-size:12px;color:#9a9ac2">
      DP banate hi photo tere account me save ho jayegi.
      Dusre phone se login karega toh wahi DP aayegi,
      chat me sabko username ke saath yahi photo dikhegi.
    </p>`);
  const sticker = [
    ["crown","#ffd54d"],["flame","#ff8c42"],["star","#ffd54d"],
    ["heart","#ff5ca8"],["sparkles","#8b7cff"],["gem","#4dc3ff"],
    ["sunglasses","#ffffff"],["party-popper","#ff9ecb"]
  ];
  document.getElementById("stickerLine").innerHTML =
    sticker.map(([naam, rang]) => `
      <button class="iconBtn" style="width:52px;height:52px;color:${rang}"
        onclick="stickerLagao('${naam}','${rang}')">
        <i data-lucide="${naam}"></i>
      </button>`).join("");
  window.iconBanao?.();
  window.playAppMusic?.("animation");
};

const canvas = () => document.getElementById("photoCanvas");
const ctx = () => canvas().getContext("2d");

window.photoLoad = () => {
  const f = document.getElementById("photoFile").files[0];
  if(!f) return alert("Pehle photo chun bhai");
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => { asliPhoto = img; photoEffect("asli"); };
    img.src = reader.result;
  };
  reader.readAsDataURL(f);
};

function photoBithao(filter = "none"){
  const c = canvas(), x = ctx();
  x.filter = filter;
  x.fillStyle = "#0d0d1d";
  x.fillRect(0, 0, 640, 640);
  const size = Math.min(asliPhoto.width, asliPhoto.height);
  x.drawImage(asliPhoto,
    (asliPhoto.width - size) / 2, (asliPhoto.height - size) / 2.6,
    size, size, 0, 0, 640, 640);
  x.filter = "none";
  abWali = c.toDataURL("image/jpeg", .82);
}

window.photoEffect = kaisa => {
  if(!asliPhoto) return alert("Pehle photo chun bhai");
  photoBithao({
    asli:"none",
    cartoon:"saturate(2.2) contrast(1.35) brightness(1.08)",
    anime:"saturate(1.7) brightness(1.18) contrast(1.1) hue-rotate(-8deg)",
    purana:"sepia(.85) contrast(1.05) brightness(.95)",
    kala:"grayscale(1) contrast(1.25)",
    neon:"saturate(3) hue-rotate(55deg) contrast(1.3)"
  }[kaisa]);
  if(kaisa === "cartoon" || kaisa === "anime"){
    const c = canvas(), x = ctx();
    const data = x.getImageData(0, 0, 640, 640);
    const p = data.data;
    for(let i = 0; i < p.length; i += 4){
      p[i] = Math.round(p[i] / 64) * 64;
      p[i+1] = Math.round(p[i+1] / 64) * 64;
      p[i+2] = Math.round(p[i+2] / 64) * 64;
    }
    x.putImageData(data, 0, 0);
    abWali = c.toDataURL("image/jpeg", .82);
  }
};

window.bgBadlo = kaisa => {
  if(!asliPhoto) return alert("Pehle photo chun bhai");
  const c = canvas(), x = ctx();
  const rang = {
    aasmaan:["#4dc3ff","#dff6ff"], jungle:["#1f5c3a","#7ee787"],
    raat:["#0d1430","#3a2f5e"], sona:["#b8860b","#ffd54d"]
  }[kaisa];
  const grad = x.createLinearGradient(0, 0, 0, 640);
  grad.addColorStop(0, rang[0]);
  grad.addColorStop(1, rang[1]);
  x.fillStyle = grad;
  x.fillRect(0, 0, 640, 640);
  for(let i = 0; i < 70; i++){
    x.beginPath();
    x.arc(Math.random()*640, Math.random()*640, 2+Math.random()*5, 0, Math.PI*2);
    x.fillStyle = "rgba(255,255,255,.75)";
    x.fill();
  }
  x.save();
  x.beginPath();
  x.arc(320, 320, 238, 0, Math.PI*2);
  x.clip();
  const size = Math.min(asliPhoto.width, asliPhoto.height);
  x.drawImage(asliPhoto,
    (asliPhoto.width-size)/2, (asliPhoto.height-size)/2.6,
    size, size, 82, 82, 476, 476);
  x.restore();
  x.beginPath();
  x.arc(320, 320, 238, 0, Math.PI*2);
  x.lineWidth = 11;
  x.strokeStyle = "#ffffff";
  x.stroke();
  abWali = c.toDataURL("image/jpeg", .82);
};

window.stickerLagao = (naam, rang) => {
  if(!asliPhoto) return alert("Pehle photo chun bhai");
  const x = ctx();
  x.save();
  x.translate(70 + Math.random()*440, 90 + Math.random()*440);
  x.rotate((Math.random()-.5) * .5);
  x.fillStyle = rang;
  x.strokeStyle = "rgba(0,0,0,.45)";
  x.lineWidth = 7;
  if(naam === "star" || naam === "sparkles"){
    x.beginPath();
    for(let i = 0; i < 10; i++){
      const r = i % 2 ? 28 : 62;
      const a = i * Math.PI/5 - Math.PI/2;
      i ? x.lineTo(Math.cos(a)*r, Math.sin(a)*r)
        : x.moveTo(Math.cos(a)*r, Math.sin(a)*r);
    }
    x.closePath(); x.fill(); x.stroke();
  }else if(naam === "heart"){
    x.beginPath();
    x.moveTo(0, 48);
    x.bezierCurveTo(-78,-8,-42,-72,0,-34);
    x.bezierCurveTo(42,-72,78,-8,0,48);
    x.fill(); x.stroke();
  }else if(naam === "crown"){
    x.beginPath();
    x.moveTo(-62,42); x.lineTo(-52,-38); x.lineTo(-16,2);
    x.lineTo(0,-58); x.lineTo(18,2); x.lineTo(54,-38);
    x.lineTo(62,42); x.closePath(); x.fill(); x.stroke();
  }else{
    x.beginPath();
    x.arc(0, 0, 52, 0, Math.PI*2);
    x.fill(); x.stroke();
    x.fillStyle = "#17172b";
    x.font = "bold 25px Arial";
    x.textAlign = "center";
    x.fillText(naam.slice(0,4).toUpperCase(), 0, 9);
  }
  x.restore();
  abWali = canvas().toDataURL("image/jpeg", .82);
};

window.photoParLikho = () => {
  const text = document.getElementById("photoText").value.trim();
  if(!text) return alert("Kuch likh toh sahi");
  const x = ctx();
  x.font = "bold 52px Arial";
  x.textAlign = "center";
  x.lineWidth = 10;
  x.strokeStyle = "#000000";
  x.strokeText(text, 320, 592);
  x.fillStyle = "#ffffff";
  x.fillText(text, 320, 592);
  x.textAlign = "left";
  abWali = canvas().toDataURL("image/jpeg", .82);
};

window.photoAIcartoon = async () => {
  const kaisa = prompt(
    "AI kaisa cartoon banaye?\nEnglish me likho, jaise: a boy with black hair, smiling, anime style");
  if(!kaisa) return;
  alert("Ban raha hai bhai, 20 second ruk...");
  try{
    const src = await makeImage(kaisa + ", cartoon portrait, colorful");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { asliPhoto = img; photoEffect("cartoon"); };
    img.src = src;
  }catch(e){ alert("AI wala nahi bana, upar wala Cartoon dabao"); }
};

window.photoDownload = () => {
  if(!abWali) return alert("Pehle photo banao bhai");
  const a = document.createElement("a");
  a.href = canvas().toDataURL("image/png");
  a.download = "hamara-ai-photo.png";
  a.click();
};

window.photoDPbanao = async () => {
  if(!abWali) return alert("Pehle photo banao bhai");
  const chhota = document.createElement("canvas");
  chhota.width = chhota.height = 320;
  chhota.getContext("2d").drawImage(canvas(), 0, 0, 320, 320);
  const photo = chhota.toDataURL("image/jpeg", .8);
  localStorage.setItem("myDP", photo);
  document.getElementById("topDp").innerHTML =
    `<img src="${photo}" draggable="false">`;
  document.getElementById("profileChar").innerHTML =
    `<img src="${photo}" draggable="false">`;
  if(window.currentUser){
    await window.updateMyProfile({ dp: photo });
    window.chatJudJao?.();
    alert("DP ban gayi aur account me save ho gayi bhai");
  }else{
    alert("DP lag gayi, par save karne ke liye login kar bhai");
  }
};
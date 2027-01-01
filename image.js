import { makeImage } from "./brain-link.js";

const STYLE = {
  "Realistic":"realistic, ultra detailed, cinematic light",
  "Anime":"anime style, colorful, clean lines",
  "3D Cartoon":"3d render, cute, soft light, pixar style",
  "Cartoon":"cartoon style, bold colors",
  "Watercolor":"watercolor painting, soft colors",
  "Pixel":"pixel art, retro game style"
};
let chunaStyle = "3D Cartoon", chunaSize = "Square", kitni = 1;
let mood = "Rang Biranga", promptText = "cute panda in space";
let meriPhoto = JSON.parse(localStorage.getItem("imageAiMeri") || "[]");
let communityPhoto = JSON.parse(localStorage.getItem("imageCommunity") || "null") || [
  { bananeWala:"Rahul", kism:"Janwar", icon:"🐼🚀", rang:"#312e81",
    prompt:"Cute panda astronaut floating in space, Earth below, colorful galaxy",
    pasand:2400, pasandKiya:false, samay:"2 min pehle", src:null,
    comment:[["Priya","Wah kitni cute hai ye photo"]] },
  { bananeWala:"Aman", kism:"Jagah", icon:"🏰🌅", rang:"#7c2d12",
    prompt:"Dream castle on waterfall mountain at sunset, fantasy",
    pasand:860, pasandKiya:false, samay:"18 min pehle", src:null,
    comment:[] },
  { bananeWala:"Sneha", kism:"Cartoon", icon:"🦊🌸", rang:"#831843",
    prompt:"Cute cartoon fox in flower garden, big eyes",
    pasand:512, pasandKiya:false, samay:"1 ghanta pehle", src:null,
    comment:[["Rahul","Style bada pyaara hai"]] }
];
let communityKism = "Sab", khulaComment = 0;

const saveMeri = () =>
  localStorage.setItem("imageAiMeri", JSON.stringify(meriPhoto.slice(0, 24)));
const saveCommunity = () =>
  localStorage.setItem("imageCommunity", JSON.stringify(communityPhoto));

window.openImage = () => {
  kholoPanel("Image AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#06b6d4,#7c3aed)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f5bc.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:25px;display:block">Image AI</b>
          <span style="opacity:.95;font-size:14px">Likho photo ban jayegi</span>
        </div>
        <span style="font-size:52px;margin-left:auto">🐼🚀</span>
      </div>
      <div id="imageBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Style","🎨"],["Meri","♡"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="imgfoot-${n}" onclick="imageFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  imageFooter("Home");
};

function photoDikhao(p, unchai = 230){
  if(p.src) return `<img src="${p.src}" style="width:100%;height:${unchai}px;
    object-fit:cover;border-radius:20px;display:block">`;
  return `
    <div style="height:${unchai}px;border-radius:20px;display:grid;place-items:center;
         font-size:92px;background:radial-gradient(circle at 50% 35%,#7c3aed,${p.rang} 72%)">
      ${p.icon}</div>`;
}

window.imageFooter = n => {
  ["Home","Banao","Style","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("imgfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("imageBeech");

  if(n === "Home") box.innerHTML = `
    <div style="padding:21px;border-radius:24px;
         background:linear-gradient(145deg,#0891b2,#6d28d9)">
      <b style="font-size:30px">AI se apni<br>Photo Banayein</b>
      <p>Likho, Photo Paao!</p>
      <button onclick="imageFooter('Banao')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        ✦ Abhi Try Karein</button>
      <span style="font-size:76px;float:right">🐼🚀</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:20px;margin:18px 0 11px">✦ Featured AI Artwork</b>
      <button onclick="imageFooter('Community')" style="background:none;
        border:none;color:#38bdf8;font-weight:bold">Sab Dekhein ›</button>
    </div>
    <div style="position:relative">
      ${photoDikhao(communityPhoto[0], 250)}
      <span style="position:absolute;left:13px;bottom:13px;padding:9px 13px;
        border-radius:13px;background:rgba(0,0,0,.62)">
        <b>3D Panda Astronaut</b><br>
        <small>Space · Cute · 3D Render</small></span>
      <button class="bigBtn" style="position:absolute;right:13px;bottom:13px;
        width:auto;padding:12px 18px"
        onclick="promptUse('${communityPhoto[0].prompt}')">✦ Use Prompt</button>
    </div>
    <div style="display:flex;gap:9px;margin-top:15px">
      <input id="homePrompt" placeholder="Apna photo describe karein..."
        style="flex:1">
      <button onclick="homeSeBanao()" style="width:56px;height:56px;
        border-radius:50%;border:none;color:#fff;font-size:22px;
        background:linear-gradient(145deg,#38bdf8,#a855f7)">➤</button>
    </div>
    <div style="display:flex;gap:9px;overflow:auto;margin:14px 0">
      ${Object.keys(STYLE).map(s => `
        <button onclick="chunaStyle='${s}';imageFooter('Banao')"
          style="padding:13px 19px;border-radius:999px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;white-space:nowrap;
            background:${chunaStyle === s
              ? "linear-gradient(145deg,#38bdf8,#a855f7)" : "#17172b"}">
          ${s}</button>`).join("")}
    </div>
    <b style="font-size:20px">Gallery</b>
    <p style="color:#9a9ac2;margin:3px 0 12px">Trending Creations</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${communityPhoto.map(p => `
        <div>${photoDikhao(p, 145)}
          <b style="display:block;margin-top:8px">${p.prompt.slice(0,24)}...</b>
          <span style="color:#ec4899">♥ ${p.pasand}</span></div>`).join("")}
      ${meriPhoto.slice(0,2).map(p => `
        <div>${photoDikhao(p, 145)}
          <b style="display:block;margin-top:8px">Meri Photo</b></div>`).join("")}
    </div>`;

  if(n === "Banao") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:20px">✦ Apna Prompt Likho</b>
      <span style="padding:9px 14px;border:1px solid #33335c;border-radius:13px">
        🌐 English</span>
    </div>
    <textarea id="promptIn" maxlength="500" style="min-height:125px;margin-top:12px"
      placeholder="cute panda in space, floating among colorful galaxies"
      oninput="promptText=this.value">${promptText}</textarea>
    <div style="display:flex;gap:8px;overflow:auto;margin:12px 0">
      ${["cute panda in space","mountain sunset","royal king portrait",
         "anime girl","futuristic city"].map(m => `
        <button onclick="promptUse('${m}')"
          style="padding:11px 16px;border-radius:999px;background:#17172b;
                 border:1px solid #33335c;color:#fff;white-space:nowrap">
          ${m}</button>`).join("")}
    </div>
    <b style="font-size:19px">Image Size</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin:12px 0">
      ${[["Square","1:1","▢"],["Wide","16:9","▭"],["Lamba","9:16","▯"]]
        .map(([naam,naap,icon]) => `
        <button onclick="chunaSize='${naam}';imageFooter('Banao')"
          style="padding:19px 4px;border-radius:20px;color:#fff;
            background:${chunaSize === naam ? "#1e1b4b" : "#12122a"};
            border:${chunaSize === naam
              ? "2px solid #38bdf8" : "1px solid #33335c"}">
          <span style="font-size:38px;display:block">${icon}</span>
          <b>${naam}</b><br><small style="color:#9a9ac2">${naap}</small>
        </button>`).join("")}
    </div>
    <b style="font-size:19px">Count</b>
    <div style="display:flex;gap:10px;margin:12px 0">
      ${[1,2,4].map(c => `
        <button onclick="kitni=${c};imageFooter('Banao')"
          style="flex:1;padding:15px;border-radius:16px;color:#fff;
            font-size:18px;font-weight:bold;border:1px solid #33335c;
            background:${kitni === c
              ? "linear-gradient(145deg,#38bdf8,#a855f7)" : "#17172b"}">
          ${c}</button>`).join("")}
    </div>
    <p style="color:#9a9ac2">Style: <b style="color:#c084fc">${chunaStyle}</b>
      · Mood: <b style="color:#c084fc">${mood}</b></p>
    <button class="bigBtn gold" onclick="photoBanaoAI()">
      ✦ Photo Banao<br><small>AI Magic se HD Photo Banao</small></button>
    <div id="previewBox" style="margin-top:15px;padding:28px;border-radius:22px;
         text-align:center;background:radial-gradient(circle,#312e81,#0b0b20 74%)">
      <div style="font-size:76px">✦</div>
      <b>Your photo yahan aayegi...</b>
      <p style="color:#9a9ac2">Magic ho raha hai, bas thoda wait karo</p>
    </div>`;

  if(n === "Style") box.innerHTML = `
    <b style="font-size:21px">Style Chuno</b>
    <p style="color:#9a9ac2">Ek hi photo, alag alag andaaz</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${Object.keys(STYLE).map((s,i) => `
        <button onclick="chunaStyle='${s}';imageFooter('Style')"
          style="padding:0;overflow:hidden;border-radius:21px;color:#fff;
            background:#12122a;text-align:left;
            border:${chunaStyle === s
              ? "3px solid #a855f7" : "1px solid #33335c"}">
          <div style="height:125px;display:grid;place-items:center;font-size:66px;
               background:linear-gradient(145deg,
                 ${["#334155","#ec4899","#7c3aed","#f59e0b","#38bdf8","#16a34a"][i]},
                 #11112b)">🐼</div>
          <b style="display:block;padding:13px">${s}
            ${chunaStyle === s ? " ✓" : ""}</b>
        </button>`).join("")}
    </div>
    <b style="display:block;margin:18px 0 10px">Rang Ka Mood</b>
    <div style="display:flex;gap:9px;flex-wrap:wrap">
      ${["Rang Biranga","Shant","Andhera","Sunahra"].map(m => `
        <button onclick="mood='${m}';imageFooter('Style')"
          style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;
            background:${mood === m
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${m}</button>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:17px"
      onclick="imageFooter('Banao')">Is Style Me Banao →</button>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Meri Photo · ${meriPhoto.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="imageFooter('Banao')">+ Nayi Banao</button>
    </div>
    ${meriPhoto.length ? `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
        ${meriPhoto.map((p,i) => `
          <div style="padding:9px;border-radius:20px;background:#12122a;
               border:1px solid #33335c;position:relative">
            <span style="position:absolute;top:15px;left:15px;z-index:2;
              padding:6px 11px;border-radius:999px;background:#ec4899;
              font-size:12px;font-weight:bold">Meri</span>
            ${photoDikhao(p, 155)}
            <p style="font-size:13px;color:#b9b9d6">${p.prompt.slice(0,42)}...</p>
            <div style="display:flex;gap:7px">
              <button class="bigBtn" onclick="photoDownload(${i})">⬇</button>
              <button class="bigBtn ghost"
                onclick="communityPhotoDaalo(${i})">Community</button>
              <button class="bigBtn ghost" onclick="meriHatao(${i})">✕</button>
            </div>
          </div>`).join("")}
      </div>` : `
      <div style="text-align:center;padding:28px">
        <div style="font-size:76px">🖼️</div>
        <p>Abhi koi photo nahi banayi brother.</p>
        <button class="bigBtn gold" onclick="imageFooter('Banao')">
          Pehli Photo Banao</button>
      </div>`}`;

  if(n === "Community"){
    const list = communityPhoto.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:27px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">
            Roz naye AI photos dekho aur banao</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="imageFooter('Meri')">+ Apni Photo Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Janwar","Jagah","Cartoon","Realistic"].map(k => `
          <button onclick="communityKism='${k}';imageFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#38bdf8,#a855f7)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          <div style="display:flex;gap:11px;align-items:center;margin-bottom:12px">
            <span style="width:48px;height:48px;border-radius:50%;display:grid;
              place-items:center;font-size:27px;background:#312e81">
              ${x.bananeWala === "Tum" ? "🐼" : "🧑"}</span>
            <div><b>${x.bananeWala} Creates</b><br>
              <span style="color:#8ab4ff;font-size:13px">
                ${x.bananeWala} ne banayi · ${x.samay}</span></div>
          </div>
          <div style="position:relative">
            ${x.bananeWala === "Tum" ? `
              <span style="position:absolute;top:12px;left:12px;z-index:2;
                padding:7px 13px;border-radius:999px;
                background:linear-gradient(90deg,#ec4899,#a855f7);
                font-size:12px;font-weight:bold">📷 Meri Photo</span>` : ""}
            ${photoDikhao(x, 300)}
          </div>
          <p style="line-height:1.6">
            <b style="color:#c084fc">✦ Prompt:</b> ${x.prompt}</p>
          <div style="display:flex;gap:18px;align-items:center">
            <button onclick="photoPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="photoCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="photoBaanto('${x.prompt}')" style="background:none;
              border:none;color:#fff">➦ Share</button>
            <button onclick="promptUse('${x.prompt}')" style="margin-left:auto;
              background:none;border:none;color:#38bdf8;font-weight:bold">
              Waisa Banao</button>
          </div>
          <div id="photocomment-${x.asli}">
            ${khulaComment === x.asli ? photoCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">${meriPhoto.length} photo banayi</span></div>
    </div>
    <div style="height:11px;background:#333;border-radius:99px;margin:16px 0">
      <div style="height:11px;border-radius:99px;
           background:linear-gradient(90deg,#38bdf8,#a855f7);
           width:${Math.min(92, meriPhoto.length * 9 + 18)}%"></div>
    </div>
    ${[["Wallpaper Banao","wallpaperBanao()"],
       ["Meri Photo","imageFooter('Meri')"],
       ["Community Dekho","imageFooter('Community')"],
       ["Background Hatao","alert('Ye library se hoga, baad me aayega')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

window.promptUse = p => {
  promptText = p;
  imageFooter("Banao");
};
window.homeSeBanao = () => {
  promptText = document.getElementById("homePrompt").value.trim() || promptText;
  imageFooter("Banao");
};

window.photoBanaoAI = async () => {
  promptText = document.getElementById("promptIn").value.trim();
  if(!promptText) return alert("Kuch likho brother, kaisi photo banau");
  const box = document.getElementById("previewBox");
  box.innerHTML = `
    <div style="font-size:76px">✦</div>
    <b>AI Generating...</b>
    <p style="color:#9a9ac2">Magic ho raha hai, bas thoda wait karo</p>`;
  const sizeBaat = chunaSize === "Wide" ? "wide 16:9 composition"
    : chunaSize === "Lamba" ? "tall 9:16 composition" : "square composition";
  try{
    for(let i = 0; i < kitni; i++){
      const src = await makeImage(
        promptText + ", " + STYLE[chunaStyle] + ", " +
        mood + " colors, " + sizeBaat + ", high quality");
      meriPhoto.unshift({ src, prompt:promptText, style:chunaStyle });
    }
    saveMeri();
    box.innerHTML = `
      ${photoDikhao(meriPhoto[0], 320)}
      <button class="bigBtn gold" style="margin-top:13px"
        onclick="photoDownload(0)">⬇ Download Karo</button>
      <button class="bigBtn" onclick="communityPhotoDaalo(0)">
        Community Me Daalo</button>`;
  }catch(e){
    box.innerHTML = "<p>Photo nahi bani brother, phir try karo.</p>";
  }
};

window.photoDownload = i => {
  const a = document.createElement("a");
  a.href = meriPhoto[i].src;
  a.download = "hamara-ai-photo.png";
  a.target = "_blank";
  a.click();
};
window.meriHatao = i => {
  meriPhoto.splice(i, 1);
  saveMeri();
  imageFooter("Meri");
};
window.wallpaperBanao = () => {
  chunaSize = "Lamba";
  promptText = "beautiful phone wallpaper, panda under stars";
  imageFooter("Banao");
};

window.communityPhotoDaalo = i => {
  const p = meriPhoto[i];
  if(!p) return alert("Pehle photo banao brother");
  communityPhoto.unshift({
    bananeWala:"Tum", kism:"Janwar", icon:"🐼", rang:"#312e81",
    prompt:p.prompt, pasand:0, pasandKiya:false,
    samay:"Abhi abhi", src:p.src, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Photo Community me chali gayi brother.");
  imageFooter("Community");
};
window.photoPasand = i => {
  const x = communityPhoto[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  imageFooter("Community");
};
function photoCommentHtml(x){
  const i = communityPhoto.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:40px;height:40px;border-radius:50%;display:grid;
            place-items:center;background:#312e81">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b> &nbsp;${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="photocommentIn-${i}" placeholder="Comment likho..." style="flex:1">
        <button onclick="photoCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.photoCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  imageFooter("Community");
};
window.photoCommentBhejo = i => {
  const input = document.getElementById("photocommentIn-" + i);
  if(!input.value.trim()) return;
  communityPhoto[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  imageFooter("Community");
};
window.photoBaanto = async prompt => {
  const baat = "Meri AI photo ka prompt: " + prompt;
  if(navigator.share) navigator.share({ title:"Image AI", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Prompt copy ho gaya brother.");
  }
};
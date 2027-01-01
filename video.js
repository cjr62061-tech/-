import { askAI } from "./brain-link.js";

let scripts = JSON.parse(localStorage.getItem("meriScript") || "null") || [
  { naam:"Panda Aur Dost Ki Kahani", type:"Kahani", lambai:"30 sec",
    icon:"🐼🎬", rang:"#312e81", chhapa:false,
    scene:[
      ["Jungle me subah hoti hai, Chintu panda jaagta hai",
       "Aaj kuch naya karte hai dost!", "Wide shot, dheere zoom"],
      ["Chintu apne dost khargosh ke paas jata hai",
       "Chal nadi kinare chalte hai", "Dono ke peeche camera"],
      ["Nadi kinare dono haste hai, suraj doobta hai",
       "Dosti hi sabse bada khazana hai", "Sunset shot, close up"]
    ]},
  { naam:"Gaon Ki Kahani", type:"Kahani", lambai:"45 sec",
    icon:"🏡🎬", rang:"#14532d", chhapa:false,
    scene:[
      ["Gaon me subah, murga bolta hai","Uth ja bhai, kaam par jana hai","Wide shot"],
      ["Ladka kheto me kaam karta hai","Mehnat hi pehchan hai","Close up"],
      ["Shaam ko ghar lautta hai","Aaj ka din accha gaya","Sunset shot"]
    ]},
  { naam:"5 Minute Nashta", type:"Padhai", lambai:"1 min",
    icon:"🍳🎬", rang:"#7c2d12", chhapa:false,
    scene:[
      ["Kitchen me sabzi kati hai","Aaj healthy nashta banega","Upar se shot"],
      ["Tawa par sabzi pakti hai","Halki aanch par rakho","Close up"],
      ["Thali taiyaar hai","Lo, nashta ready hai","Final shot"]
    ]}
];
let communityScript = JSON.parse(localStorage.getItem("scriptCommunity") || "null") || [
  { naam:"Gaon Ka Ek Din", bananeWala:"Rahul Kumar", type:"Kahani",
    icon:"🏡🌅", rang:"#312e81", pasand:248, pasandKiya:false,
    samay:"2 ghante pehle",
    baat:"Ek ladke ki subah se shaam tak ki chhoti si kahani, pyaar aur mehnat bhari.",
    scene:scripts[1].scene,
    comment:[["Aman Verma","Scene 3 ka dialogue bahut natural hai"]] },
  { naam:"Hostel Wali Comedy", bananeWala:"Priya Sharma", type:"Comedy",
    icon:"😂🍛", rang:"#831843", pasand:186, pasandKiya:false,
    samay:"5 ghante pehle",
    baat:"Room No. 204 ki masti, canteen ka khana aur ek funny ulta plan!",
    scene:[
      ["Hostel room me dost baithe hai","Aaj canteen me kya hai?","Wide shot"],
      ["Ek dost ulta plan banata hai","Sun, mera plan sun","Close up"],
      ["Sab hasne lagte hai","Ye plan toh ulta pad gaya","Group shot"]
    ],
    comment:[] },
  { naam:"Padhai Motivation", bananeWala:"Neha Singh", type:"Padhai",
    icon:"📚🔥", rang:"#14532d", pasand:132, pasandKiya:false,
    samay:"1 din pehle",
    baat:"Exam se pehle padhne ki taakat wali script.",
    scene:[
      ["Ladki table par baithi hai","Aaj se roz padhungi","Close up"],
      ["Ghadi 5 baje dikhati hai","Subah ka time sabse accha","Clock shot"],
      ["Result me first aati hai","Mehnat rang laayi","Khushi wala shot"]
    ],
    comment:[] }
];
let abhiScript = 0, communityWali = false;
let chuna = { type:"Kahani", lambai:"30 sec", awaaz:"Ladka" };
let communityKism = "Sab", khulaComment = 0;

const saveScripts = () =>
  localStorage.setItem("meriScript", JSON.stringify(scripts));
const saveCommunity = () =>
  localStorage.setItem("scriptCommunity", JSON.stringify(communityScript));
const chip = (group, naam) => `
  <button onclick="scriptChuno('${group}','${naam}')"
    style="flex:1;padding:15px 6px;border-radius:17px;color:#fff;
      font-weight:bold;border:1px solid #4c3a8a;
      background:${chuna[group] === naam
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
    ${naam}</button>`;
const pankti = (naam, group, list) => `
  <div style="display:flex;justify-content:space-between;margin:16px 0 9px">
    <b style="font-size:19px">${naam}</b>
    <span style="color:#9a9ac2;font-size:13px">Chunein</span>
  </div>
  <div style="display:flex;gap:9px">
    ${list.map(x => chip(group, x)).join("")}
  </div>`;

function thumb(s, unchai = 150){
  return `
    <div style="height:${unchai}px;border-radius:18px;display:grid;
         place-items:center;font-size:66px;position:relative;
         background:radial-gradient(circle at 50% 35%,#7c3aed,${s.rang} 74%)">
      ${s.icon}
      <span style="position:absolute;left:10px;bottom:10px;padding:5px 10px;
        border-radius:9px;background:rgba(0,0,0,.65);font-size:13px">
        🎬 ${s.scene.length} Scenes</span>
    </div>`;
}

window.openVideo = () => {
  kholoPanel("Video Script AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#dc2626,#7f1d1d)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;background:#fff">🎬</span>
        <div>
          <b style="font-size:25px">Video Script AI</b>
          <span style="display:block;opacity:.95;font-size:14px">
            Script · Scene · Storyboard</span>
        </div>
        <span style="font-size:40px;margin-left:auto">🔔</span>
      </div>
      <div id="videoBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Scene","🎞️"],["Meri","📁"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="vidfoot-${n}" onclick="videoFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  videoFooter("Home");
};

window.scriptChuno = (group, naam) => {
  chuna[group] = naam;
  videoFooter("Banao");
};

window.videoFooter = n => {
  ["Home","Banao","Scene","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("vidfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("videoBeech");
  const s = communityWali ? communityScript[abhiScript] : scripts[abhiScript];

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#dc2626,#6d28d9)">
      <b style="font-size:32px">Idea likho,<br>
        <span style="color:#fde047">scene banao</span></b>
      <p>Chhoti video ki poori script minute me.</p>
      <span style="font-size:80px;float:right">🐼🎬</span>
      <button onclick="videoFooter('Banao')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Script Banao →</button>
    </div>
    <b style="display:block;font-size:21px;margin:18px 0 11px">Type Chunein</b>
    <div style="display:flex;gap:9px;overflow:auto">
      ${["Kahani","Comedy","Padhai","Product"].map(t => `
        <button onclick="chuna.type='${t}';videoFooter('Banao')"
          style="padding:14px 19px;border-radius:999px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;white-space:nowrap;
            background:${chuna.type === t
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${t}</button>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">
      Featured Storyboard</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px">
      ${scripts[0].scene.map((sc,i) => `
        <div>${thumb(scripts[0], 110)}
          <b style="display:block;margin-top:7px">Scene ${i + 1}</b>
          <span style="color:#9a9ac2;font-size:12px">
            ${sc[0].slice(0,28)}...</span></div>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 6px">Meri Script</b>
    ${scripts.map((x,i) => scriptPankti(x,i)).join("")}`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#dc2626,#6d28d9)">
      <b style="font-size:32px">Video Script AI</b>
      <p style="margin:5px 0">Apna idea likho, scene taiyaar</p>
      <span style="font-size:66px;float:right">🎬</span>
    </div>
    <b style="display:block;font-size:20px;margin:17px 0 9px">
      ✦ Video kis par hai</b>
    <textarea id="scriptIdea" maxlength="200" style="min-height:115px"
      placeholder="Jaise ek panda aur uske dost ki kahani"></textarea>
    <p style="color:#9a9ac2">Try karein:</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${["Panda dost kahani","Hostel comedy","Padhai motivation"].map(m => `
        <button onclick="document.getElementById('scriptIdea').value='${m}'"
          style="padding:12px 16px;border-radius:999px;background:#17172b;
                 border:1px solid #33335c;color:#fff">${m}</button>`).join("")}
    </div>
    ${pankti("🎬 Type","type",["Kahani","Comedy","Padhai"])}
    ${pankti("🕐 Lambai","lambai",["30 sec","1 min","2 min"])}
    ${pankti("🎤 Awaaz","awaaz",["Ladka","Ladki"])}
    <button class="bigBtn gold" style="margin-top:18px"
      onclick="scriptBanao()">🎬 Script Banao →</button>
    <div id="scriptHalat"></div>`;

  if(n === "Scene") box.innerHTML = `
    <b style="font-size:23px">${s.naam}</b>
    <p style="color:#9a9ac2">${s.type} · ${s.lambai || ""} ·
      ${s.scene.length} Scene</p>
    ${s.scene.map((sc,i) => `
      <div style="padding:14px;margin:13px 0;border-radius:21px;background:#12122a;
           border:1px solid #33335c">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="padding:8px 14px;border-radius:999px;background:#6d28d9;
            font-weight:bold">Scene ${i + 1}</span>
          <span style="color:#9a9ac2">0:${String(i * 10).padStart(2,"0")}</span>
        </div>
        <div style="margin-top:12px">${thumb(s, 175)}</div>
        <p style="line-height:1.65"><b>🎥 Dikhana:</b> ${sc[0]}</p>
        <p style="line-height:1.65"><b>💬 Bolna:</b> "${sc[1]}"</p>
        <p style="color:#9a9ac2"><b>📷 Camera:</b> ${sc[2]}</p>
      </div>`).join("")}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px">
      <button class="bigBtn" onclick="scriptSuno()">🔊 Awaaz Suno</button>
      <button class="bigBtn ghost" onclick="aglaScene()">+ Agla Scene</button>
      <button class="bigBtn ghost" onclick="scriptCopy()">Copy Script</button>
    </div>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div><b style="font-size:24px">Meri Scripts</b>
        <p style="color:#9a9ac2;margin:3px 0">
          Apni saved video scripts yahan dekhen</p></div>
      <span style="padding:11px 16px;border-radius:14px;background:#17172b;
        border:1px solid #33335c">Sabhi ▾</span>
    </div>
    <input placeholder="Script search karein..." style="margin:13px 0"
      oninput="scriptKhojo(this.value)">
    <div id="scriptList">
      ${scripts.map((x,i) => scriptCard(x,i)).join("")}
    </div>`;

  if(n === "Community"){
    const list = communityScript.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.type === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:28px">👥 Community</b>
          <p style="color:#9a9ac2;margin:3px 0">
            Dusron ki scripts dekho, Scene Dekho aur apni kahani share karo.</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="videoFooter('Meri')">+ Apni Script Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Kahani","Comedy","Padhai"].map(t => `
          <button onclick="communityKism='${t}';videoFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          ${x.bananeWala === "Tum" ? `
            <span style="padding:7px 13px;border-radius:999px;background:#f59e0b;
              color:#111;font-size:12px;font-weight:bold">★ Meri Script</span>` : ""}
          <div style="display:flex;gap:14px;margin-top:11px">
            <div style="width:40%">${thumb(x, 145)}</div>
            <div style="flex:1">
              <b style="font-size:19px">${x.naam}</b>
              <span style="padding:5px 11px;border-radius:9px;background:#6d28d9;
                font-size:12px">${x.type}</span><br>
              <span style="color:#c084fc">${x.bananeWala} ne banayi</span>
              <span style="color:#9a9ac2;font-size:13px"> · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px">${x.baat}</p>
            </div>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="width:auto;padding:12px 22px"
              onclick="communitySceneDekho(${x.asli})">▶ Scene Dekho</button>
            <button onclick="scriptPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="scriptCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="scriptBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="scriptcomment-${x.asli}">
            ${khulaComment === x.asli ? scriptCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼🎬</span>
      <div><b style="font-size:22px">Khiladi ✓</b><br>
        <span style="color:#9a9ac2">scripts ${scripts.length}</span><br>
        <span style="padding:6px 12px;border-radius:999px;background:#312e81;
          font-size:13px">👑 PRO Plan</span></div>
    </div>
    <p style="color:#8ab4ff;letter-spacing:3px;margin:19px 0 8px">MENU</p>
    ${[["💬","Caption Banao","Video ke liye caption likhein","captionBanao()"],
       ["#","Hashtag Banao","Viral hashtags generate karein","hashtagBanao()"],
       ["🖼️","Thumbnail Idea","Click-worthy thumbnail ke ideas","thumbnailIdea()"],
       ["⚙️","Setting","App settings aur preferences",
        "alert('Setting baad me aayegi')"],
       ["☁️","Firebase Save","Scripts cloud par save karein",
        "alert('Firebase last me lagega bhai')"]]
      .map(([i,t,b,f]) => `
      <button onclick="${f}" style="display:flex;align-items:center;gap:14px;
        width:100%;text-align:left;padding:16px;margin:9px 0;border-radius:20px;
        background:#12122a;border:1px solid #33335c;color:#fff">
        <span style="width:54px;height:54px;border-radius:16px;display:grid;
          place-items:center;font-size:27px;background:#312e81">${i}</span>
        <span style="flex:1"><b style="font-size:19px">${t}</b><br>
          <span style="color:#8ab4ff;font-size:13px">${b}</span></span>
        <b>›</b>
      </button>`).join("")}
    <div style="padding:18px;border-radius:21px;
         background:linear-gradient(145deg,#312e81,#11112b)">
      <b>✦ AI se naye scripts banayein</b>
      <p style="color:#8ab4ff">Abhi try karein →</p>
      <button class="bigBtn" style="width:auto;padding:12px 20px"
        onclick="videoFooter('Banao')">Try Now</button>
    </div>
    <div id="videoMenuAndar"></div>`;
};

function scriptPankti(x, i){
  return `
    <div style="display:flex;gap:13px;align-items:center;padding:12px;margin:10px 0;
         border-radius:19px;background:#12122a;border:1px solid #33335c">
      <div style="width:92px">${thumb(x, 64)}</div>
      <div style="flex:1"><b>${x.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${x.type} · ${x.lambai} · ${x.scene.length} Scene</span></div>
      <button class="bigBtn" style="width:auto;padding:11px 17px"
        onclick="sceneDekho(${i})">▶</button>
    </div>`;
}
function scriptCard(x, i){
  return `
    <div style="padding:14px;margin:13px 0;border-radius:21px;background:#12122a;
         border:1px solid #33335c">
      <div style="display:flex;gap:14px">
        <div style="width:42%">${thumb(x, 140)}</div>
        <div style="flex:1">
          <b style="font-size:19px">${x.naam}</b><br>
          <span style="padding:6px 12px;border-radius:9px;background:#312e81;
            font-size:12px">🎬 ${x.type}</span>
          <span style="color:#9a9ac2;font-size:13px"> 🕐 ${x.lambai}</span>
          <p style="color:#9a9ac2">${x.scene.length} Scenes</p>
        </div>
      </div>
      <div style="display:flex;gap:9px;margin-top:13px">
        <button class="bigBtn" onclick="sceneDekho(${i})">👁 Scene Dekho</button>
        <button class="bigBtn ghost"
          onclick="communityScriptDaalo(${i})">
          ${x.chhapa ? "✓ Community" : "Community"}</button>
        <button class="bigBtn ghost" onclick="scriptBaanto()">Share</button>
      </div>
    </div>`;
}
window.scriptKhojo = baat => {
  document.getElementById("scriptList").innerHTML =
    scripts.map((x,i) => ({x,i}))
      .filter(({x}) => x.naam.toLowerCase().includes(baat.toLowerCase()))
      .map(({x,i}) => scriptCard(x,i)).join("");
};

window.scriptBanao = async () => {
  const idea = document.getElementById("scriptIdea").value.trim();
  if(!idea) return alert("Idea likho brother");
  document.getElementById("scriptHalat").innerHTML =
    "<p>Script ban rahi hai brother, ruk...</p>";
  let jawab;
  try{
    jawab = await askAI(
      idea + " par " + chuna.type + " video script banao, " +
      chuna.lambai + " ki. Pehli line title. Phir 4 scene, " +
      "har scene is tarah: SCENE: dikhana | bolna | camera");
  }catch(e){
    jawab = idea + "\nSCENE: Shuruaat dikhao | Namaste doston | Wide shot" +
      "\nSCENE: Beech ki baat | Ab asli maza aayega | Close up" +
      "\nSCENE: Aakhir | Milte hai agli video me | Sunset shot";
  }
  const hisse = jawab.split(/SCENE:/i);
  const naam = hisse[0].split("\n")[0].replace(/[*#]/g,"").trim() || idea;
  const scene = hisse.slice(1).map(h => {
    const p = h.split("|").map(x => x.trim());
    return [p[0] || "Scene dikhao", p[1] || "Bolna yaha hai",
            p[2] || "Wide shot"];
  });
  scripts.unshift({
    naam, type:chuna.type, lambai:chuna.lambai, icon:"🐼🎬",
    rang:"#312e81", chhapa:false,
    scene:scene.length ? scene : scripts[0].scene
  });
  communityWali = false;
  abhiScript = 0;
  saveScripts();
  videoFooter("Scene");
};

window.sceneDekho = i => {
  communityWali = false;
  abhiScript = i;
  videoFooter("Scene");
};
window.communitySceneDekho = i => {
  communityWali = true;
  abhiScript = i;
  videoFooter("Scene");
};
window.scriptSuno = () => {
  const s = communityWali ? communityScript[abhiScript] : scripts[abhiScript];
  speechSynthesis.cancel();
  s.scene.forEach(sc => {
    const bol = new SpeechSynthesisUtterance(sc[1]);
    bol.lang = "hi-IN"; bol.rate = .92;
    bol.pitch = chuna.awaaz === "Ladki" ? 1.35 : .95;
    speechSynthesis.speak(bol);
  });
};
window.aglaScene = async () => {
  const s = communityWali ? communityScript[abhiScript] : scripts[abhiScript];
  alert("Agla scene ban raha hai brother");
  try{
    const jawab = await askAI(
      s.naam + " ka agla scene do is tarah: dikhana | bolna | camera. " +
      "Pichla scene: " + s.scene[s.scene.length - 1].join(" | "));
    const p = jawab.split("|").map(x => x.trim());
    s.scene.push([p[0], p[1] || "Aage badho", p[2] || "Wide shot"]);
  }catch(e){
    s.scene.push(["Naya mod aata hai","Ab kya hoga?","Close up"]);
  }
  if(!communityWali) saveScripts(); else saveCommunity();
  videoFooter("Scene");
};
window.scriptCopy = async () => {
  const s = communityWali ? communityScript[abhiScript] : scripts[abhiScript];
  const text = s.naam + "\n\n" + s.scene.map((sc,i) =>
    "Scene " + (i + 1) + "\nDikhana: " + sc[0] +
    "\nBolna: " + sc[1] + "\nCamera: " + sc[2]).join("\n\n");
  await navigator.clipboard?.writeText(text);
  alert("Script copy ho gayi brother.");
};

async function menuAI(baat){
  const box = document.getElementById("videoMenuAndar");
  box.innerHTML = "<p>Ban raha hai brother...</p>";
  try{
    const jawab = await askAI(baat + " Script: " + scripts[abhiScript].naam);
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.75">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
}
window.captionBanao = () => menuAI("Is video ke liye 3 caption Hindi me do.");
window.hashtagBanao = () => menuAI("Is video ke liye 15 viral hashtag do.");
window.thumbnailIdea = () => menuAI("Is video ke thumbnail ke 3 idea do, kya likha ho aur kya dikhe.");

window.communityScriptDaalo = i => {
  const s = scripts[i];
  if(s.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return videoFooter("Community");
  }
  s.chhapa = true;
  communityScript.unshift({
    naam:s.naam, bananeWala:"Tum", type:s.type, icon:s.icon, rang:s.rang,
    pasand:0, pasandKiya:false, samay:"Abhi abhi",
    baat:"Meri banayi script", scene:s.scene, comment:[]
  });
  saveScripts(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Script Community me chali gayi brother.");
  videoFooter("Community");
};
window.scriptPasand = i => {
  const x = communityScript[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  videoFooter("Community");
};
function scriptCommentHtml(x){
  const i = communityScript.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#7f1d1d">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="scriptcommentIn-${i}" placeholder="Comment likho..."
          style="flex:1">
        <button onclick="scriptCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#dc2626,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.scriptCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  videoFooter("Community");
};
window.scriptCommentBhejo = i => {
  const input = document.getElementById("scriptcommentIn-" + i);
  if(!input.value.trim()) return;
  communityScript[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  videoFooter("Community");
};
window.scriptBaanto = async () => {
  const s = communityWali ? communityScript[abhiScript] : scripts[abhiScript];
  const baat = "Meri video script: " + s.naam;
  if(navigator.share) navigator.share({ title:s.naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
window.stopVideo = () => speechSynthesis.cancel();
import { askAI } from "./brain-link.js";

const AWAAZ = {
  "Panda":     { icon:"🐼🎧", pitch:1.15, raftaar:.95, baat:"Dostana · Mazedaar" },
  "Ladka":     { icon:"🧑🎧", pitch:.95,  raftaar:1,   baat:"Urjaavaan · Saaf" },
  "Ladki":     { icon:"👧🎧", pitch:1.35, raftaar:.95, baat:"Meethi · Narm" },
  "Baccha":    { icon:"🧒🎧", pitch:1.7,  raftaar:1.05,baat:"Pyaara · Masoom" },
  "Robot":     { icon:"🤖",   pitch:.6,   raftaar:.9,  baat:"Takneeki · Sateek" },
  "Buzurg":    { icon:"👴🎧", pitch:.75,  raftaar:.85, baat:"Shant · Anubhavi" },
  "Kathavachak":{ icon:"🎙️", pitch:.85,  raftaar:.9,  baat:"Gehri · Kahani ke liye" }
};
let notes = JSON.parse(localStorage.getItem("meriAwaaz") || "null") || [
  { naam:"Mera Gaon Nibandh", awaaz:"Ladki", lambai:"0:42", samay:"Aaj, 10:12",
    kism:"Kahani", chhapa:false,
    text:"Mera gaon bahut sundar hai. Waha hare bhare khet hai aur saaf hawa hai." },
  { naam:"Kahani - Chalaak Khargosh", awaaz:"Ladka", lambai:"1:15",
    samay:"Kal, 08:40", kism:"Kahani", chhapa:false,
    text:"Ek chalaak khargosh tha. Usne sher ko bewakoof bana diya." },
  { naam:"Prernadayak Vichaar", awaaz:"Buzurg", lambai:"0:58",
    samay:"Kal, 19:22", kism:"Shayari", chhapa:false,
    text:"Haar mat maano, gir ke uthna hi zindagi hai." }
];
let communityAwaaz = JSON.parse(localStorage.getItem("awaazCommunity") || "null") || [
  { bananeWala:"Priya Sharma", kism:"Kahani", samay:"2 min pehle",
    naam:"Maa ki Woh Aakhri Kahani", lambai:"1:24", awaaz:"Ladki",
    text:"Aaj bhi jab shaam dhalti hai, maa ki awaaz kaanon mein goonjti hai. Ek chhoti si kahani, jo dil ko chhoo jayegi.",
    pasand:248, pasandKiya:false,
    comment:[["Rahul Verma","Bahut hi khoobsurat awaaz hai Priya! Dil tak pahunchi."]] },
  { bananeWala:"Aman Khan", kism:"Shayari", samay:"18 min pehle",
    naam:"Teri Yaad Mein", lambai:"0:58", awaaz:"Ladka",
    text:"Teri yaad aaye to raat aur bhi hasin lagti hai, har lafz mein bas tera hi naam lagta hai.",
    pasand:512, pasandKiya:false, comment:[] },
  { bananeWala:"Vikram Singh", kism:"Hansi", samay:"1 ghante pehle",
    naam:"Hostel Ka Woh Din", lambai:"2:03", awaaz:"Ladka",
    text:"Yaar woh mess ka khana aur humari mastiyan. Has has ke pet dukh gaya tha us din!",
    pasand:1200, pasandKiya:false, comment:[] }
];
let chuniAwaaz = "Panda", bhasha = "Hindi";
let abhiText = "Namaste doston, main Panda hu. Aaj hum ek pyaari si kahani sunenge.";
let raftaar = 1, unchai = 1, bajRaha = false;
let communityKism = "Sab", khulaComment = 0;

const saveNotes = () => localStorage.setItem("meriAwaaz", JSON.stringify(notes));
const saveCommunity = () =>
  localStorage.setItem("awaazCommunity", JSON.stringify(communityAwaaz));

window.openVoice = () => {
  kholoPanel("Awaaz AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#4c1d95,#1e3a8a)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:30px;
          background:linear-gradient(145deg,#7c3aed,#2563eb)">〰️</span>
        <div>
          <b style="font-size:27px">Awaaz <span style="color:#38bdf8">AI</span></b>
          <span style="display:block;opacity:.95;font-size:14px">
            Apni awaaz, har kahani</span>
        </div>
        <span style="font-size:44px;margin-left:auto">🔔 🐼</span>
      </div>
      <div id="voiceBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Bolo","🎤"],["Awaaz","〰️"],["Meri","👤"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="voicefoot-${n}" onclick="voiceFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  voiceFooter("Home");
};

function wave(rang = "#a855f7"){
  return `
    <div style="display:flex;align-items:center;gap:3px;height:42px">
      ${[12,24,38,20,32,42,18,30,40,22,34,16,28,38,20,26,36,14,30,22]
        .map(h => `<div style="width:4px;height:${h}px;border-radius:99px;
          background:linear-gradient(${rang},#38bdf8)"></div>`).join("")}
    </div>`;
}

window.voiceFooter = n => {
  ["Home","Bolo","Awaaz","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("voicefoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("voiceBeech");

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#6d28d9,#1e3a8a)">
      <b style="font-size:38px">Awaaz <span style="color:#38bdf8">AI</span></b>
      <h2 style="margin:9px 0 4px">Likho, awaaz suno</h2>
      <p>Text ko Natural awaaz mein badlen</p>
      <span style="font-size:84px;float:right">🐼🎧🎤</span>
      <button onclick="voiceFooter('Bolo')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        ▶ Abhi Shuru Karein</button>
    </div>
    <p style="text-align:center;color:#9a9ac2;margin:19px 0 9px">
      Bolne ke liye dabayein</p>
    <div style="display:flex;align-items:center;justify-content:center;gap:14px">
      ${wave()}
      <button onclick="awaazRecord()" style="width:118px;height:118px;flex:none;
        border-radius:50%;border:5px solid #a855f7;background:#11112b;
        font-size:52px">🎤</button>
      ${wave("#38bdf8")}
    </div>
    <p style="text-align:center;color:#9a9ac2">
      Text likhein ya audio record karein</p>
    <div style="display:flex;gap:9px">
      <input id="homeText" placeholder="Apna text yahan likhein..."
        style="flex:1">
      <button onclick="homeSeSunao()" style="width:56px;height:56px;
        border-radius:17px;border:1px solid #4c3a8a;background:#17172b;
        font-size:24px">🎤</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:19px 0 11px">Awaaz Chunein</b>
      <button onclick="voiceFooter('Awaaz')" style="background:none;border:none;
        color:#c084fc;font-weight:bold">Sabhi Dekhein ›</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
      ${Object.keys(AWAAZ).slice(0,4).map(a => awaazCard(a)).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:19px 0 6px">Haal Ki Voice Notes</b>
      <button onclick="voiceFooter('Meri')" style="background:none;border:none;
        color:#c084fc;font-weight:bold">Sabhi Dekhein ›</button>
    </div>
    ${notes.map((x,i) => notePankti(x,i)).join("")}`;

  if(n === "Bolo") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#6d28d9,#1e3a8a)">
      <b style="font-size:32px">Bolo 🎤</b>
      <p style="margin:5px 0">Likho, awaaz suno</p>
      <span style="font-size:64px;float:right">🐼🎧</span>
    </div>
    <textarea id="boloText" maxlength="600" style="min-height:135px;margin-top:15px"
      placeholder="Yaha likho jo sunana hai..."
      oninput="abhiText=this.value">${abhiText}</textarea>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:11px">
      ${["Namaste doston","Ek kahani sunata hu","Aaj ka din accha hai"].map(m => `
        <button onclick="abhiText='${m}';voiceFooter('Bolo')"
          style="padding:12px 16px;border-radius:999px;background:#17172b;
                 border:1px solid #4c3a8a;color:#fff">${m}</button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;
         margin-top:17px">
      <b>Awaaz: <span style="color:#c084fc">${chuniAwaaz}</span></b>
      <button onclick="voiceFooter('Awaaz')" style="background:none;border:none;
        color:#38bdf8;font-weight:bold">Badlo ›</button>
    </div>
    <p style="margin:15px 0 5px">Raftaar <b style="float:right">${raftaar}x</b></p>
    <input type="range" min="0.5" max="1.8" step="0.1" value="${raftaar}"
      oninput="raftaar=parseFloat(this.value)">
    <p style="margin:15px 0 5px">Unchai <b style="float:right">${unchai}x</b></p>
    <input type="range" min="0.5" max="1.8" step="0.1" value="${unchai}"
      oninput="unchai=parseFloat(this.value)">
    <div style="display:flex;justify-content:center;margin:18px 0">
      ${wave()}
    </div>
    <button class="bigBtn gold" onclick="awaazSunao()">
      ${bajRaha ? "❚❚ Roko" : "▶ Awaaz Sunao"}</button>
    <button class="bigBtn" onclick="noteSave()">Save Karo</button>`;

  if(n === "Awaaz") box.innerHTML = `
    <div style="padding:21px;border-radius:23px;
         background:linear-gradient(145deg,#6d28d9,#1e3a8a)">
      <b style="font-size:34px">Awaaz AI ✦</b>
      <h2 style="margin:9px 0 4px">Apni pasand ki awaaz chunein</h2>
      <p style="margin:0">Kahaniyan, chat aur bahut kuch sunein</p>
      <span style="float:right">${wave()}</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div><b style="font-size:24px">Awaaz Chunein</b>
        <p style="color:#9a9ac2;margin:3px 0">6+ awaazein · Namuna sunein</p></div>
      <span style="color:#c084fc;font-weight:bold">Sabhi Dekhein ›</span>
    </div>
    <div style="display:flex;gap:10px;margin:13px 0">
      ${["Hindi","English"].map(b => `
        <button onclick="bhasha='${b}';voiceFooter('Awaaz')"
          style="flex:1;padding:16px;border-radius:999px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;font-size:18px;
            background:${bhasha === b
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          🌐 ${b}</button>`).join("")}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${Object.keys(AWAAZ).map(a => `
        <div style="padding:16px;border-radius:21px;background:#12122a;
             border:${chuniAwaaz === a
               ? "3px solid #a855f7" : "1px solid #33335c"}">
          ${chuniAwaaz === a ? `
            <span style="float:right;padding:6px 12px;border-radius:999px;
              background:#6d28d9;font-size:12px">Chuni hui</span>` : ""}
          <div style="font-size:62px">${AWAAZ[a].icon}</div>
          <b style="font-size:20px">${a}</b><br>
          <span style="color:#9a9ac2;font-size:13px">${AWAAZ[a].baat}</span>
          <button onclick="awaazNamuna('${a}')" style="float:right;width:54px;
            height:54px;border-radius:50%;border:none;color:#fff;font-size:21px;
            background:linear-gradient(145deg,#a855f7,#6d28d9)">▶</button>
        </div>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:16px"
      onclick="voiceFooter('Bolo')">Is Awaaz Me Bolo →</button>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div><b style="font-size:29px">मेरी</b>
        <p style="color:#9a9ac2;margin:3px 0">Meri Awaaz</p></div>
      <span style="padding:11px 16px;border-radius:14px;background:#17172b;
        border:1px solid #33335c">${notes.length} notes</span>
    </div>
    <input placeholder="Voice note khojo..." style="margin:13px 0"
      oninput="noteKhojo(this.value)">
    <div id="noteList">
      ${notes.map((x,i) => `
        <div style="padding:15px;margin:12px 0;border-radius:21px;background:#12122a;
             border:1px solid #33335c">
          <div style="display:flex;gap:13px;align-items:center">
            <button onclick="noteSunao(${i})" style="width:60px;height:60px;
              flex:none;border-radius:50%;border:none;color:#fff;font-size:24px;
              background:linear-gradient(145deg,#a855f7,#2563eb)">▶</button>
            <div style="flex:1"><b style="font-size:18px">${x.naam}</b><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.awaaz} · ${x.lambai} · ${x.samay}</span></div>
            ${wave()}
          </div>
          <p style="color:#b9b9d6">${x.text.slice(0,90)}...</p>
          <div style="display:flex;gap:8px">
            <button class="bigBtn" onclick="noteSunao(${i})">▶ Suno</button>
            <button class="bigBtn ghost"
              onclick="communityAwaazDaalo(${i})">
              ${x.chhapa ? "✓ Community" : "Community"}</button>
            <button class="bigBtn ghost" onclick="noteHatao(${i})">Hatao</button>
          </div>
        </div>`).join("")}
    </div>`;

  if(n === "Community"){
    const list = communityAwaaz.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:30px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">Sabki awaazen, sabke liye</p></div>
        <button class="bigBtn gold" style="width:auto;padding:13px 17px"
          onclick="voiceFooter('Meri')">🎤 Apni Awaaz Daalo +</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${[["Sab","👥"],["Kahani","📖"],["Shayari","🪶"],["Hansi","😂"]]
          .map(([t,i]) => `
          <button onclick="communityKism='${t}';voiceFooter('Community')"
            style="padding:13px 19px;border-radius:999px;color:#fff;
              font-weight:bold;border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${i} ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:16px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          ${x.bananeWala === "Tum" ? `
            <span style="padding:8px 14px;border-radius:999px;background:#713f12;
              color:#fde047;font-weight:bold">👑 Meri Awaaz</span>` : ""}
          <div style="display:flex;gap:11px;align-items:center;margin-top:11px">
            <span style="width:52px;height:52px;border-radius:50%;display:grid;
              place-items:center;font-size:29px;background:#312e81">
              ${x.bananeWala === "Tum" ? "🐼" : "🧑"}</span>
            <div><b>${x.bananeWala} ✓</b><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.samay} · ${x.kism}</span></div>
          </div>
          <h3>${x.naam}</h3>
          <div style="display:flex;align-items:center;gap:13px">
            <button onclick="communitySunao(${x.asli})" style="width:60px;
              height:60px;flex:none;border-radius:50%;border:none;color:#fff;
              font-size:24px;
              background:linear-gradient(145deg,#a855f7,#6d28d9)">▶</button>
            ${wave()}
            <span style="margin-left:auto">${x.lambai}</span>
          </div>
          <p style="color:#b9b9d6;line-height:1.65">${x.text}</p>
          <div style="display:flex;gap:17px;align-items:center">
            <button onclick="awaazPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="awaazCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="awaazBaanto(${x.asli})" style="background:none;
              border:none;color:#fff;margin-left:auto">➦ Share</button>
          </div>
          <div id="awaazcomment-${x.asli}">
            ${khulaComment === x.asli ? awaazCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼🎧</span>
      <div><b style="font-size:22px">Khiladi</b><br>
        <span style="color:#9a9ac2">
          ${notes.length} voice note · Awaaz ${chuniAwaaz}</span></div>
    </div>
    <p style="margin:17px 0 5px">Raftaar <b style="float:right">${raftaar}x</b></p>
    <input type="range" min="0.5" max="1.8" step="0.1" value="${raftaar}"
      oninput="raftaar=parseFloat(this.value)">
    <p style="margin:15px 0 5px">Unchai <b style="float:right">${unchai}x</b></p>
    <input type="range" min="0.5" max="1.8" step="0.1" value="${unchai}"
      oninput="unchai=parseFloat(this.value)">
    ${[["Ringtone Banao","ringtoneBanao()"],
       ["Shayari Sunao","shayariSunao()"],
       ["Awaaz Badlo","voiceFooter('Awaaz')"],
       ["Bhasha: " + bhasha,"bhashaBadlo()"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}
    <div id="voiceMenuAndar"></div>`;
};

function awaazCard(a){
  return `
    <button onclick="awaazNamuna('${a}')" style="padding:17px 5px;
      border-radius:20px;color:#fff;background:#12122a;
      border:${chuniAwaaz === a ? "3px solid #a855f7" : "1px solid #33335c"}">
      <span style="font-size:46px;display:block">${AWAAZ[a].icon}</span>
      <b style="display:block;margin-top:9px">${a}</b>
      <small style="color:#9a9ac2">${AWAAZ[a].baat}</small>
    </button>`;
}
function notePankti(x, i){
  return `
    <div style="display:flex;gap:13px;align-items:center;padding:14px;margin:10px 0;
         border-radius:19px;background:#12122a;border:1px solid #33335c">
      <button onclick="noteSunao(${i})" style="width:56px;height:56px;flex:none;
        border-radius:50%;border:none;color:#fff;font-size:22px;
        background:linear-gradient(145deg,#a855f7,#2563eb)">▶</button>
      <div style="flex:1"><b>${x.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${x.awaaz} · ${x.lambai} · ${x.samay}</span></div>
      ${wave()}
      <b>⋮</b>
    </div>`;
}
window.noteKhojo = baat => {
  document.getElementById("noteList").innerHTML =
    notes.map((x,i) => ({x,i}))
      .filter(({x}) => x.naam.toLowerCase().includes(baat.toLowerCase()))
      .map(({x,i}) => notePankti(x,i)).join("");
};

function bolo(text, awaaz){
  speechSynthesis.cancel();
  const bol = new SpeechSynthesisUtterance(text);
  bol.lang = bhasha === "English" ? "en-US" : "hi-IN";
  bol.pitch = AWAAZ[awaaz].pitch * unchai;
  bol.rate = AWAAZ[awaaz].raftaar * raftaar;
  bol.onend = () => { bajRaha = false; };
  speechSynthesis.speak(bol);
  bajRaha = true;
}
window.awaazSunao = () => {
  abhiText = document.getElementById("boloText").value.trim();
  if(!abhiText) return alert("Kuch likho brother");
  if(bajRaha){
    speechSynthesis.cancel();
    bajRaha = false;
  } else bolo(abhiText, chuniAwaaz);
  voiceFooter("Bolo");
};
window.homeSeSunao = () => {
  abhiText = document.getElementById("homeText").value.trim() || abhiText;
  voiceFooter("Bolo");
};
window.awaazNamuna = a => {
  chuniAwaaz = a;
  bolo("Namaste doston, main " + a + " hu. Meri awaaz kaisi lagi?", a);
  voiceFooter("Awaaz");
};
window.noteSunao = i => bolo(notes[i].text, notes[i].awaaz);
window.communitySunao = i =>
  bolo(communityAwaaz[i].text, communityAwaaz[i].awaaz);

window.awaazRecord = () => {
  const Pehchan = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!Pehchan) return alert("Is phone me awaaz pehchan nahi hai brother");
  const suno = new Pehchan();
  suno.lang = "hi-IN";
  suno.onresult = e => {
    abhiText = e.results[0][0].transcript;
    voiceFooter("Bolo");
  };
  suno.start();
  alert("Bolo brother, sun raha hu");
};

window.noteSave = () => {
  abhiText = document.getElementById("boloText").value.trim();
  if(!abhiText) return alert("Kuch likho brother");
  notes.unshift({
    naam:abhiText.slice(0,34), awaaz:chuniAwaaz,
    lambai:"0:" + String(Math.max(10, Math.round(abhiText.length / 4)))
      .padStart(2,"0"),
    samay:"Abhi", kism:"Kahani", chhapa:false, text:abhiText
  });
  saveNotes();
  alert("Voice note save ho gaya brother.");
  voiceFooter("Meri");
};
window.noteHatao = i => {
  notes.splice(i, 1);
  saveNotes();
  voiceFooter("Meri");
};
window.ringtoneBanao = () => {
  abhiText = "Phone utha lo dost, koi yaad kar raha hai";
  voiceFooter("Bolo");
};
window.shayariSunao = async () => {
  const box = document.getElementById("voiceMenuAndar");
  box.innerHTML = "<p>Shayari ban rahi hai...</p>";
  try{
    abhiText = await askAI("2 line ki Hindi shayari do, sirf shayari.");
  }catch(e){
    abhiText = "Teri yaad aaye to raat hasin lagti hai, har lafz me tera naam lagta hai.";
  }
  voiceFooter("Bolo");
};
window.bhashaBadlo = () => {
  bhasha = bhasha === "Hindi" ? "English" : "Hindi";
  voiceFooter("Menu");
};

window.communityAwaazDaalo = i => {
  const x = notes[i];
  if(x.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return voiceFooter("Community");
  }
  x.chhapa = true;
  communityAwaaz.unshift({
    bananeWala:"Tum", kism:x.kism, samay:"Abhi abhi",
    naam:x.naam, lambai:x.lambai, awaaz:x.awaaz, text:x.text,
    pasand:0, pasandKiya:false, comment:[]
  });
  saveNotes(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Awaaz Community me chali gayi brother.");
  voiceFooter("Community");
};
window.awaazPasand = i => {
  const x = communityAwaaz[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  voiceFooter("Community");
};
function awaazCommentHtml(x){
  const i = communityAwaaz.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#312e81">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="awaazcommentIn-${i}" placeholder="Jawaab dein..."
          style="flex:1">
        <button onclick="awaazCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.awaazCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  voiceFooter("Community");
};
window.awaazCommentBhejo = i => {
  const input = document.getElementById("awaazcommentIn-" + i);
  if(!input.value.trim()) return;
  communityAwaaz[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  voiceFooter("Community");
};
window.awaazBaanto = async i => {
  const x = communityAwaaz[i];
  const baat = x.naam + "\n" + x.text;
  if(navigator.share) navigator.share({ title:x.naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
window.stopVoice = () => speechSynthesis.cancel();
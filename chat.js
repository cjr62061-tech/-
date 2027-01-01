import { askAI } from "./brain-link.js";

let baatcheet = JSON.parse(localStorage.getItem("brainChat") || "null") || [
  { mera:false, text:"Namaste brother, main Brain AI hu. Kuch bhi puchho." }
];
let savedChat = JSON.parse(localStorage.getItem("brainSaved") || "null") || [
  { naam:"Python mein loop samjhao", kism:"Code", samay:"Aaj, 9:12 AM", icon:"</>" },
  { naam:"Chhota dost ki kahani", kism:"Kahani", samay:"Kal, 8:45 PM", icon:"📖" },
  { naam:"Photo ka background change", kism:"Photo", samay:"Kal, 6:20 PM", icon:"🖼️" },
  { naam:"Mahine ka kharcha hisaab", kism:"Hisaab", samay:"12 May, 11:30 AM", icon:"🧮" }
];
let communitySawal = JSON.parse(localStorage.getItem("brainCommunity") || "null") || [
  { puchhneWala:"Aarav Sharma", kism:"Padhai", samay:"2 min pehle",
    sawal:"Integration by parts ka formula kab aur kaise use karna chahiye? Example ke saath samjha do please",
    jawab:"Integration by parts tab use hota hai jab integrand do functions ka product ho, jaise x sin x. Formula: ∫ u dv = uv − ∫ v du. Pehle u chuno, phir dv.",
    pasand:24, pasandKiya:false,
    comment:[["Priya Singh","Mera bhi yehi doubt tha, thanks"]] },
  { puchhneWala:"Priya Singh", kism:"Code", samay:"1 ghanta pehle",
    sawal:"Python me list aur tuple me kya difference hai? Interview me kaise explain karun?",
    jawab:"List mutable hai, badal sakte ho. Tuple immutable hai, fixed hota hai. List = [1,2,3], Tuple = (1,2,3).",
    pasand:56, pasandKiya:false, comment:[] },
  { puchhneWala:"Rohan Verma", kism:"Kahani", samay:"3 ghante pehle",
    sawal:"Kya tum ek chhoti si moral kahani suna sakte ho discipline par? 150 words me.",
    jawab:"Ek chhota sa gaon tha jahan ek ladka roz subah 5 baje uth kar padhta tha. Ek din usi aadat ne use sabse aage kar diya.",
    pasand:31, pasandKiya:false, comment:[] }
];
let setting = JSON.parse(localStorage.getItem("brainSetting") || "null") ||
  { awaaz:true, bhasha:"Hindi", lambai:"Medium", yaad:false, use:42 };
let communityKism = "Sab", khulaComment = 0, photoSrc = null;

const saveChat = () => localStorage.setItem("brainChat", JSON.stringify(baatcheet));
const saveSaved = () => localStorage.setItem("brainSaved", JSON.stringify(savedChat));
const saveCommunity = () =>
  localStorage.setItem("brainCommunity", JSON.stringify(communitySawal));
const saveSetting = () =>
  localStorage.setItem("brainSetting", JSON.stringify(setting));

window.openChat = () => {
  kholoPanel("Brain AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#1e1b4b,#4c1d95)">
        <span style="width:58px;height:58px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;
          background:linear-gradient(145deg,#6d28d9,#2563eb)">🧠</span>
        <div>
          <b style="font-size:27px">Brain <span style="color:#38bdf8">AI</span></b>
          <span style="display:block;opacity:.9;font-size:14px">
            Kuch bhi puchho</span>
        </div>
        <span style="margin-left:auto;font-size:30px">🔔 🐼</span>
      </div>
      <div id="brainBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Chat","💬"],["Photo","🖼️"],["Meri","👤"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="brainfoot-${n}" onclick="brainFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  brainFooter("Home");
};

window.brainFooter = n => {
  ["Home","Chat","Photo","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("brainfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("brainBeech");

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;position:relative;
         background:radial-gradient(circle at 82% 45%,#4c1d95,#11112b 72%)">
      <span style="padding:8px 14px;border:1px solid #7c3aed;border-radius:999px;
        font-size:13px">✦ AI Assistant</span>
      <h1 style="font-size:38px;margin:16px 0 4px">Namaste! 👋</h1>
      <b style="font-size:23px">Main hoon aapka
        <span style="color:#38bdf8">Brain AI</span></b>
      <p style="color:#c7d2fe">Kuch bhi puchho, main yahan hoon madad ke liye.</p>
      <span style="font-size:92px;float:right">🐼🎧</span>
      <div style="display:flex;gap:9px;margin-top:16px">
        <input id="homeSawal" placeholder="Kuch bhi puchho..." style="flex:1">
        <button onclick="homeSePuchho()" style="width:56px;height:56px;
          border-radius:50%;border:none;color:#fff;font-size:22px;
          background:linear-gradient(145deg,#38bdf8,#a855f7)">➤</button>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:19px 0 11px">Aap kya karna chahenge?</b>
      <span style="color:#c084fc;font-weight:bold">Sab dekho ›</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
      ${[["📖","Padhai","Notes, Sawal, Samjhao","#2563eb","Padhai samjhao"],
         ["📚","Kahani","Kahaniyan, Shayari","#9333ea","Ek kahani sunao"],
         ["</>","Code","Python, Web & More","#16a34a","Code me madad karo"],
         ["🖼️","Photo","Photo samjho, Edit karo","#ea580c","Photo samjhao"],
         ["🧮","Hisaab","Budget, GST, Hisab","#ec4899","Hisaab karo"],
         ["💡","Salah","Life, Career, Tips","#0891b2","Salah do"]]
        .map(([i,t,b,r,s]) => `
        <button onclick="turantPuchho('${s}')" style="padding:18px 10px;
          border-radius:20px;background:#12122a;border:1px solid #33335c;
          color:#fff;text-align:left">
          <span style="width:54px;height:54px;border-radius:16px;display:grid;
            place-items:center;font-size:28px;background:${r}">${i}</span>
          <b style="display:block;margin-top:11px">${t}</b>
          <small style="color:#9a9ac2">${b}</small>
        </button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:19px 0 8px">◷ Recent Chats</b>
      <button onclick="brainFooter('Meri')" style="background:none;border:none;
        color:#c084fc;font-weight:bold">Sab dekho ›</button>
    </div>
    ${savedChat.slice(0,4).map((x,i) => savedPankti(x,i)).join("")}`;

  if(n === "Chat") box.innerHTML = `
    <div style="display:flex;align-items:center;gap:11px;padding-bottom:12px;
         border-bottom:1px solid #ffffff22">
      <span style="font-size:44px">🐼🎧</span>
      <div style="flex:1"><b>Brain AI</b><br>
        <span style="color:#86efac;font-size:13px">● Online hai</span></div>
      <button class="bigBtn ghost" style="width:auto;padding:10px 15px"
        onclick="nayiChat()">+ Nayi Chat</button>
    </div>
    <div id="chatBox" style="height:390px;overflow:auto;padding:14px 2px">
      ${baatcheet.map(bulbul).join("")}
    </div>
    <div style="display:flex;gap:8px;overflow:auto;margin-bottom:11px">
      ${["Aur batao","Example do","Chhota karo","Hindi me samjhao"].map(s => `
        <button onclick="turantPuchho('${s}')"
          style="padding:11px 16px;border-radius:999px;background:#17172b;
                 border:1px solid #4c3a8a;color:#fff;white-space:nowrap">
          ${s}</button>`).join("")}
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <button onclick="brainFooter('Photo')" style="width:50px;height:50px;
        border-radius:50%;border:none;background:#1e293b;font-size:22px">🖼️</button>
      <input id="chatIn" placeholder="Kuch bhi puchho..." style="flex:1"
        onkeydown="if(event.key==='Enter')chatBhejo()">
      <button onclick="awaazSawal()" style="width:50px;height:50px;
        border-radius:50%;border:none;background:#1e293b;font-size:22px">🎤</button>
      <button onclick="chatBhejo()" style="width:56px;height:56px;
        border-radius:50%;border:none;color:#fff;font-size:22px;
        background:linear-gradient(145deg,#38bdf8,#a855f7)">➤</button>
    </div>`;

  if(n === "Photo") box.innerHTML = `
    <b style="font-size:21px">Photo Se Puchho</b>
    <p style="color:#9a9ac2">Photo daalo, Brain samjhayega</p>
    <div style="border-radius:23px;overflow:hidden;background:#12122a;
         border:2px dashed #4c3a8a;text-align:center;padding:18px">
      ${photoSrc ? `<img src="${photoSrc}" style="width:100%;max-height:300px;
        object-fit:cover;border-radius:18px">`
        : `<div style="font-size:92px">🐼🖼️</div>
           <p>Apni photo chuno</p>`}
      <input type="file" accept="image/*" onchange="photoChuni(this)">
    </div>
    <input id="photoSawal" placeholder="Is photo me kya hai?"
      style="margin-top:13px">
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin-top:12px">
      <button class="bigBtn" onclick="photoPuchho('samjhao')">Samjhao</button>
      <button class="bigBtn ghost" onclick="photoPuchho('kahani')">Kahani Banao</button>
      <button class="bigBtn ghost" onclick="photoPuchho('jaadu')">Photo Jaadu</button>
    </div>
    <div id="photoJawab" style="margin-top:14px"></div>`;

  if(n === "Meri") box.innerHTML = `
    <b style="font-size:21px">Meri Baatcheet</b>
    <input placeholder="Chat khojo" style="margin:13px 0"
      oninput="savedKhojo(this.value)">
    <div id="savedList">
      ${savedChat.map((x,i) => savedPankti(x,i)).join("")}
    </div>
    <button class="bigBtn gold" onclick="chatSaveKaro()">
      Abhi Wali Chat Save Karo</button>`;

  if(n === "Community"){
    const list = communitySawal.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:28px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">
            Sawal poochho, jawab seekho, sab saath padho</p></div>
        <button class="bigBtn gold" style="width:auto;padding:13px 16px"
          onclick="sawalDaalo()">+ Sawal Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Padhai","Code","Kahani"].map(k => `
          <button onclick="communityKism='${k}';brainFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:16px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c;position:relative">
          ${x.puchhneWala === "Tum" ? `
            <span style="position:absolute;top:0;right:0;padding:9px 15px;
              border-radius:0 23px 0 17px;background:#6d28d9;
              font-size:13px;font-weight:bold">👤 Mera Sawal</span>` : ""}
          <div style="display:flex;gap:11px;align-items:center">
            <span style="width:52px;height:52px;border-radius:50%;display:grid;
              place-items:center;font-size:29px;background:#312e81">
              ${x.puchhneWala === "Tum" ? "🐼" : "🧑"}</span>
            <div><b>${x.puchhneWala}</b> <span style="color:#9a9ac2">ne puchha</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.samay} · ${x.kism}</span></div>
          </div>
          <p style="font-size:17px;line-height:1.6">${x.sawal}</p>
          <div style="padding:15px;border-radius:18px;background:#171735;
               border:1px solid #4c3a8a">
            <b style="color:#38bdf8">🧠 Brain AI ka Jawab ✦</b>
            <p style="line-height:1.65;margin:8px 0">${x.jawab}</p>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:14px">
            <button class="bigBtn" style="width:auto;padding:12px 20px"
              onclick="jawabChatMe(${x.asli})">Jawab Padho ›</button>
            <button onclick="sawalPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="sawalCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="sawalBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="sawalcomment-${x.asli}">
            ${khulaComment === x.asli ? sawalCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:62px">🐼🎧</span>
      <div><b style="font-size:23px">Khiladi 👑</b><br>
        <span style="padding:6px 12px;border-radius:999px;background:#312e81">
          🏆 Level 7</span>
        <p style="color:#8ab4ff;margin:8px 0">Roz naya seekho, roz aage badho</p>
      </div>
    </div>
    <p style="color:#8ab4ff;letter-spacing:2px;margin:19px 0 8px">SETTINGS</p>
    ${[["🔊","Awaaz me jawab","Jawab sunai bhi dega",
        `<button onclick="settingBadlo('awaaz')" style="width:66px;height:38px;
          border-radius:999px;border:none;color:#fff;
          background:${setting.awaaz ? "#7c3aed" : "#334155"}">
          ${setting.awaaz ? "●—" : "—●"}</button>`],
       ["🌐","Bhasha",setting.bhasha,
        `<button onclick="bhashaBadlo()" style="background:none;border:none;
          color:#fff">${setting.bhasha} ›</button>`],
       ["📄","Jawab Lambai","Chhota / Medium / Bada",
        `<button onclick="lambaiBadlo()" style="background:none;border:none;
          color:#fff">${setting.lambai} ›</button>`],
       ["🧠","Yaad Rakho","Meri pasand yaad rakhe",
        `<button onclick="settingBadlo('yaad')" style="width:66px;height:38px;
          border-radius:999px;border:none;color:#fff;
          background:${setting.yaad ? "#7c3aed" : "#334155"}">
          ${setting.yaad ? "●—" : "—●"}</button>`],
       ["🔥","Firebase Save","Chat history cloud me save karein",
        `<span>›</span>`]]
      .map(([i,t,b,daaye]) => `
      <div style="display:flex;align-items:center;gap:13px;padding:15px;
           border-bottom:1px solid #ffffff18">
        <span style="width:52px;height:52px;border-radius:16px;display:grid;
          place-items:center;font-size:27px;background:#312e81">${i}</span>
        <div style="flex:1"><b>${t}</b><br>
          <span style="color:#8ab4ff;font-size:13px">${b}</span></div>
        ${daaye}
      </div>`).join("")}
    <div style="padding:17px;margin-top:16px;border-radius:21px;background:#12122a;
         border:1px solid #33335c">
      <div style="display:flex;justify-content:space-between">
        <b>📊 Aaj ka Usage</b><b>${setting.use} / 100</b>
      </div>
      <div style="height:11px;background:#333;border-radius:99px;margin:13px 0">
        <div style="height:11px;width:${setting.use}%;border-radius:99px;
             background:linear-gradient(90deg,#38bdf8,#a855f7)"></div>
      </div>
      <span style="color:#9a9ac2">${setting.use} free messages aaj use hue</span>
    </div>`;
  if(n === "Chat"){
    const b = document.getElementById("chatBox");
    if(b) b.scrollTop = b.scrollHeight;
  }
};

function bulbul(m){
  return `
    <div style="display:flex;gap:9px;margin:12px 0;
         justify-content:${m.mera ? "flex-end" : "flex-start"}">
      ${m.mera ? "" : `<span style="width:42px;height:42px;border-radius:50%;
        display:grid;place-items:center;background:#312e81;font-size:25px">🐼</span>`}
      <div style="max-width:78%;padding:14px 16px;line-height:1.65;
           white-space:pre-wrap;
           border-radius:${m.mera ? "20px 20px 5px 20px" : "20px 20px 20px 5px"};
           background:${m.mera
             ? "linear-gradient(145deg,#7c3aed,#6d28d9)" : "#1c1c38"}">
        ${m.text}
        ${m.mera ? `<span style="color:#93c5fd"> ✓✓</span>` : ""}
      </div>
    </div>`;
}
function savedPankti(x, i){
  return `
    <div onclick="savedKholo(${i})" style="display:flex;gap:13px;align-items:center;
         padding:14px;margin:10px 0;border-radius:19px;background:#12122a;
         border:1px solid #33335c;cursor:pointer">
      <span style="width:54px;height:54px;border-radius:50%;display:grid;
        place-items:center;font-weight:bold;background:#312e81">${x.icon}</span>
      <div style="flex:1"><b>${x.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${x.samay} · ${x.kism}</span></div>
      <b>⋮</b>
    </div>`;
}

window.homeSePuchho = () => {
  const sawal = document.getElementById("homeSawal").value.trim();
  if(sawal) turantPuchho(sawal);
};
window.turantPuchho = sawal => {
  brainFooter("Chat");
  document.getElementById("chatIn").value = sawal;
  chatBhejo();
};
window.chatBhejo = async () => {
  const input = document.getElementById("chatIn");
  const sawal = input.value.trim();
  if(!sawal) return;
  baatcheet.push({ mera:true, text:sawal });
  saveChat();
  input.value = "";
  brainFooter("Chat");
  const box = document.getElementById("chatBox");
  box.innerHTML += `<p style="color:#9a9ac2">Brain soch raha hai...</p>`;
  box.scrollTop = box.scrollHeight;
  setting.use = Math.min(100, setting.use + 1);
  saveSetting();
  let jawab;
  try{
    jawab = await askAI(
      "Tum Brain AI ho. " + setting.bhasha + " me jawab do, " +
      setting.lambai + " lambai me. Pichli baat: " +
      baatcheet.slice(-5).map(m => m.text).join(" | ") +
      "\nSawal: " + sawal);
  }catch(e){
    jawab = "Brain se baat nahi hui brother, phir try karo.";
  }
  baatcheet.push({ mera:false, text:jawab });
  saveChat();
  brainFooter("Chat");
  if(setting.awaaz){
    const bol = new SpeechSynthesisUtterance(jawab.slice(0, 500));
    bol.lang = "hi-IN";
    speechSynthesis.speak(bol);
  }
};
window.nayiChat = () => {
  baatcheet = [{ mera:false, text:"Nayi chat shuru brother, kuch bhi puchho." }];
  saveChat();
  brainFooter("Chat");
};
window.awaazSawal = () => {
  const Pehchan = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!Pehchan) return alert("Is phone me awaaz pehchan nahi hai brother");
  const suno = new Pehchan();
  suno.lang = "hi-IN";
  suno.onresult = e => {
    document.getElementById("chatIn").value = e.results[0][0].transcript;
    chatBhejo();
  };
  suno.start();
  alert("Bolo brother, sun raha hu");
};

window.photoChuni = input => {
  const f = input.files[0];
  if(!f) return;
  photoSrc = URL.createObjectURL(f);
  brainFooter("Photo");
};
window.photoPuchho = async kism => {
  if(!photoSrc) return alert("Pehle photo chuno brother");
  const box = document.getElementById("photoJawab");
  box.innerHTML = "<p>Brain photo dekh raha hai...</p>";
  const sawal = document.getElementById("photoSawal").value.trim();
  let jawab;
  try{
    jawab = await askAI(
      "User ne ek photo daali hai. " +
      (kism === "kahani" ? "Us photo par chhoti kahani banao."
       : kism === "jaadu" ? "Photo ko jaadu wala banane ka idea do."
       : "Photo me kya hoga, aam taur par samjhao.") +
      " Sawal: " + sawal);
  }catch(e){
    jawab = "Photo samajhna abhi kamzor hai brother, Brain link me photo wala hissa lagega.";
  }
  box.innerHTML = `
    <div style="padding:16px;border-radius:20px;background:#171735;
         border:1px solid #4c3a8a;line-height:1.7">
      <b style="color:#38bdf8">🧠 Brain AI</b>
      <p>${jawab}</p>
    </div>`;
};

window.savedKholo = i => turantPuchho(savedChat[i].naam);
window.savedKhojo = baat => {
  document.getElementById("savedList").innerHTML =
    savedChat.map((x,i) => ({x,i}))
      .filter(({x}) => x.naam.toLowerCase().includes(baat.toLowerCase()))
      .map(({x,i}) => savedPankti(x,i)).join("");
};
window.chatSaveKaro = () => {
  const pehla = baatcheet.find(m => m.mera);
  savedChat.unshift({
    naam:pehla ? pehla.text.slice(0,42) : "Nayi Baatcheet",
    kism:"Chat", samay:"Abhi", icon:"💬"
  });
  saveSaved();
  alert("Chat save ho gayi brother.");
  brainFooter("Meri");
};

window.sawalDaalo = async () => {
  const sawal = prompt("Apna sawal likho brother");
  if(!sawal) return;
  let jawab;
  try{ jawab = await askAI("Hindi me asaan jawab do: " + sawal); }
  catch(e){ jawab = "Brain jawab dega, thoda rukna padega."; }
  communitySawal.unshift({
    puchhneWala:"Tum", kism:"Padhai", samay:"Abhi abhi",
    sawal, jawab, pasand:0, pasandKiya:false, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  brainFooter("Community");
};
window.jawabChatMe = i => {
  baatcheet.push(
    { mera:true, text:communitySawal[i].sawal },
    { mera:false, text:communitySawal[i].jawab });
  saveChat();
  brainFooter("Chat");
};
window.sawalPasand = i => {
  const x = communitySawal[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  brainFooter("Community");
};
function sawalCommentHtml(x){
  const i = communitySawal.indexOf(x);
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
        <input id="sawalcommentIn-${i}" placeholder="Apna jawab likho..."
          style="flex:1">
        <button onclick="sawalCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.sawalCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  brainFooter("Community");
};
window.sawalCommentBhejo = i => {
  const input = document.getElementById("sawalcommentIn-" + i);
  if(!input.value.trim()) return;
  communitySawal[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  brainFooter("Community");
};
window.sawalBaanto = async () => {
  const baat = "Brain AI Community me sawal dekho";
  if(navigator.share) navigator.share({ title:"Brain AI", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};

window.settingBadlo = k => {
  setting[k] = !setting[k];
  saveSetting();
  brainFooter("Menu");
};
window.bhashaBadlo = () => {
  setting.bhasha = setting.bhasha === "Hindi" ? "Hinglish"
    : setting.bhasha === "Hinglish" ? "English" : "Hindi";
  saveSetting();
  brainFooter("Menu");
};
window.lambaiBadlo = () => {
  setting.lambai = setting.lambai === "Medium" ? "Bada"
    : setting.lambai === "Bada" ? "Chhota" : "Medium";
  saveSetting();
  brainFooter("Menu");
};
window.stopChat = () => speechSynthesis.cancel();
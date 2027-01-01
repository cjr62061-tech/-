import { askAI } from "./brain-link.js";

const LANG_CODE = {
  Hindi:"hi-IN", English:"en-US", Hinglish:"hi-IN",
  French:"fr-FR", Spanish:"es-ES", Marathi:"mr-IN"
};
let mereShabd = JSON.parse(localStorage.getItem("mereShabd") || "null") || [
  { kism:"Roz Ke", asal:"Mujhe Hindi seekhna hai",
    badla:"I want to learn Hindi.", se:"Hindi", me:"English", pasand:true },
  { kism:"Safar", asal:"Nazdeeki railway station kahan hai?",
    badla:"Where is the nearest railway station?",
    se:"Hindi", me:"English", pasand:true },
  { kism:"Khana", asal:"Kripya shakahari khana dijiye",
    badla:"Please give me vegetarian food.",
    se:"Hindi", me:"English", pasand:true },
  { kism:"Roz Ke", asal:"Aap kaise hai?",
    badla:"How are you?", se:"Hindi", me:"English", pasand:false }
];
let communityShabd = JSON.parse(localStorage.getItem("shabdCommunity") || "null") || [
  { sikhaneWala:"Priya Sharma", me:"English", samay:"2 min pehle",
    asal:"Mehnat ka phal meetha hota hai",
    bolna:"Mehnat ka phal meetha hota hai",
    badla:"Hard work always bears sweet fruit.",
    pasand:128, pasandKiya:false,
    comment:[["Aarav","Bahut badhiya! Ye line meri dadi hamesha kehti thi"]] },
  { sikhaneWala:"Rahul Kumar", me:"French", samay:"18 min pehle",
    asal:"Dil se dhanyavaad!",
    bolna:"Dil se dhanyavaad",
    badla:"Merci du fond du coeur.",
    pasand:46, pasandKiya:false, comment:[] },
  { sikhaneWala:"Sofia Martinez", me:"Spanish", samay:"1 ghanta pehle",
    asal:"Jahan chaah wahan raah",
    bolna:"Jahaan chaah wahaan raah",
    badla:"Donde hay voluntad, hay un camino.",
    pasand:89, pasandKiya:false, comment:[] }
];
let seBhasha = "Hindi", meBhasha = "English";
let abhiAsal = "Mehnat ka phal meetha hota hai";
let abhiBadla = "Hard work always bears sweet fruit.";
let abhiBolna = "Mehnat ka phal meetha hota hai";
let communityKism = "Sab", meriKism = "Sab", khulaComment = 0;
let raftaar = 1, safarMode = true;

const saveShabd = () =>
  localStorage.setItem("mereShabd", JSON.stringify(mereShabd));
const saveCommunity = () =>
  localStorage.setItem("shabdCommunity", JSON.stringify(communityShabd));

window.openTranslate = () => {
  kholoPanel("Bhasha AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#0f766e,#155e75)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:30px;background:#fff;color:#0f766e;
          font-weight:bold">अA</span>
        <div>
          <b style="font-size:27px">Bhasha <span style="color:#5eead4">AI</span></b>
          <span style="display:block;opacity:.95;font-size:14px">
            Bolo · Samjho · Judo</span>
        </div>
        <span style="font-size:44px;margin-left:auto">🔔 🐼🌍</span>
      </div>
      <div id="bhashaBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Bhasha","अA"],["Suno","🎧"],["Meri","👤"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="transfoot-${n}" onclick="translateFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  translateFooter("Home");
};

function bhashaChips(kahan, list){
  const chuni = kahan === "se" ? seBhasha : meBhasha;
  return `
    <div style="display:flex;gap:8px;overflow:auto">
      ${list.map(b => `
        <button onclick="bhashaChuni('${kahan}','${b}')"
          style="flex:1;padding:14px 8px;border-radius:16px;color:#fff;
            font-weight:bold;border:1px solid #155e75;white-space:nowrap;
            background:${chuni === b
              ? "linear-gradient(145deg,#0d9488,#155e75)" : "#17172b"}">
          ${b}</button>`).join("")}
    </div>`;
}

window.bhashaChuni = (kahan, bhasha) => {
  if(kahan === "se") seBhasha = bhasha; else meBhasha = bhasha;
  translateFooter("Bhasha");
};

window.translateFooter = n => {
  ["Home","Bhasha","Suno","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("transfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("bhashaBeech");

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#0f766e,#155e75)">
      <b style="font-size:33px">Bolo, samjho,<br>
        <span style="color:#5eead4">duniya se baat karo</span></b>
      <p>Hindi se English, French, Spanish sab</p>
      <span style="font-size:84px;float:right">🐼🌍</span>
      <button onclick="translateFooter('Bhasha')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Bhasha Badlo →</button>
    </div>
    <div style="display:flex;align-items:center;gap:11px;margin-top:15px">
      <div style="flex:1;padding:17px;text-align:center;border-radius:19px;
           background:#12122a;border:1px solid #155e75">
        <b style="font-size:20px">हिंदी</b><br>
        <span style="color:#9a9ac2">Hindi</span></div>
      <button onclick="bhashaPalto()" style="width:54px;height:54px;
        border-radius:50%;border:none;color:#fff;font-size:24px;
        background:linear-gradient(145deg,#0d9488,#155e75)">⇄</button>
      <div style="flex:1;padding:17px;text-align:center;border-radius:19px;
           background:#12122a;border:1px solid #155e75">
        <b style="font-size:20px">English</b><br>
        <span style="color:#9a9ac2">Angrezi</span></div>
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">Roz Ke Shabd</b>
    <div style="display:flex;gap:9px;flex-wrap:wrap">
      ${[["Namaste","Hello"],["Dhanyavaad","Thank you"],
         ["Aap kaise hai?","How are you?"],["Paani chahiye","I need water"]]
        .map(([h,e]) => `
        <button onclick="turantBadlo('${h}','${e}')"
          style="padding:14px 18px;border-radius:999px;background:#17172b;
                 border:1px solid #155e75;color:#fff">
          ${h} → ${e}</button>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 6px">Haal Ke</b>
    ${mereShabd.slice(0,3).map(shabdCard).join("")}`;

  if(n === "Bhasha") box.innerHTML = `
    <b style="font-size:20px">Kis bhasha se</b>
    <div style="margin:11px 0">${bhashaChips("se",
      ["Hindi","English","Hinglish"])}</div>
    <div style="text-align:center">
      <button onclick="bhashaPalto()" style="width:56px;height:56px;
        border-radius:50%;border:none;color:#fff;font-size:25px;
        background:linear-gradient(145deg,#a855f7,#6d28d9)">⇅</button>
    </div>
    <b style="display:block;font-size:20px;margin:11px 0">Kis bhasha me</b>
    ${bhashaChips("me", ["English","Hindi","French","Spanish"])}
    <textarea id="bhashaIn" style="min-height:125px;margin-top:15px"
      placeholder="Yaha likho... jaise Mehnat ka phal meetha hota hai">${abhiAsal}</textarea>
    <div style="display:flex;gap:9px;margin-top:11px">
      <button class="bigBtn ghost" onclick="awaazLikho()">🎤 Bolo</button>
      <button class="bigBtn ghost"
        onclick="alert('Photo padhna library se hoga, baad me aayega')">
        📷 Photo</button>
    </div>
    <button class="bigBtn gold" style="margin-top:12px"
      onclick="bhashaBadlo()">Bhasha Badlo →</button>
    <div id="bhashaHalat"></div>`;

  if(n === "Suno") box.innerHTML = `
    <div style="padding:19px;border-radius:22px;background:#12122a;
         border:1px solid #155e75">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="padding:8px 14px;border-radius:999px;background:#0f766e;
          font-weight:bold">${seBhasha}</span>
        <button onclick="shabdSuno('${abhiAsal.replaceAll("'","")}','${seBhasha}')"
          style="width:54px;height:54px;border-radius:50%;border:none;
            background:#0d9488;font-size:24px">🔊</button>
      </div>
      <h2 style="line-height:1.55">${abhiAsal}</h2>
      <p style="color:#9a9ac2;font-style:italic">${abhiBolna}</p>
    </div>
    <div style="text-align:center;font-size:30px;margin:9px">⇅</div>
    <div style="padding:19px;border-radius:22px;
         background:linear-gradient(160deg,#134e4a,#11112b);
         border:1px solid #0d9488">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="padding:8px 14px;border-radius:999px;background:#155e75;
          font-weight:bold">${meBhasha}</span>
        <button onclick="shabdSuno('${abhiBadla.replaceAll("'","")}','${meBhasha}')"
          style="width:54px;height:54px;border-radius:50%;border:none;
            background:#0d9488;font-size:24px">🔊</button>
      </div>
      <h2 style="line-height:1.55">${abhiBadla}</h2>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:14px">
      <button class="bigBtn" onclick="shabdSave()">♡ Save</button>
      <button class="bigBtn ghost" onclick="shabdCopy()">Copy</button>
      <button class="bigBtn ghost" onclick="shabdBaanto()">Share</button>
      <button class="bigBtn ghost" onclick="raftaarBadlo()">${raftaar}x Speed</button>
    </div>
    <button class="bigBtn gold" style="margin-top:11px"
      onclick="communityShabdDaalo()">Community Me Daalo</button>
    <div style="text-align:center;margin-top:18px">
      <button onclick="awaazLikho()" style="width:86px;height:86px;
        border-radius:50%;border:none;color:#fff;font-size:36px;
        background:linear-gradient(145deg,#0d9488,#155e75)">🎤</button>
      <p style="color:#9a9ac2">Bolo, main badal dunga</p>
    </div>`;

  if(n === "Meri"){
    const list = mereShabd.filter(x =>
      meriKism === "Sab" || x.kism === meriKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:30px">मेरी</b><br>
          <span style="color:#9a9ac2">Meri</span></div>
        <span style="padding:11px 16px;border-radius:14px;background:#17172b;
          border:1px solid #33335c">🔖 ${mereShabd.length} saved</span>
      </div>
      <input placeholder="Search saved phrases..." style="margin:14px 0"
        oninput="shabdKhojo(this.value)">
      <div style="display:flex;gap:8px;overflow:auto;margin-bottom:13px">
        ${["Sab","Roz Ke","Safar","Khana"].map(k => `
          <button onclick="meriKism='${k}';translateFooter('Meri')"
            style="padding:13px 18px;border-radius:16px;color:#fff;
              font-weight:bold;border:1px solid #155e75;white-space:nowrap;
              background:${meriKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      <div id="shabdList">${list.map(shabdCard).join("")}</div>
      <button class="bigBtn" onclick="translateFooter('Bhasha')">
        🎤 AI se naya vakya banayein</button>`;
  }

  if(n === "Community"){
    const list = communityShabd.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.me === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:29px">👥 Community</b>
          <p style="color:#9a9ac2;margin:4px 0">
            Roz naye shabdon se judo, seekho aur sikhayo</p></div>
        <button class="bigBtn gold" style="width:auto;padding:13px 16px"
          onclick="translateFooter('Suno')">⊕ Apna Shabd Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","English","French","Spanish"].map(t => `
          <button onclick="communityKism='${t}';translateFooter('Community')"
            style="padding:13px 19px;border-radius:16px;color:#fff;
              font-weight:bold;border:1px solid #155e75;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            🌐 ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:16px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid ${x.sikhaneWala === "Tum" ? "#f59e0b" : "#155e75"}">
          <div style="display:flex;gap:11px;align-items:center">
            <span style="width:52px;height:52px;border-radius:50%;display:grid;
              place-items:center;font-weight:bold;background:#0f766e">
              ${x.sikhaneWala === "Tum" ? "🐼" : x.sikhaneWala.slice(0,1)}</span>
            <div style="flex:1"><b>${x.sikhaneWala}</b><br>
              <span style="color:#9a9ac2;font-size:13px">
                ne sikhaya · ${x.samay}</span></div>
            ${x.sikhaneWala === "Tum" ? `
              <span style="padding:8px 14px;border-radius:999px;
                border:1px solid #f59e0b;color:#fbbf24;font-size:13px;
                font-weight:bold">★ Mera Shabd</span>` : ""}
          </div>
          <h2 style="margin:16px 0 5px">${x.asal}</h2>
          <p style="color:#c4b5fd;font-style:italic;margin:4px 0">${x.bolna}</p>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <p style="font-size:18px">${x.badla}</p>
            <span style="padding:8px 13px;border-radius:11px;
              border:1px solid #33335c;font-size:13px">
              ⇄ Hindi → ${x.me}</span>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:9px">
            <button class="bigBtn" style="width:auto;padding:12px 24px;
              background:linear-gradient(145deg,#0d9488,#155e75)"
              onclick="shabdSuno('${x.badla.replaceAll("'","")}','${x.me}')">
              🔊 Suno</button>
            <button onclick="shabdPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="shabdCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="shabdBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="shabdcomment-${x.asli}">
            ${khulaComment === x.asli ? shabdCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #155e75">
      <span style="font-size:62px">🐼🌍</span>
      <div style="flex:1"><b style="font-size:27px">Khiladi</b><br>
        <span style="color:#8ab4ff">Mehnat roz, seekhte raho!</span>
        <div style="display:flex;gap:18px;margin-top:11px">
          <span>📖 Words learned<br><b style="font-size:27px">
            ${42 + mereShabd.length}</b></span>
          <span>🔥 Streak<br><b style="font-size:27px">7 din</b></span>
        </div></div>
    </div>
    ${[["📖","Roz Ke Shabd","Roz Ke Shabd","Daily · 5","rozKeShabd()"],
       ["✈️","Safar Mode","Safar Mode",safarMode ? "●—" : "—●","safarBadlo()"],
       ["🔊","Awaaz Setting","Awaaz Setting","›","raftaarBadlo()"],
       ["⚙️","Setting","Setting","›","alert('Setting baad me aayegi')"],
       ["🔥","Firebase Save","Apna data surakshit rakhen","Synced ✓",
        "alert('Firebase last me lagega bhai')"]]
      .map(([i,t,b,daaye,f]) => `
      <button onclick="${f}" style="display:flex;align-items:center;gap:14px;
        width:100%;text-align:left;padding:16px;margin:10px 0;border-radius:20px;
        background:#12122a;border:1px solid #155e75;color:#fff">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:28px;background:#0f766e">${i}</span>
        <span style="flex:1"><b style="font-size:20px">${t}</b><br>
          <span style="color:#8ab4ff;font-size:13px">${b}</span></span>
        <span style="padding:8px 13px;border-radius:999px;background:#312e81">
          ${daaye}</span>
      </button>`).join("")}
    <div style="display:flex;justify-content:space-between;margin:18px 0 8px">
      <b style="font-size:22px">Meri Bhashayein</b>
      <span style="color:#5eead4">See all ›</span>
    </div>
    ${[["हिंदी","Hindi",75,"#f97316"],["English","Angrezi",60,"#2563eb"],
       ["Marathi","Marathi",40,"#0d9488"]].map(([t,b,v,r]) => `
      <p style="margin:14px 0 5px"><b>${t}</b>
        <span style="color:#9a9ac2">${b}</span>
        <span style="float:right">${v}%</span></p>
      <div style="height:10px;background:#333;border-radius:99px">
        <div style="height:10px;width:${v}%;border-radius:99px;
             background:${r}"></div>
      </div>`).join("")}
    <div id="bhashaMenuAndar"></div>`;
};

function shabdCard(x){
  const i = mereShabd.indexOf(x);
  return `
    <div style="padding:16px;margin:12px 0;border-radius:21px;background:#12122a;
         border:1px solid #155e75">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="padding:7px 13px;border-radius:10px;background:#312e81;
          font-size:13px">${x.kism}</span>
        <button onclick="meriPasand(${i})" style="background:none;border:none;
          font-size:25px;color:${x.pasand ? "#ec4899" : "#fff"}">
          ${x.pasand ? "♥" : "♡"}</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <h3>${x.asal}</h3>
        <button onclick="shabdSuno('${x.asal.replaceAll("'","")}','${x.se}')"
          style="width:48px;height:48px;border-radius:14px;border:none;
            background:#0d9488;font-size:21px">🔊</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <p style="color:#8ab4ff">${x.badla}</p>
        <button onclick="shabdSuno('${x.badla.replaceAll("'","")}','${x.me}')"
          style="width:48px;height:48px;border-radius:14px;border:none;
            background:#1e3a8a;font-size:21px">🔊</button>
      </div>
    </div>`;
}
window.shabdKhojo = baat => {
  document.getElementById("shabdList").innerHTML =
    mereShabd.filter(x =>
      (x.asal + x.badla).toLowerCase().includes(baat.toLowerCase()))
      .map(shabdCard).join("");
};
window.meriPasand = i => {
  mereShabd[i].pasand = !mereShabd[i].pasand;
  saveShabd();
  translateFooter("Meri");
};

window.bhashaPalto = () => {
  [seBhasha, meBhasha] = [meBhasha, seBhasha];
  [abhiAsal, abhiBadla] = [abhiBadla, abhiAsal];
  translateFooter("Bhasha");
};
window.turantBadlo = (asal, badla) => {
  abhiAsal = asal; abhiBadla = badla; abhiBolna = asal;
  seBhasha = "Hindi"; meBhasha = "English";
  translateFooter("Suno");
};

window.bhashaBadlo = async () => {
  const asal = document.getElementById("bhashaIn").value.trim();
  if(!asal) return alert("Kuch likho brother");
  document.getElementById("bhashaHalat").innerHTML =
    "<p>Bhasha badli ja rahi hai...</p>";
  let jawab;
  try{
    jawab = await askAI(
      "Is vaakya ko " + seBhasha + " se " + meBhasha +
      " me badlo. Pehli line badla hua vaakya, dusri line use bolna kaise hai. " +
      "Sirf ye do line do. Vaakya: " + asal);
  }catch(e){
    jawab = asal + "\n" + asal;
  }
  const line = jawab.split("\n").filter(Boolean);
  abhiAsal = asal;
  abhiBadla = line[0] || asal;
  abhiBolna = line[1] || asal;
  translateFooter("Suno");
};

window.shabdSuno = (baat, bhasha) => {
  speechSynthesis.cancel();
  const bol = new SpeechSynthesisUtterance(baat);
  bol.lang = LANG_CODE[bhasha] || "hi-IN";
  bol.rate = .9 * raftaar;
  speechSynthesis.speak(bol);
};
window.awaazLikho = () => {
  const Pehchan = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!Pehchan) return alert("Is phone me awaaz pehchan nahi hai brother");
  const suno = new Pehchan();
  suno.lang = LANG_CODE[seBhasha] || "hi-IN";
  suno.onresult = e => {
    abhiAsal = e.results[0][0].transcript;
    translateFooter("Bhasha");
  };
  suno.start();
  alert("Bolo brother, sun raha hu");
};
window.raftaarBadlo = () => {
  raftaar = raftaar >= 1.5 ? .75 : raftaar + .25;
  translateFooter("Suno");
};
window.shabdSave = () => {
  mereShabd.unshift({
    kism:"Roz Ke", asal:abhiAsal, badla:abhiBadla,
    se:seBhasha, me:meBhasha, pasand:true
  });
  saveShabd();
  alert("Shabd save ho gaya brother.");
  translateFooter("Meri");
};
window.shabdCopy = async () => {
  await navigator.clipboard?.writeText(abhiBadla);
  alert("Copy ho gaya brother.");
};
window.shabdBaanto = async () => {
  const baat = abhiAsal + " = " + abhiBadla;
  if(navigator.share) navigator.share({ title:"Bhasha AI", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};

window.rozKeShabd = async () => {
  const box = document.getElementById("bhashaMenuAndar");
  box.innerHTML = "<p>Shabd aa rahe hai...</p>";
  try{
    const jawab = await askAI(
      "Aaj ke 5 English shabd Hindi matlab ke saath do, har shabd nayi line.");
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.9">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};
window.safarBadlo = () => {
  safarMode = !safarMode;
  translateFooter("Menu");
};

window.communityShabdDaalo = () => {
  communityShabd.unshift({
    sikhaneWala:"Tum", me:meBhasha, samay:"Abhi abhi",
    asal:abhiAsal, bolna:abhiBolna, badla:abhiBadla,
    pasand:0, pasandKiya:false, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Shabd Community me chala gaya brother.");
  translateFooter("Community");
};
window.shabdPasand = i => {
  const x = communityShabd[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  translateFooter("Community");
};
function shabdCommentHtml(x){
  const i = communityShabd.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#6d28d9">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="shabdcommentIn-${i}" placeholder="Comment likho..."
          style="flex:1">
        <button onclick="shabdCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#0d9488,#155e75)">➤</button>
      </div>
    </div>`;
}
window.shabdCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  translateFooter("Community");
};
window.shabdCommentBhejo = i => {
  const input = document.getElementById("shabdcommentIn-" + i);
  if(!input.value.trim()) return;
  communityShabd[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  translateFooter("Community");
};
window.stopTranslate = () => speechSynthesis.cancel();
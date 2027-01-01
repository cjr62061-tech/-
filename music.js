import { askAI } from "./brain-link.js";

let gaane = JSON.parse(localStorage.getItem("mereGaane") || "null") || [
  { naam:"Barish Ki Dhun", mood:"Khushi", awaaz:"Ladka", icon:"🌧️🎵",
    rang:"#312e81", samay:"2:34", pasand:true,
    bol:"Barish ki dhun, dil ne suna,\nBaadalo ne aake kuch kaha,\nBoondein giri, khushbu uthi,\nTeri yaad phir se aa gayi.\n\nNa na na, gaata rahu,\nTere saath main muskurau,\nBarish ki dhun, dil ne suna,\nHar pal naya sa lagne laga.",
    chhapa:false },
  { naam:"Dosti Ki Kahani", mood:"Dosti", awaaz:"Ladka", icon:"🐼🐼",
    rang:"#14532d", samay:"3:12", pasand:false,
    bol:"Dosti ki kahani, badi pyaari hai,\nTu jo saath hai, duniya hamaari hai,\nHasna rona, sab tere saath,\nTu hi mera sabse pyaara saath.",
    chhapa:false },
  { naam:"Tera Saath", mood:"Pyaar", awaaz:"Ladki", icon:"❤️🐼",
    rang:"#831843", samay:"2:58", pasand:true,
    bol:"Tera saath mila, toh raasta mila,\nAndhere me jaise chand khila,\nHaath thaam le, chalte rahe,\nHar mod par hum saath rahe.",
    chhapa:false },
  { naam:"Haar Mat Maano", mood:"Motivation", awaaz:"Ladka", icon:"🔥🚩",
    rang:"#7c2d12", samay:"3:05", pasand:false,
    bol:"Haar mat maano, rukna nahi hai,\nGir ke uthna hi zindagi hai,\nSapna bada hai, raasta kathin,\nPhir bhi chalna hai har din.",
    chhapa:false }
];
let communityGaane = JSON.parse(localStorage.getItem("gaanaCommunity") || "null") || [
  { naam:"Barish Ki Raat", bananeWala:"Panda Singer", mood:"Pyaar",
    icon:"🌙🎤", rang:"#831843", pasand:1284, pasandKiya:false,
    samay:"2 min pehle",
    bol:"Barish ki raat, teri yaad aayi,\nChandni me gum, apni hi parchhai,\nTu jo mile toh har lamha, ek gaana ban jaye.",
    comment:[["Priya","Awaaz dil ko chhu gayi"],
             ["Rahul","Raat ko sunne wala gaana hai"]] },
  { naam:"Subah Ki Taakat", bananeWala:"Arman", mood:"Motivation",
    icon:"☀️💪", rang:"#7c2d12", pasand:856, pasandKiya:false,
    samay:"1 ghanta pehle",
    bol:"Subah uthi, taakat aayi,\nNayi roshni saath laayi,\nAaj ka din mera hai,\nSapna mera sach hoga hai.",
    comment:[] },
  { naam:"Panda Dance", bananeWala:"Sneha", mood:"Khushi",
    icon:"🐼💃", rang:"#14532d", pasand:642, pasandKiya:false,
    samay:"3 ghante pehle",
    bol:"Panda naache gol gol,\nHaath uthaye bol bol,\nHas has ke sab jhoome,\nKhushi ke geet goonje.",
    comment:[["Anjali","Bacche naachne lage sun ke"]] }
];
let abhiGaana = 0, communityWala = false;
let chuna = { mood:"Khushi", awaaz:"Ladka", lambai:"Lamba" };
let communityKism = "Sab", khulaComment = 0;
let bajRaha = false, raftaar = 1;

const saveGaane = () =>
  localStorage.setItem("mereGaane", JSON.stringify(gaane));
const saveCommunity = () =>
  localStorage.setItem("gaanaCommunity", JSON.stringify(communityGaane));
const chip = (group, naam, icon = "") => `
  <button onclick="gaanaChuno('${group}','${naam}')"
    style="flex:1;padding:15px 6px;border-radius:17px;color:#fff;
      font-weight:bold;border:1px solid #4c3a8a;
      background:${chuna[group] === naam
        ? "linear-gradient(145deg,#ec4899,#7c3aed)" : "#17172b"}">
    ${icon} ${naam}</button>`;
const pankti = (naam, group, list) => `
  <div style="display:flex;justify-content:space-between;margin:16px 0 9px">
    <b style="font-size:19px">${naam}</b>
    <span style="color:#9a9ac2;font-size:13px">Chunein</span>
  </div>
  <div style="display:flex;gap:9px">
    ${list.map(([n,i]) => chip(group, n, i)).join("")}
  </div>`;

function cover(g, unchai = 170){
  return `
    <div style="height:${unchai}px;border-radius:20px;display:grid;
         place-items:center;font-size:80px;
         background:radial-gradient(circle at 50% 35%,#ec4899,${g.rang} 74%)">
      ${g.icon}</div>`;
}

window.openMusic = () => {
  kholoPanel("Gaana AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#be123c,#6d28d9)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;
          background:linear-gradient(145deg,#ec4899,#7c3aed)">🎵</span>
        <div>
          <b style="font-size:26px">Gaana <span style="color:#f9a8d4">AI</span></b>
          <span style="display:block;opacity:.95;font-size:14px">
            Apna gaana, apni kahani</span>
        </div>
        <span style="font-size:46px;margin-left:auto">🔔 🐼🎧</span>
      </div>
      <div id="gaanaBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Suno","🎧"],["Meri","♡"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="musicfoot-${n}" onclick="musicFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  musicFooter("Home");
};

window.gaanaChuno = (group, naam) => {
  chuna[group] = naam;
  musicFooter("Banao");
};

window.musicFooter = n => {
  ["Home","Banao","Suno","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("musicfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#ec4899,#7c3aed)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  if(n !== "Suno"){ speechSynthesis.cancel(); bajRaha = false; }
  const box = document.getElementById("gaanaBeech");
  const g = communityWala ? communityGaane[abhiGaana] : gaane[abhiGaana];

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#db2777,#6d28d9)">
      <b style="font-size:36px;font-style:italic">Gaana AI ♪</b>
      <h2 style="font-size:30px;margin:10px 0 4px">
        Likho gaana<br><span style="color:#fde047">ban jayega</span></h2>
      <p>Apne shabdon se AI gaana banaye</p>
      <span style="font-size:84px;float:right">🐼🎤</span>
      <button onclick="musicFooter('Banao')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Abhi Banaye →</button>
    </div>
    <b style="display:block;font-size:21px;margin:18px 0 11px">Mood Chunein</b>
    <div style="display:flex;gap:9px;overflow:auto">
      ${[["Khushi","😊"],["Dosti","🤝"],["Pyaar","❤️"],
         ["Motivation","🔥"],["Baccho","🧸"]].map(([t,i]) => `
        <button onclick="chuna.mood='${t}';musicFooter('Banao')"
          style="padding:14px 18px;border-radius:999px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;white-space:nowrap;
            background:${chuna.mood === t
              ? "linear-gradient(145deg,#ec4899,#7c3aed)" : "#17172b"}">
          ${i} ${t}</button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:18px 0 11px">Featured Album
        <span style="padding:4px 10px;border-radius:8px;background:#ec4899;
          font-size:12px">NEW</span></b>
      <button onclick="musicFooter('Community')" style="background:none;
        border:none;color:#f9a8d4;font-weight:bold">Sabhi Dekhe ›</button>
    </div>
    <div style="position:relative">
      ${cover(gaane[0], 240)}
      <b style="position:absolute;left:16px;bottom:42px;font-size:28px;
         text-shadow:0 3px 10px #000">Pyaara Sa Gaana</b>
      <span style="position:absolute;left:16px;bottom:16px">
        AI Generated · Panda · 2:34</span>
      <button onclick="gaanaSuno(0)" style="position:absolute;right:15px;
        bottom:15px;width:66px;height:66px;border-radius:50%;border:none;
        color:#fff;font-size:27px;
        background:linear-gradient(145deg,#ec4899,#7c3aed)">▶</button>
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 6px">Tumhare Gaane</b>
    ${gaane.map((x,i) => gaanaPankti(x,i)).join("")}`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#db2777,#6d28d9)">
      <span style="padding:7px 13px;border-radius:999px;
        background:rgba(0,0,0,.3);font-size:13px">✦ NEW</span>
      <b style="display:block;font-size:38px;margin-top:9px">Gaana AI ✦</b>
      <p style="margin:5px 0">Apna gaana, apni kahani, kuch hi seconds mein!</p>
      <span style="font-size:72px;float:right">🎤</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end;
         margin-top:17px">
      <b style="font-size:34px;font-style:italic">BANAO ✦</b>
      <span style="color:#9a9ac2">Apna khud ka gaana banayein</span>
    </div>
    <textarea id="gaanaVishay" maxlength="200" style="min-height:115px;margin-top:12px"
      placeholder="✦ Gaana kis par banau"></textarea>
    <p style="color:#9a9ac2">Try karein:</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${[["Meri dosti","❤️"],["Panda ka gaana","🐼"],["Subah ki taakat","☀️"]]
        .map(([m,i]) => `
        <button onclick="document.getElementById('gaanaVishay').value='${m}'"
          style="padding:13px 17px;border-radius:17px;background:#17172b;
                 border:1px solid #33335c;color:#fff">${i} ${m}</button>`).join("")}
    </div>
    ${pankti("❤️ Mood","mood",
      [["Khushi","😊"],["Pyaar","❤️"],["Motivation","🔥"]])}
    ${pankti("🎤 Awaaz","awaaz",
      [["Ladka","👤"],["Ladki","👤"],["Baccha","🧸"]])}
    ${pankti("🕐 Lambai","lambai",
      [["Chhota","🎵"],["Lamba","〰️"]])}
    <button class="bigBtn gold" style="margin-top:18px"
      onclick="gaanaBanao()">🎵 Gaana Banao 🪄</button>
    <p style="text-align:center;color:#9a9ac2">
      ✦ AI sirf aapke liye ek unique gaana banayega</p>
    <div id="gaanaHalat"></div>`;

  if(n === "Suno") box.innerHTML = `
    <div style="padding:19px;border-radius:23px;
         background:linear-gradient(145deg,#ec4899,#9d174d)">
      <b style="font-size:29px;font-style:italic">♪ gaana AI</b>
      <p style="margin:5px 0">Ab gaana banao, apni pasand ka!</p>
      <span style="font-size:60px;float:right">🎤</span>
      <button onclick="musicFooter('Banao')" style="padding:10px 16px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Try Kare ›</button>
    </div>
    <div style="margin-top:15px">${cover(g, 300)}</div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div><h1 style="margin:15px 0 3px">${g.naam}</h1>
        <span style="color:#9a9ac2">
          ${g.bananeWala || "Panda Singer"} · AI Generated ✦</span></div>
      <button onclick="gaanaPasandBadlo()" style="background:none;border:none;
        font-size:31px;color:${g.pasand ? "#ec4899" : "#fff"}">
        ${g.pasand ? "♥" : "♡"}</button>
    </div>
    <div style="padding:17px;margin-top:14px;border-radius:21px;background:#12122a;
         border:1px solid #4c3a8a">
      <b>🎵 Lyrics</b>
      <span style="padding:5px 11px;border-radius:8px;background:#312e81;
        font-size:12px">Hindi</span>
      <p style="font-size:19px;line-height:1.9;white-space:pre-wrap">
        ${g.bol}</p>
    </div>
    <div style="height:8px;background:#333;border-radius:99px;margin:18px 0 8px">
      <div style="height:8px;width:${bajRaha ? 65 : 8}%;border-radius:99px;
           background:linear-gradient(90deg,#ec4899,#a855f7)"></div>
    </div>
    <p style="color:#9a9ac2">0:00
      <span style="float:right">${g.samay || "2:34"}</span></p>
    <div style="display:flex;justify-content:center;align-items:center;gap:28px">
      <button onclick="gaanaBadlo(-1)" style="background:none;border:none;
        color:#fff;font-size:34px">⏮</button>
      <button onclick="bajanaBadlo()" style="width:86px;height:86px;
        border-radius:50%;border:none;color:#fff;font-size:34px;
        background:linear-gradient(145deg,#ec4899,#7c3aed)">
        ${bajRaha ? "❚❚" : "▶"}</button>
      <button onclick="gaanaBadlo(1)" style="background:none;border:none;
        color:#fff;font-size:34px">⏭</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:15px">
      <button class="bigBtn ghost" onclick="gaanaPasandBadlo()">♡ Like</button>
      <button class="bigBtn ghost" onclick="gaanaBaanto()">➦ Share</button>
      <button class="bigBtn ghost" onclick="bolDownload()">⬇ Bol</button>
      <button class="bigBtn ghost" onclick="raftaarBadlo()">${raftaar}x Speed</button>
    </div>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Mere Gaane · ${gaane.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="musicFooter('Banao')">+ Naya Banao</button>
    </div>
    ${gaane.map((x,i) => `
      <div style="display:flex;gap:13px;padding:13px;margin:12px 0;
           border-radius:21px;background:#12122a;border:1px solid #33335c">
        <div style="width:34%">${cover(x, 125)}</div>
        <div style="flex:1">
          <b style="font-size:18px">${x.naam}</b><br>
          <span style="color:#f9a8d4;font-size:13px">
            ${x.mood} · ${x.samay} · AI</span>
          <div style="display:flex;gap:7px;margin-top:11px">
            <button class="bigBtn" onclick="gaanaSuno(${i})">▶ Suno</button>
            <button class="bigBtn ghost"
              onclick="communityGaanaDaalo(${i})">
              ${x.chhapa ? "✓ Community" : "Community"}</button>
          </div>
        </div>
      </div>`).join("")}`;

  if(n === "Community"){
    const list = communityGaane.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.mood === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:27px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">Sabke gaane yaha hai</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="musicFooter('Meri')">+ Apna Gaana Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Khushi","Pyaar","Motivation"].map(t => `
          <button onclick="communityKism='${t}';musicFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#ec4899,#7c3aed)" : "#17172b"}">
            ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c;position:relative">
          ${x.bananeWala === "Tum" ? `
            <span style="position:absolute;top:13px;left:13px;z-index:2;
              padding:7px 13px;border-radius:999px;background:#f59e0b;
              color:#111;font-size:12px;font-weight:bold">★ Mera Gaana</span>` : ""}
          <div style="display:flex;gap:14px">
            <div style="width:37%">${cover(x, 145)}</div>
            <div style="flex:1">
              <b style="font-size:19px">${x.naam}</b><br>
              <span style="color:#f9a8d4">${x.bananeWala} ne banaya</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.mood} · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px;white-space:pre-wrap">
                ${x.bol.split("\n").slice(0,2).join("\n")}</p>
            </div>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="width:auto;padding:12px 22px"
              onclick="communityGaanaSuno(${x.asli})">▶ Suno</button>
            <button onclick="communityPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="gaanaCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="gaanaBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="gaanacomment-${x.asli}">
            ${khulaComment === x.asli ? gaanaCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼🎧</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">${gaane.length} gaane banaye</span></div>
    </div>
    ${[["Ringtone Banao","ringtoneBanao()"],
       ["Mere Gaane","musicFooter('Meri')"],
       ["Playlist Dekho","musicFooter('Home')"],
       ["Community Dekho","musicFooter('Community')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

function gaanaPankti(x, i){
  return `
    <div style="display:flex;gap:13px;align-items:center;padding:12px;margin:10px 0;
         border-radius:19px;background:#12122a;border:1px solid #33335c">
      <div style="width:64px">${cover(x, 64)}</div>
      <div style="flex:1"><b>${x.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${x.mood} · ${x.samay} · AI</span></div>
      <span style="color:${x.pasand ? "#ec4899" : "#fff"};font-size:23px">
        ${x.pasand ? "♥" : "♡"}</span>
      <button onclick="gaanaSuno(${i})" style="width:54px;height:54px;
        border-radius:50%;border:none;color:#fff;font-size:21px;
        background:linear-gradient(145deg,#ec4899,#7c3aed)">▶</button>
    </div>`;
}

window.gaanaBanao = async () => {
  const vishay = document.getElementById("gaanaVishay").value.trim();
  if(!vishay) return alert("Kuch likho brother, gaana kis par banau");
  document.getElementById("gaanaHalat").innerHTML =
    "<p>Gaana ban raha hai brother, ruk...</p>";
  let jawab;
  try{
    jawab = await askAI(
      "Is par " + chuna.mood + " mood ka Hindi gaana likh, " +
      (chuna.lambai === "Lamba" ? "12 line" : "6 line") +
      ". Pehli line gaane ka naam, phir bol, beech me ek line dohrao. " +
      "Vishay: " + vishay);
  }catch(e){
    jawab = vishay + "\n" + vishay + " ki baat nirali,\n" +
      "Dil ne gayi dhun pyaari,\nNa na na gaata rahu,\n" +
      "Tere saath muskurau.";
  }
  const line = jawab.split("\n").filter(Boolean);
  gaane.unshift({
    naam:line[0].replace(/[*#]/g,"").slice(0,36),
    mood:chuna.mood, awaaz:chuna.awaaz, icon:"🐼🎵", rang:"#831843",
    samay:chuna.lambai === "Lamba" ? "2:34" : "0:45",
    pasand:false, bol:line.slice(1).join("\n"), chhapa:false
  });
  communityWala = false;
  abhiGaana = 0;
  saveGaane();
  musicFooter("Suno");
};

window.gaanaSuno = i => {
  communityWala = false;
  abhiGaana = i;
  musicFooter("Suno");
  bajanaBadlo();
};
window.communityGaanaSuno = i => {
  communityWala = true;
  abhiGaana = i;
  musicFooter("Suno");
  bajanaBadlo();
};
window.bajanaBadlo = () => {
  if(bajRaha){
    speechSynthesis.cancel();
    bajRaha = false;
    return musicFooter("Suno");
  }
  const g = communityWala ? communityGaane[abhiGaana] : gaane[abhiGaana];
  speechSynthesis.cancel();
  g.bol.split("\n").filter(Boolean).forEach((line, i) => {
    const bol = new SpeechSynthesisUtterance(line);
    bol.lang = "hi-IN";
    bol.rate = .78 * raftaar;
    bol.pitch = g.awaaz === "Baccha" ? 1.7
      : g.awaaz === "Ladki" ? 1.35 : .9 + (i % 3) * .12;
    if(i === g.bol.split("\n").filter(Boolean).length - 1)
      bol.onend = () => { bajRaha = false; musicFooter("Suno"); };
    speechSynthesis.speak(bol);
  });
  bajRaha = true;
  musicFooter("Suno");
};
window.gaanaBadlo = d => {
  const list = communityWala ? communityGaane : gaane;
  abhiGaana = (abhiGaana + d + list.length) % list.length;
  speechSynthesis.cancel();
  bajRaha = false;
  musicFooter("Suno");
};
window.raftaarBadlo = () => {
  raftaar = raftaar >= 1.5 ? .75 : raftaar + .25;
  musicFooter("Suno");
};
window.gaanaPasandBadlo = () => {
  const g = communityWala ? communityGaane[abhiGaana] : gaane[abhiGaana];
  g.pasand = !g.pasand;
  if(!communityWala) saveGaane();
  musicFooter("Suno");
};
window.bolDownload = () => {
  const g = communityWala ? communityGaane[abhiGaana] : gaane[abhiGaana];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([g.naam + "\n\n" + g.bol], { type:"text/plain" }));
  a.download = g.naam + ".txt";
  a.click();
};
window.ringtoneBanao = () => {
  chuna.lambai = "Chhota";
  musicFooter("Banao");
  document.getElementById("gaanaVishay").value = "Ringtone wala chhota gaana";
};

window.communityGaanaDaalo = i => {
  const g = gaane[i];
  if(g.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return musicFooter("Community");
  }
  g.chhapa = true;
  communityGaane.unshift({
    naam:g.naam, bananeWala:"Tum", mood:g.mood, icon:g.icon, rang:g.rang,
    pasand:0, pasandKiya:false, samay:"Abhi abhi",
    bol:g.bol, comment:[]
  });
  saveGaane(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Gaana Community me chala gaya brother.");
  musicFooter("Community");
};
window.communityPasand = i => {
  const x = communityGaane[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  musicFooter("Community");
};
function gaanaCommentHtml(x){
  const i = communityGaane.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:40px;height:40px;border-radius:50%;display:grid;
            place-items:center;background:#831843">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b> &nbsp;${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="gaanacommentIn-${i}" placeholder="Comment likho..." style="flex:1">
        <button onclick="gaanaCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#ec4899,#7c3aed)">➤</button>
      </div>
    </div>`;
}
window.gaanaCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  musicFooter("Community");
};
window.gaanaCommentBhejo = i => {
  const input = document.getElementById("gaanacommentIn-" + i);
  if(!input.value.trim()) return;
  communityGaane[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  musicFooter("Community");
};
window.gaanaBaanto = async () => {
  const g = communityWala ? communityGaane[abhiGaana] : gaane[abhiGaana];
  const baat = "Mera gaana suno: " + g.naam + "\n" + g.bol;
  if(navigator.share) navigator.share({ title:g.naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Gaane ke bol copy ho gaye brother.");
  }
};
window.stopMusic = () => speechSynthesis.cancel();
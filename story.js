import { askAI } from "./brain-link.js";

let kahaniya = JSON.parse(localStorage.getItem("meriKahani") || "null") || [
  { naam:"Chintu Aur Jaadu Ped", type:"Jaadu", umr:"Baccho", icon:"🐼🌳",
    rang:"#14532d", padha:50,
    text:"Ek gaon me Chintu naam ka ek chhota sa ladka rehta tha. Use ped paudhe bahut pasand the. Ek din khelte khelte wo gaon ke bahar wale purane bargad ke ped ke paas pahuch gaya.\n\nWaha use ek pyaara sa panda mila, jo us ped ke neeche baitha tha. Ped ne dheere se hilkar kaha, Chintu, main koi aam ped nahi hu, main ek jaadui ped hu. Jo meri dekhbhal karega, main use khushiya dunga.",
    chhapa:false },
  { naam:"Chand Par Ghar", type:"Space", umr:"Baccho", icon:"🌙🏠",
    rang:"#312e81", padha:20,
    text:"Meera har raat chand ko dekhti thi. Ek raat chand ki roshni se ek seedhi bani. Wo chadh gayi aur chand par ek chhota sa ghar mila.",
    chhapa:false },
  { naam:"Jaadu Ki Cycle", type:"Jaadu", umr:"Baccho", icon:"🚲✨",
    rang:"#831843", padha:0,
    text:"Rohan ko ek purani cycle mili. Ghanti bajate hi cycle hawa me udne lagi. Wo baadalo ke upar se gaon dekhne laga.",
    chhapa:false }
];
let communityKahani = JSON.parse(localStorage.getItem("kahaniCommunity") || "null") || [
  { naam:"Udaan", lekhak:"Priya", type:"Jaadu", icon:"🕊️", rang:"#2563eb",
    pasand:128, pasandKiya:false, samay:"1 din pehle",
    text:"Ek chhoti chidiya thi jo udne se darti thi. Ek din tez hawa aayi. Girte girte usne pankh phailaye aur pehli baar ud gayi.",
    comment:[["Rahul","Bahut pyaari kahani hai"],
             ["Anjali","Agla hissa kab aayega?"]] },
  { naam:"Pappu Penguin Ki Hansi", lekhak:"Sneha", type:"Hansi", icon:"🐧",
    rang:"#0369a1", pasand:214, pasandKiya:false, samay:"2 din pehle",
    text:"Pappu penguin barf par phisla aur gol gol ghoom gaya. Saare dost hasne lage, Pappu bhi has pada.",
    comment:[["Arman","Baccho ko bahut pasand aayi"]] },
  { naam:"Hathi Aur Khargosh", lekhak:"Rahul", type:"Dosti", icon:"🐘🐰",
    rang:"#166534", pasand:96, pasandKiya:false, samay:"3 din pehle",
    text:"Bada hathi aur chhota khargosh dost ban gaye. Jab nadi me paani badha, hathi ne khargosh ko apni peeth par bithaya.",
    comment:[] }
];
let abhiKahani = 0, communityWali = false;
let chuna = { umr:"Baccho", type:"Jaadu", lambai:"Chhoti" };
let communityKism = "Sab", khulaComment = 0;
let fontSize = 18, raftaar = 1, sunRaha = false;

const saveKahani = () =>
  localStorage.setItem("meriKahani", JSON.stringify(kahaniya));
const saveCommunity = () =>
  localStorage.setItem("kahaniCommunity", JSON.stringify(communityKahani));
const chip = (group, naam) => `
  <button onclick="kahaniChuno('${group}','${naam}')"
    style="flex:1;padding:15px 6px;border-radius:17px;color:#fff;
      font-weight:bold;border:1px solid #4c3a8a;
      background:${chuna[group] === naam
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
    ${naam}</button>`;
const pankti = (naam, group, list) => `
  <div style="display:flex;justify-content:space-between;margin:16px 0 9px">
    <b style="font-size:19px">${naam}</b>
    <span style="color:#9a9ac2;font-size:13px">Chuno</span>
  </div>
  <div style="display:flex;gap:9px">
    ${list.map(x => chip(group, x)).join("")}
  </div>`;

function cover(k, unchai = 170){
  return `
    <div style="height:${unchai}px;border-radius:20px;display:grid;
         place-items:center;font-size:82px;
         background:radial-gradient(circle at 50% 35%,#7c3aed,${k.rang} 74%)">
      ${k.icon}</div>`;
}

window.openStory = () => {
  kholoPanel("Kahani", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="padding:20px;background:linear-gradient(145deg,#be123c,#6d28d9)">
        <b style="font-size:38px;font-style:italic">Kahani</b>
        <p style="margin:4px 0">Suno · Padho · Aage Badhao</p>
        <span style="padding:8px 14px;border:1px solid #ffffff88;
          border-radius:999px;font-size:13px">Roz nayi kahaniya →</span>
        <span style="font-size:72px;float:right">📖</span>
      </div>
      <div id="kahaniBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Meri","🎧"],["Suno","🎧"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="storyfoot-${n}" onclick="storyFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  storyFooter("Home");
};

window.kahaniChuno = (group, naam) => {
  chuna[group] = naam;
  storyFooter("Banao");
};

window.storyFooter = n => {
  ["Home","Banao","Meri","Suno","Community","Menu"].forEach(x => {
    const b = document.getElementById("storyfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  if(n !== "Suno"){ speechSynthesis.cancel(); sunRaha = false; }
  const box = document.getElementById("kahaniBeech");
  const k = communityWali ? communityKahani[abhiKahani] : kahaniya[abhiKahani];

  if(n === "Home") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:22px">Featured Kahani</b>
      <button onclick="storyFooter('Community')" style="background:none;
        border:none;color:#ec4899;font-weight:bold">Sabhi Dekhe ›</button>
    </div>
    <div style="position:relative;margin-top:12px">
      ${cover(kahaniya[0], 245)}
      <span style="position:absolute;top:13px;left:13px;padding:8px 14px;
        border-radius:999px;background:linear-gradient(90deg,#ec4899,#a855f7);
        font-weight:bold">👑 Aaj Ki Special</span>
      <b style="position:absolute;left:16px;bottom:16px;font-size:29px;
         text-shadow:0 3px 10px #000">${kahaniya[0].naam}</b>
    </div>
    <p style="color:#b9b9d6">📖 5 minute &nbsp; ★ 4.9 &nbsp; Umr 4-8</p>
    <button class="bigBtn" onclick="kahaniPadho(0)">▶ Jaari Rakhe</button>
    <p style="color:#9a9ac2">Page 12 / 24
      <span style="float:right">${kahaniya[0].padha}% padha</span></p>
    <div style="height:10px;background:#333;border-radius:99px">
      <div style="height:10px;border-radius:99px;
           background:linear-gradient(90deg,#a855f7,#ec4899);
           width:${kahaniya[0].padha}%"></div>
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">Category</b>
    <div style="display:flex;gap:9px;overflow:auto">
      ${["Jaadu","Dosti","Jaanwar","Space","Hansi","Seekh"].map(t => `
        <button onclick="chuna.type='${t}';storyFooter('Banao')"
          style="padding:14px 19px;border-radius:17px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;white-space:nowrap;
            background:${chuna.type === t
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${t}</button>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">
      Lokpriya Kahaniya</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
      ${communityKahani.map((x,i) => `
        <div onclick="communityKahaniPadho(${i})" style="cursor:pointer">
          ${cover(x, 125)}
          <b style="display:block;margin-top:8px">${x.naam}</b>
          <span style="color:#ffd54d;font-size:13px">★ 4.${7 + i}</span>
        </div>`).join("")}
    </div>`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#f43f5e,#9f1239)">
      <b style="font-size:34px;font-style:italic">Kahani</b>
      <p style="margin:5px 0">Aaj kaun si kahani sunau?</p>
      <span style="font-size:66px;float:right">🐼</span>
      <span style="padding:8px 13px;border:1px solid #ffffff88;
        border-radius:999px;font-size:13px">✦ Banao · Sunao · Haso</span>
    </div>
    <div style="display:flex;justify-content:space-between;margin:17px 0 9px">
      <b style="font-size:20px">✦ Kahani kis par sunau</b>
      <span style="color:#8ab4ff">0/120</span>
    </div>
    <textarea id="kahaniVishay" maxlength="120" style="min-height:105px"
      placeholder="Yahan apni kahani ka idea likho... jaise ek chhota panda aur uski dosti ki kahani"></textarea>
    <p style="color:#9a9ac2">Try karo:</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${["Chhota panda dost","Jaadu ki cycle","Chand par ghar"].map(m => `
        <button onclick="document.getElementById('kahaniVishay').value='${m}'"
          style="padding:12px 16px;border-radius:999px;background:#17172b;
                 border:1px solid #33335c;color:#fff">${m}</button>`).join("")}
    </div>
    ${pankti("Umr","umr",["Baccho","Bade"])}
    ${pankti("Type","type",["Jaadu","Dosti","Space","Hansi"])}
    ${pankti("Lambai","lambai",["Chhoti","Lambi"])}
    <button class="bigBtn gold" style="margin-top:17px"
      onclick="kahaniBanao()">📖 Kahani Sunao →</button>
    <p style="text-align:center;color:#9a9ac2">
      ✦ AI aapke liye ek nayi kahani banayega ✦</p>
    <div id="kahaniHalat"></div>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Meri Kahani · ${kahaniya.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="storyFooter('Banao')">+ Nayi Banao</button>
    </div>
    ${kahaniya.map((x,i) => `
      <div style="display:flex;gap:13px;padding:13px;margin:12px 0;
           border-radius:21px;background:#12122a;border:1px solid #33335c">
        <div style="width:34%">${cover(x, 130)}</div>
        <div style="flex:1">
          <b style="font-size:18px">${x.naam}</b><br>
          <span style="color:#c084fc;font-size:13px">${x.type} · ${x.umr}</span>
          <div style="height:8px;background:#333;border-radius:99px;margin:10px 0">
            <div style="height:8px;border-radius:99px;background:#ec4899;
              width:${x.padha}%"></div>
          </div>
          <div style="display:flex;gap:7px">
            <button class="bigBtn" onclick="kahaniPadho(${i})">▶ Suno</button>
            <button class="bigBtn ghost"
              onclick="communityKahaniDaalo(${i})">
              ${x.chhapa ? "✓ Community" : "Community"}</button>
          </div>
        </div>
      </div>`).join("")}`;

  if(n === "Suno") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;background:#fff7e8;color:#1e293b">
      <span style="padding:8px 15px;border-radius:999px;background:#fce7f3;
        color:#9d174d;font-weight:bold">📖 Hindi Kahani · ${k.umr} ke liye</span>
      <h1 style="text-align:center;font-size:32px;margin:17px 0">${k.naam}</h1>
      ${k.lekhak ? `<p style="text-align:center;color:#7c3aed">
        ${k.lekhak} ne likhi</p>` : ""}
      ${cover(k, 205)}
      <p style="font-size:${fontSize}px;line-height:1.9;white-space:pre-wrap">
        ${k.text}</p>
      <div style="display:flex;justify-content:center;align-items:center;gap:20px">
        <button onclick="kahaniSuno()" style="width:62px;height:62px;
          border-radius:50%;border:2px solid #a855f7;background:#fff;
          font-size:25px">🔊</button>
        <button onclick="raftaarBadlo()" style="padding:14px 18px;
          border-radius:999px;border:none;background:#11112b;color:#fff;
          font-weight:bold">${raftaar}x</button>
        <button onclick="sunnaBadlo()" style="width:78px;height:78px;
          border-radius:50%;border:none;color:#fff;font-size:29px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">
          ${sunRaha ? "❚❚" : "▶"}</button>
        <button onclick="fontBadlo()" style="width:62px;height:62px;
          border-radius:50%;border:none;background:#11112b;color:#fff;
          font-size:20px;font-weight:bold">A+</button>
      </div>
      <div style="height:9px;background:#e2e8f0;border-radius:99px;margin:17px 0">
        <div style="height:9px;width:${k.padha || 35}%;border-radius:99px;
             background:linear-gradient(90deg,#a855f7,#ec4899)"></div>
      </div>
      <p style="text-align:center;color:#64748b">
        ${sunRaha ? "● Suni ja rahi hai..." : "Suno dabao"}</p>
      <button class="bigBtn gold" onclick="aageKyaHua()">
        ✦ Aage Kya Hua →</button>
    </div>`;

  if(n === "Community"){
    const list = communityKahani.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.type === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:27px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">Sabki kahani yaha hai</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="storyFooter('Meri')">+ Apni Kahani Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Jaadu","Dosti","Hansi"].map(t => `
          <button onclick="communityKism='${t}';storyFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c;position:relative">
          ${x.lekhak === "Tum" ? `
            <span style="position:absolute;top:13px;left:13px;z-index:2;
              padding:7px 13px;border-radius:999px;background:#f59e0b;
              color:#111;font-size:12px;font-weight:bold">★ Meri Kahani</span>` : ""}
          <div style="display:flex;gap:14px">
            <div style="width:37%">${cover(x, 145)}</div>
            <div style="flex:1">
              <b style="font-size:19px">${x.naam}</b><br>
              <span style="color:#c084fc">${x.lekhak} ne likhi</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.type} · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px">
                ${x.text.slice(0, 95)}...</p>
            </div>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="width:auto;padding:12px 22px"
              onclick="communityKahaniPadho(${x.asli})">▶ Suno</button>
            <button onclick="kahaniPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="kahaniCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="kahaniBaanto('${x.naam}')" style="background:none;
              border:none;color:#fff">➦ Share</button>
          </div>
          <div id="kahanicomment-${x.asli}">
            ${khulaComment === x.asli ? kahaniCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">${kahaniya.length} kahani banayi</span></div>
    </div>
    ${[["Sone Ki Kahani","soneKiKahani()"],
       ["Awaaz Setting","alert('Awaaz Suno wale hisse me badlo')"],
       ["Meri Kahani","storyFooter('Meri')"],
       ["Community Dekho","storyFooter('Community')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

window.kahaniBanao = async () => {
  const vishay = document.getElementById("kahaniVishay").value.trim();
  if(!vishay) return alert("Kuch likho brother, kahani kis par hai");
  document.getElementById("kahaniHalat").innerHTML =
    "<p>Kahani ban rahi hai brother, ruk...</p>";
  let jawab;
  try{
    jawab = await askAI(
      "Is par " + chuna.type + " kahani likh, " + chuna.umr +
      " ke liye, " + (chuna.lambai === "Lambi" ? "lambi" : "chhoti") +
      ". Pehli line kahani ka naam, phir kahani, aakhir me ek seekh. " +
      "Vishay: " + vishay);
  }catch(e){
    jawab = vishay + "\nEk din ek chhota dost apne sapne ke peeche nikla. " +
      "Raaste me mushkil aayi, par dosti ne sab aasan kar diya.\n" +
      "Seekh: Dost saath ho toh har raasta aasan hai.";
  }
  const line = jawab.split("\n").filter(Boolean);
  kahaniya.unshift({
    naam:line[0].replace(/[*#]/g,"").slice(0,40),
    type:chuna.type, umr:chuna.umr, icon:"🐼✨", rang:"#831843",
    padha:0, text:line.slice(1).join("\n\n"), chhapa:false
  });
  communityWali = false;
  abhiKahani = 0;
  saveKahani();
  storyFooter("Suno");
};

window.aageKyaHua = async () => {
  const k = communityWali ? communityKahani[abhiKahani] : kahaniya[abhiKahani];
  alert("Aage ki kahani ban rahi hai brother, ruk");
  let jawab;
  try{
    jawab = await askAI(
      "Ye kahani aage badha, wahi kirdaar, naya mod la:\n" +
      k.text.slice(-1200));
  }catch(e){
    jawab = "Phir ek naya dost aaya aur kahani me naya rang aa gaya.";
  }
  k.text += "\n\n" + jawab;
  if(!communityWali) saveKahani(); else saveCommunity();
  storyFooter("Suno");
};

window.kahaniPadho = i => {
  communityWali = false;
  abhiKahani = i;
  storyFooter("Suno");
};
window.communityKahaniPadho = i => {
  communityWali = true;
  abhiKahani = i;
  storyFooter("Suno");
};
window.kahaniSuno = () => {
  const k = communityWali ? communityKahani[abhiKahani] : kahaniya[abhiKahani];
  speechSynthesis.cancel();
  const bol = new SpeechSynthesisUtterance(k.naam + ". " + k.text);
  bol.lang = "hi-IN";
  bol.rate = .92 * raftaar;
  bol.onend = () => { sunRaha = false; storyFooter("Suno"); };
  speechSynthesis.speak(bol);
  sunRaha = true;
  storyFooter("Suno");
};
window.sunnaBadlo = () => {
  if(sunRaha){
    speechSynthesis.cancel();
    sunRaha = false;
    storyFooter("Suno");
  } else kahaniSuno();
};
window.raftaarBadlo = () => {
  raftaar = raftaar >= 1.5 ? .75 : raftaar + .25;
  storyFooter("Suno");
};
window.fontBadlo = () => {
  fontSize = fontSize >= 23 ? 16 : fontSize + 2;
  storyFooter("Suno");
};
window.soneKiKahani = () => {
  chuna = { umr:"Baccho", type:"Jaadu", lambai:"Chhoti" };
  storyFooter("Banao");
  document.getElementById("kahaniVishay").value =
    "Chand aur taaro wali sone ki kahani";
};

window.communityKahaniDaalo = i => {
  const k = kahaniya[i];
  if(k.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return storyFooter("Community");
  }
  k.chhapa = true;
  communityKahani.unshift({
    naam:k.naam, lekhak:"Tum", type:k.type, icon:k.icon, rang:k.rang,
    pasand:0, pasandKiya:false, samay:"Abhi abhi",
    text:k.text, comment:[]
  });
  saveKahani(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Kahani Community me chali gayi brother.");
  storyFooter("Community");
};
window.kahaniPasand = i => {
  const x = communityKahani[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  storyFooter("Community");
};
function kahaniCommentHtml(x){
  const i = communityKahani.indexOf(x);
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
        <input id="kahanicommentIn-${i}" placeholder="Comment likho..." style="flex:1">
        <button onclick="kahaniCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.kahaniCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  storyFooter("Community");
};
window.kahaniCommentBhejo = i => {
  const input = document.getElementById("kahanicommentIn-" + i);
  if(!input.value.trim()) return;
  communityKahani[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  storyFooter("Community");
};
window.kahaniBaanto = async naam => {
  const baat = "Meri kahani padho: " + naam + " - Hamara AI Kahani";
  if(navigator.share) navigator.share({ title:naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
window.stopStory = () => speechSynthesis.cancel();
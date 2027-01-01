import { askAI } from "./brain-link.js";

let presentations = JSON.parse(localStorage.getItem("meriSlide") || "null") || [
  { naam:"Pani Bachao, Kal Bachao", type:"School", rang:"#0369a1",
    icon:"💧🌍", chhapa:false,
    slide:[
      ["Pani Bachao, Kal Bachao",["Har boond keemti hai","Aaj bachaya, kal kaam aaya"]],
      ["Pani Kyun Zaroori Hai?",["Peene ke liye","Kheti ke liye","Safai ke liye"]],
      ["Pani Barbaad Kahan Hota Hai?",["Nal khula rehna","Pipe leak hona","Zyada nahana"]],
      ["Hum Kya Kar Sakte Hai?",["Nal band karo","Balti se nahao","Ped lagao"]],
      ["Dhanyavaad",["Pani bachao, jeevan bachao","Sawal?"]]
    ]},
  { naam:"Mera Business Plan", type:"Business", rang:"#7c2d12",
    icon:"📈💼", chhapa:false,
    slide:[
      ["Mera Business Plan",["Naya idea, bada sapna"]],
      ["Problem",["Logo ko ye cheez chahiye"]],
      ["Hamara Hal",["Asaan aur sasta tareeka"]],
      ["Paisa Kaise Aayega?",["Bikri se","Seva se"]],
      ["Dhanyavaad",["Sawal?"]]
    ]}
];
let communitySlide = JSON.parse(localStorage.getItem("slideCommunity") || "null") || [
  { naam:"Climate Change - Causes, Effects & Solutions",
    bananeWala:"Aarav Sharma", type:"School", rang:"#0369a1", icon:"🌍🌱",
    pasand:248, pasandKiya:false, samay:"2 ghante pehle",
    baat:"Global warming ke karan, asar aur humein kya karna chahiye - easy slides ke saath.",
    slide:presentations[0].slide,
    comment:[["Sneha","Bahut achhi presentation! Slides bahut clean hai"]] },
  { naam:"Mera Business Plan 2025 - Startup Idea",
    bananeWala:"Priya Verma", type:"Business", rang:"#7c2d12", icon:"📈",
    pasand:186, pasandKiya:false, samay:"5 ghante pehle",
    baat:"Maine apne startup ke liye pura business plan banaya hai - market aur revenue model ke saath.",
    slide:presentations[1].slide, comment:[] },
  { naam:"Plastic Waste Management Project",
    bananeWala:"Rohan Gupta", type:"Project", rang:"#14532d", icon:"♻️",
    pasand:132, pasandKiya:false, samay:"1 din pehle",
    baat:"Hamare school project ke liye banayi gayi presentation - samasya aur samadhan ke saath.",
    slide:[
      ["Plastic Waste",["Samasya aur samadhan"]],
      ["Samasya",["Plastic har jagah hai"]],
      ["Samadhan",["Thaila leke jao","Plastic kam karo"]]
    ],
    comment:[["Sneha","Kaun se tool se banayi?"]] }
];
let abhiPres = 0, abhiSlide = 0, communityWali = false;
let chuna = { sankhya:"8", type:"School", bhasha:"Hindi" };
let communityKism = "Sab", khulaComment = 0, themeRang = "#ea580c";

const savePres = () =>
  localStorage.setItem("meriSlide", JSON.stringify(presentations));
const saveCommunity = () =>
  localStorage.setItem("slideCommunity", JSON.stringify(communitySlide));
const chip = (group, naam, icon = "") => `
  <button onclick="slideChuno('${group}','${naam}')"
    style="flex:1;padding:17px 6px;border-radius:19px;color:#fff;
      font-weight:bold;border:1px solid #4c3a8a;font-size:17px;
      background:${chuna[group] === naam
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
    ${icon} ${naam}${chuna[group] === naam ? " ✓" : ""}</button>`;
const pankti = (naam, group, list) => `
  <b style="display:block;font-size:20px;margin:18px 0 10px">${naam}</b>
  <div style="display:flex;gap:10px">
    ${list.map(([n,i]) => chip(group, n, i)).join("")}
  </div>`;

function slideDikhao(p, number, bada = false){
  const s = p.slide[number];
  return `
    <div style="border-radius:18px;overflow:hidden;background:#fff;
         color:#1e293b;min-height:${bada ? 330 : 150}px">
      <div style="padding:${bada ? 26 : 14}px;
           background:linear-gradient(145deg,${p.rang},${themeRang});
           color:#fff">
        <b style="font-size:${bada ? 32 : 18}px">${s[0]}</b>
        <span style="float:right;font-size:${bada ? 58 : 34}px">${p.icon}</span>
      </div>
      <div style="padding:${bada ? 24 : 13}px">
        ${s[1].map(point => `
          <p style="font-size:${bada ? 21 : 14}px;line-height:1.6;margin:9px 0">
            <span style="color:${themeRang}">●</span> ${point}</p>`).join("")}
        ${bada ? `
          <div style="display:flex;align-items:flex-end;gap:9px;height:90px;
               margin-top:16px">
            ${[35,55,45,75,95].map(h => `
              <div style="width:38px;height:${h}%;border-radius:8px 8px 0 0;
                background:linear-gradient(${themeRang},${p.rang})"></div>`).join("")}
          </div>` : ""}
      </div>
    </div>`;
}

window.openPpt = () => {
  kholoPanel("Slide AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#ea580c,#c2410c)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;background:#fff">📊</span>
        <div>
          <b style="font-size:27px">Slide <span style="color:#fde047">AI</span></b>
          <span style="display:block;opacity:.95;font-size:14px">
            Topic likho, presentation banao</span>
        </div>
        <span style="font-size:46px;margin-left:auto">🐼📊</span>
      </div>
      <div id="slideBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Slide","🖥️"],["Meri","📁"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="pptfoot-${n}" onclick="pptFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  pptFooter("Home");
};

window.slideChuno = (group, naam) => {
  chuna[group] = naam;
  pptFooter("Banao");
};

window.pptFooter = n => {
  ["Home","Banao","Slide","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("pptfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("slideBeech");
  const p = communityWali ? communitySlide[abhiPres] : presentations[abhiPres];
  abhiSlide = Math.min(abhiSlide, p.slide.length - 1);

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#ea580c,#c2410c)">
      <span style="padding:8px 14px;border:1px solid #ffffff88;
        border-radius:999px;font-size:13px">✦ Slide AI</span>
      <h1 style="font-size:34px;margin:15px 0 5px">
        Topic likho,<br><span style="color:#fde047">presentation ready!</span></h1>
      <p>AI se seconds me professional slides banayein</p>
      <span style="font-size:82px;float:right">🐼📊</span>
      <button onclick="pptFooter('Banao')" style="padding:14px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Abhi Try Karein →</button>
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">
      Template Chunein</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
      ${[["School","🎓","#0369a1"],["Business","💼","#7c2d12"],
         ["Project","📁","#14532d"]].map(([t,i,r]) => `
        <button onclick="chuna.type='${t}';pptFooter('Banao')"
          style="padding:20px 6px;border-radius:20px;color:#fff;
            background:#12122a;border:1px solid ${r}">
          <span style="font-size:40px;display:block">${i}</span>${t}
        </button>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">
      Featured Presentation</b>
    ${slideDikhao(presentations[0], 0)}
    <button class="bigBtn" style="margin-top:12px"
      onclick="slideDekho(0)">▶ Slide Dekho</button>
    <b style="display:block;font-size:21px;margin:19px 0 6px">Haal Ki</b>
    ${presentations.map((x,i) => presPankti(x,i)).join("")}`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#ea580c,#f59e0b)">
      <b style="font-size:34px">✦ Slide AI</b>
      <p style="margin:5px 0">Topic likho, presentation ready karo!</p>
      <span style="font-size:64px;float:right">📊</span>
    </div>
    <div style="display:flex;gap:9px;margin-top:15px">
      <button class="bigBtn ghost" onclick="pptFooter('Home')">
        ▦ Template</button>
      <button class="bigBtn">✦ BANAO</button>
    </div>
    <b style="display:block;font-size:20px;margin:18px 0 9px">
      📄 Presentation ka Topic</b>
    <textarea id="slideTopic" maxlength="100" style="min-height:105px"
      placeholder="Jaise Pani Bachao">Pani Bachao</textarea>
    ${pankti("▦ Slides ki Sankhya","sankhya",
      [["5",""],["8",""],["12",""]])}
    ${pankti("💼 Type Chunein","type",
      [["School","🎓"],["Business","💼"]])}
    ${pankti("🌐 Bhasha Chunein","bhasha",
      [["Hindi","हिंदी"],["English","A"]])}
    <button class="bigBtn gold" style="margin-top:19px"
      onclick="presentationBanao()">✦ Presentation Banao</button>
    <p style="text-align:center;color:#9a9ac2">
      ✦ AI aapke liye slides, design aur content banayega</p>
    <div style="display:flex;justify-content:space-around;color:#9a9ac2;
         font-size:13px">
      <span>⚡ Tez AI</span><span>🛡️ Ready to Present</span>
      <span>🖼️ Images Included</span>
    </div>
    <div id="slideHalat"></div>`;

  if(n === "Slide") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:20px">${p.naam}</b>
      <span style="padding:8px 14px;border-radius:999px;background:#312e81">
        Slide ${abhiSlide + 1} / ${p.slide.length}</span>
    </div>
    <div style="margin-top:13px">${slideDikhao(p, abhiSlide, true)}</div>
    <div style="display:flex;gap:10px;margin-top:14px">
      <button class="bigBtn ghost" onclick="slideBadlo(-1)">‹ Pichli</button>
      <button class="bigBtn" onclick="slideBadlo(1)">Agli ›</button>
      <button class="bigBtn gold" onclick="presentKaro()">▶ Present</button>
    </div>
    <div style="display:flex;gap:9px;overflow:auto;margin-top:15px">
      ${p.slide.map((s,i) => `
        <button onclick="abhiSlide=${i};pptFooter('Slide')"
          style="min-width:92px;padding:13px 7px;border-radius:14px;color:#fff;
            background:${p.rang};
            border:${i === abhiSlide ? "3px solid #f59e0b" : "1px solid #33335c"}">
          <b>${i + 1}</b><br><small>${s[0].slice(0,16)}</small>
        </button>`).join("")}
    </div>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Meri Presentation · ${presentations.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="pptFooter('Banao')">+ Nayi</button>
    </div>
    ${presentations.map((x,i) => `
      <div style="padding:13px;margin:13px 0;border-radius:21px;background:#12122a;
           border:1px solid #33335c">
        ${slideDikhao(x, 0)}
        <b style="display:block;margin-top:11px;font-size:18px">${x.naam}</b>
        <span style="color:#9a9ac2;font-size:13px">
          ${x.type} · ${x.slide.length} Slide</span>
        <div style="display:flex;gap:8px;margin-top:11px">
          <button class="bigBtn" onclick="slideDekho(${i})">▶ Dekho</button>
          <button class="bigBtn ghost"
            onclick="communitySlideDaalo(${i})">
            ${x.chhapa ? "✓ Community" : "Community"}</button>
          <button class="bigBtn ghost" onclick="slidePdf(${i})">PDF</button>
        </div>
      </div>`).join("")}`;

  if(n === "Community"){
    const list = communitySlide.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.type === communityKism);
    box.innerHTML = `
      <div style="padding:21px;border-radius:23px;
           background:linear-gradient(145deg,#ea580c,#c2410c)">
        <b style="font-size:29px">Slide AI se Presentation Banao</b>
        <p style="margin:5px 0">AI se seconds me professional slides banayein!</p>
        <span style="font-size:62px;float:right">📊</span>
        <button onclick="pptFooter('Banao')" style="padding:11px 17px;
          border-radius:999px;border:none;background:#fff;font-weight:bold">
          Abhi Try Karein ›</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;
           margin-top:17px">
        <div><b style="font-size:28px">Community 👥</b>
          <p style="color:#9a9ac2;margin:3px 0">
            Dusron ki presentations dekho, seekho aur share karo</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="pptFooter('Meri')">⬆ Apni Presentation Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","School","Business","Project"].map(t => `
          <button onclick="communityKism='${t}';pptFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          <div style="display:flex;gap:14px">
            <div style="width:40%">${slideDikhao(x, 0)}</div>
            <div style="flex:1">
              ${x.bananeWala === "Tum" ? `
                <span style="padding:7px 13px;border-radius:999px;
                  background:#f59e0b;color:#111;font-size:12px;font-weight:bold">
                  ★ Meri Presentation</span>` : ""}
              <b style="display:block;font-size:18px;margin-top:7px">${x.naam}</b>
              <span style="color:#c084fc">${x.bananeWala} ne banayi</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.type} · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px">${x.baat}</p>
            </div>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="width:auto;padding:12px 20px;
              background:linear-gradient(145deg,#ea580c,#c2410c)"
              onclick="communitySlideDekho(${x.asli})">▶ Slide Dekho</button>
            <button onclick="slidePasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="slideCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="slideBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="slidecomment-${x.asli}">
            ${khulaComment === x.asli ? slideCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#ea580c,#f59e0b)">
      <b style="font-size:34px">📊 Slide AI</b>
      <p style="margin:5px 0">Banaye smart presentation</p>
      <button onclick="pptFooter('Banao')" style="float:right;padding:11px 17px;
        border-radius:999px;border:none;background:#ffffff44;color:#fff;
        font-weight:bold">Try Now →</button>
    </div>
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         margin-top:14px;border-radius:22px;background:#12122a;
         border:1px solid #33335c">
      <span style="font-size:58px">🐼📊</span>
      <div><b style="font-size:24px">Khiladi</b><br>
        <span style="color:#9a9ac2">presentations
          <b style="padding:4px 11px;border-radius:9px;background:#6d28d9">
            ${presentations.length}</b></span><br>
        <span style="color:#9a9ac2">Free Plan · ${presentations.length} Slides Created 👑</span></div>
    </div>
    <div style="display:flex;justify-content:space-between;margin:18px 0 8px">
      <b style="font-size:23px">▮ MENU</b>
      <span style="color:#c084fc">v2.4.1</span>
    </div>
    ${[["🎨","Theme Badlo","Theme Badlo","themeBadlo()"],
       ["📄","PDF Download","PDF Download","slidePdf(" + abhiPres + ")"],
       ["🎤","Bolne Ki Taiyaari","Bolne Ki Taiyaari","bolneKiTaiyaari()"],
       ["⚙️","Setting","Setting","alert('Setting baad me aayegi')"],
       ["🔥","Firebase Save","Firebase Save",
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
      <b>☁️ Apna data surakshit rakhe</b>
      <p style="color:#8ab4ff">Save presentations to Firebase cloud</p>
    </div>
    <div id="slideMenuAndar"></div>`;
};

function presPankti(x, i){
  return `
    <div style="display:flex;gap:13px;align-items:center;padding:12px;margin:10px 0;
         border-radius:19px;background:#12122a;border:1px solid #33335c">
      <div style="width:92px">${slideDikhao(x, 0)}</div>
      <div style="flex:1"><b>${x.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${x.type} · ${x.slide.length} Slide</span></div>
      <button class="bigBtn" style="width:auto;padding:11px 17px"
        onclick="slideDekho(${i})">▶</button>
    </div>`;
}

window.presentationBanao = async () => {
  const topic = document.getElementById("slideTopic").value.trim();
  if(!topic) return alert("Topic likho brother");
  document.getElementById("slideHalat").innerHTML =
    "<p>Presentation ban rahi hai brother, ruk...</p>";
  let jawab;
  try{
    jawab = await askAI(
      topic + " par " + chuna.type + " presentation banao, " +
      chuna.sankhya + " slide, " + chuna.bhasha + " me. " +
      "Har slide is tarah: SLIDE: title | point 1 | point 2 | point 3");
  }catch(e){
    jawab = "SLIDE: " + topic + " | Shuruaat | Kyun zaroori hai" +
      "\nSLIDE: Asli Baat | Pehla point | Dusra point" +
      "\nSLIDE: Dhanyavaad | Sawal?";
  }
  const slide = jawab.split(/SLIDE:/i).slice(1).map(h => {
    const p = h.split("|").map(x => x.trim()).filter(Boolean);
    return [p[0] || topic, p.slice(1).length ? p.slice(1) : ["Point yaha hai"]];
  });
  presentations.unshift({
    naam:topic, type:chuna.type, rang:"#0369a1", icon:"📊",
    chhapa:false, slide:slide.length ? slide : presentations[0].slide
  });
  communityWali = false;
  abhiPres = 0; abhiSlide = 0;
  savePres();
  pptFooter("Slide");
};

window.slideDekho = i => {
  communityWali = false;
  abhiPres = i; abhiSlide = 0;
  pptFooter("Slide");
};
window.communitySlideDekho = i => {
  communityWali = true;
  abhiPres = i; abhiSlide = 0;
  pptFooter("Slide");
};
window.slideBadlo = d => {
  const p = communityWali ? communitySlide[abhiPres] : presentations[abhiPres];
  abhiSlide = Math.max(0, Math.min(p.slide.length - 1, abhiSlide + d));
  pptFooter("Slide");
};
window.presentKaro = () => {
  const p = communityWali ? communitySlide[abhiPres] : presentations[abhiPres];
  speechSynthesis.cancel();
  p.slide.forEach(s => {
    const bol = new SpeechSynthesisUtterance(
      s[0] + ". " + s[1].join(". "));
    bol.lang = "hi-IN"; bol.rate = .92;
    speechSynthesis.speak(bol);
  });
  alert("Present shuru brother, awaaz slide padhegi.");
};
window.slidePdf = i => {
  const p = presentations[i] || presentations[abhiPres];
  const w = window.open("", "_blank");
  w.document.write(`<div style="font-family:Arial;max-width:760px;margin:auto">
    ${p.slide.map((s,n) => slideDikhao(p, n, true) + "<br>").join("")}
  </div>`);
  w.document.close();
  w.print();
};
window.themeBadlo = () => {
  const rang = ["#ea580c","#2563eb","#059669","#9333ea","#db2777"];
  themeRang = rang[(rang.indexOf(themeRang) + 1) % rang.length];
  pptFooter("Slide");
};
window.bolneKiTaiyaari = async () => {
  const box = document.getElementById("slideMenuAndar");
  box.innerHTML = "<p>Taiyaari ban rahi hai...</p>";
  try{
    const jawab = await askAI(
      presentations[abhiPres].naam +
      " presentation bolne ke liye har slide par 2 line Hindi me do.");
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.75">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};

window.communitySlideDaalo = i => {
  const p = presentations[i];
  if(p.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return pptFooter("Community");
  }
  p.chhapa = true;
  communitySlide.unshift({
    naam:p.naam, bananeWala:"Tum", type:p.type, rang:p.rang, icon:p.icon,
    pasand:0, pasandKiya:false, samay:"Abhi abhi",
    baat:"Meri banayi presentation", slide:p.slide, comment:[]
  });
  savePres(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Presentation Community me chali gayi brother.");
  pptFooter("Community");
};
window.slidePasand = i => {
  const x = communitySlide[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  pptFooter("Community");
};
function slideCommentHtml(x){
  const i = communitySlide.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#7c2d12">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="slidecommentIn-${i}" placeholder="Comment likho..."
          style="flex:1">
        <button onclick="slideCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#ea580c,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.slideCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  pptFooter("Community");
};
window.slideCommentBhejo = i => {
  const input = document.getElementById("slidecommentIn-" + i);
  if(!input.value.trim()) return;
  communitySlide[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  pptFooter("Community");
};
window.slideBaanto = async () => {
  const p = communityWali ? communitySlide[abhiPres] : presentations[abhiPres];
  const baat = "Meri presentation dekho: " + p.naam;
  if(navigator.share) navigator.share({ title:p.naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
window.stopPpt = () => speechSynthesis.cancel();
import { askAI, makeImage } from "./brain-link.js";

let books = JSON.parse(localStorage.getItem("meriBooks") || "null") || [
  { naam:"Panda Ki Duniya", type:"Kahani", icon:"🐼", rang:"#16a34a",
    chapterNaam:["Ek Naya Dost","Nadi Ke Paar","Jaadu Ka Ped"],
    chapter:["Ek hare bhare baans ke jungle me chhota sa panda Chintu rehta tha. Wo bada hi pyaara tha. Ek din use nadi ke paar ek nayi pahadi dikhi.",
             "Chintu nadi ke paas gaya. Ek kachhua aaya aur bola, meri peeth par baith jao. Chintu nadi paar ho gaya.",
             "Pahadi par jaadu ka ped tha. Uske phal khate hi Chintu ko janwaron ki bhasha samajh aane lagi."],
    padha:0, cover:null, chhapa:false },
  { naam:"Chalaak Lomdi", type:"Kahani", icon:"🦊", rang:"#ea580c",
    chapterNaam:["Lomdi Ki Chaal"],
    chapter:["Jungle me ek chalaak lomdi rehti thi. Usne sher ko bewakoof banane ki sochi, par khud phas gayi."],
    padha:0, cover:null, chhapa:false }
];

let community = JSON.parse(localStorage.getItem("bookCommunity2") || "null") || [
  { naam:"Udaan", lekhak:"Priya", type:"Kahani", icon:"🕊️", rang:"#2563eb",
    pasand:128, pasandKiya:false, samay:"1 din pehle",
    chapterNaam:["Pehli Udaan"],
    chapter:["Ek chhoti chidiya thi jo udne se darti thi. Ek din tez hawa aayi. Girte girte usne pankh phailaye aur pehli baar ud gayi."],
    comment:[["Rahul","Bahut badhiya kahani hai bhai"],
             ["Anjali","Agla chapter kab aayega?"]] },
  { naam:"Chand Ka Ghar", lekhak:"Sneha", type:"Kavita", icon:"🌙", rang:"#9333ea",
    pasand:214, pasandKiya:false, samay:"3 din pehle",
    chapterNaam:["Chand Tak"],
    chapter:["Meera har raat chand ko dekhti thi. Ek raat chand ki roshni se ek seedhi bani. Wo chadh gayi aur chand par ek chhota sa ghar mila."],
    comment:[["Arman","Sapne jaisi book hai"]] },
  { naam:"Subah Ki Taakat", lekhak:"Arman", type:"Motivation", icon:"☀️", rang:"#0f766e",
    pasand:87, pasandKiya:false, samay:"5 din pehle",
    chapterNaam:["Pehla Kadam"],
    chapter:["Jo subah jeet gaya, wo din jeet gaya. Chhota kadam roz lo, bada badlav apne aap aayega."],
    comment:[] },
  { naam:"Gaon Ka Hero", lekhak:"Rahul", type:"Upanyas", icon:"🦸", rang:"#dc2626",
    pasand:96, pasandKiya:false, samay:"1 hafta pehle",
    chapterNaam:["Hero Aaya"],
    chapter:["Gaon me ek ladka tha, naam Veer. Jab nadi me baadh aayi toh usi ne sabko unchi jagah par pahuchaya."],
    comment:[["Priya","Veer bada bahadur hai"]] }
];

let abhiBook = 0, abhiChapter = 0, fontSize = 17;
let padhRahaCommunity = false, communityKism = "Sab";
let khulaComment = 0;
let chuna = { type:"Kahani", chapter:"5", bhasha:"Hindi" };

const saveBooks = () => localStorage.setItem("meriBooks", JSON.stringify(books));
const saveCommunity = () =>
  localStorage.setItem("bookCommunity2", JSON.stringify(community));
const chip = (group, naam) => `
  <button onclick="bookChuno('${group}','${naam}')"
    style="padding:11px 17px;border-radius:999px;color:#fff;font-weight:bold;
      border:1px solid #4c3a8a;
      background:${chuna[group] === naam
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
    ${naam}</button>`;
const pankti = (naam, group, list) => `
  <div style="display:flex;align-items:center;gap:8px;margin:12px 0;flex-wrap:wrap">
    <b style="width:64px">${naam}</b>
    ${list.map(x => chip(group, x)).join("")}
  </div>`;

function coverCard(b, bada = false){
  return `
    <div style="border-radius:19px;overflow:hidden;height:${bada ? 210 : 150}px;
         background:linear-gradient(160deg,${b.rang},#11112b)">
      ${b.cover ? `<img src="${b.cover}" style="width:100%;height:100%;
        object-fit:cover">` : `
        <div style="text-align:center;padding-top:${bada ? 26 : 14}px">
          <div style="font-size:${bada ? 82 : 58}px">${b.icon}</div>
          <b style="font-size:${bada ? 23 : 17}px;padding:0 8px;display:block;
             text-shadow:0 2px 8px #000">${b.naam}</b>
        </div>`}
    </div>`;
}

window.openBook = () => {
  kholoPanel("Book AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#f59e0b,#ea580c)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4da.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:24px;display:block">Book AI</b>
          <span style="opacity:.95;font-size:14px">Apni book likhwao, sabko padhao</span>
        </div>
        <span style="font-size:52px;margin-left:auto">📖</span>
      </div>
      <div id="bookBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Meri","▤"],["Padho","📖"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="bookfoot-${n}" onclick="bookFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  bookFooter("Home");
};

window.bookChuno = (group, naam) => { chuna[group] = naam; bookFooter("Banao"); };

window.bookFooter = n => {
  ["Home","Banao","Meri","Padho","Community","Menu"].forEach(x => {
    const b = document.getElementById("bookfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  speechSynthesis.cancel();
  const box = document.getElementById("bookBeech");
  const b = padhRahaCommunity ? community[abhiBook] : books[abhiBook];

  if(n === "Home") box.innerHTML = `
    <div style="padding:20px;border-radius:24px;
         background:linear-gradient(145deg,#f97316,#b45309)">
      <b style="font-size:29px">Book AI</b>
      <p style="margin:6px 0 14px">Book banao, Community me daalo, sab padhenge</p>
      <button onclick="bookFooter('Banao')" style="padding:12px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Abhi Banao →</button>
      <span style="font-size:64px;float:right">📚</span>
    </div>
    <b style="display:block;font-size:20px;margin:19px 0 11px">
      Community Me Chal Rahi Hai</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
      ${community.slice(0,3).map((x,i) => `
        <div onclick="communityPadho(${i})" style="cursor:pointer">
          ${coverCard(x)}
          <b style="display:block;margin-top:8px">${x.naam}</b>
          <span style="color:#9a9ac2;font-size:13px">${x.lekhak}</span><br>
          <span style="color:#ec4899;font-size:13px">♥ ${x.pasand}</span>
        </div>`).join("")}
    </div>
    <button class="bigBtn" style="margin-top:15px"
      onclick="bookFooter('Community')">Community Dekho</button>`;

  if(n === "Banao") box.innerHTML = `
    <b style="font-size:19px">Book kis par likhu?</b>
    <input id="bookVishay" placeholder="Jaise Ek ladka aur uska panda dost"
      style="margin:11px 0">
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${["Ek ladka aur panda","Gaon se sheher","Chand par ghar"].map(m => `
        <button onclick="document.getElementById('bookVishay').value='${m}'"
          style="padding:10px 15px;border-radius:999px;background:#17172b;
                 border:1px solid #33335c;color:#fff">${m}</button>`).join("")}
    </div>
    ${pankti("Type","type",["Kahani","Kavita","Motivation","Upanyas","Baccho"])}
    ${pankti("Chapter","chapter",["3","5","10"])}
    ${pankti("Bhasha","bhasha",["Hindi","Hinglish","English"])}
    <button class="bigBtn gold" onclick="bookBanao()">Book Banao →</button>
    <div id="bookHalat"></div>`;

  if(n === "Meri") box.innerHTML = `
    <b style="font-size:20px">Meri Bookshelf · ${books.length} book</b>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:13px;margin-top:14px">
      ${books.map((x,i) => `
        <div style="padding:11px;border-radius:21px;background:#12122a;
             border:1px solid #33335c">
          ${coverCard(x)}
          <b style="display:block;margin-top:10px">${x.naam}</b>
          <span style="color:#9a9ac2;font-size:13px">
            ${x.type} · ${x.chapter.length} Chapter</span>
          <button class="bigBtn" onclick="bookPadho(${i})">▶ Padho</button>
          <button class="bigBtn ghost" onclick="aageLikho(${i})">✎ Aage Likho</button>
          <button class="bigBtn ${x.chhapa ? "ghost" : "gold"}"
            onclick="communityMeDaalo(${i})">
            ${x.chhapa ? "✓ Community Me Hai" : "Community Me Daalo"}</button>
        </div>`).join("")}
    </div>`;

  if(n === "Community"){
    const list = community
      .map((x,i) => ({...x, asliNumber:i}))
      .filter(x => communityKism === "Sab" || x.type === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:27px">Community</b>
        <button class="bigBtn gold" style="width:auto;padding:12px 17px"
          onclick="bookFooter('Meri')">+ Apni Book Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Kahani","Kavita","Motivation","Upanyas"].map(k => `
          <button onclick="communityKism='${k}';bookFooter('Community')"
            style="padding:12px 19px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:14px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c;position:relative">
          ${x.lekhak === "Tum" ? `
            <span style="position:absolute;top:13px;left:13px;z-index:2;
              padding:7px 13px;border-radius:999px;background:#f59e0b;
              color:#111;font-size:12px;font-weight:bold">★ Meri Book</span>` : ""}
          <div style="display:flex;gap:14px">
            <div style="width:37%">${coverCard(x)}</div>
            <div style="flex:1">
              <b style="font-size:20px">${x.naam}</b><br>
              <span style="color:#c084fc">${x.lekhak} ne likhi</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.type} · ${x.chapter.length} Chapter · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px;line-height:1.55">
                ${x.chapter[0].slice(0, 105)}...</p>
            </div>
          </div>
          <div style="display:flex;gap:9px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="flex:1"
              onclick="communityPadho(${x.asliNumber})">▶ Padho</button>
            <button onclick="pasandKaro(${x.asliNumber})"
              style="background:none;border:none;color:#fff;font-size:16px">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="commentKholo(${x.asliNumber})"
              style="background:none;border:none;color:#fff;font-size:16px">
              💬 ${x.comment.length}</button>
            <button onclick="bookBaanto('${x.naam}')"
              style="background:none;border:none;color:#fff;font-size:21px">➦</button>
          </div>
          <div id="comment-${x.asliNumber}">
            ${khulaComment === x.asliNumber ? commentHtml(x) : ""}
          </div>
        </div>`).join("") || "<p style='color:#9a9ac2'>Is kism ki book abhi nahi hai.</p>"}`;
  }

  if(n === "Padho"){
    abhiChapter = Math.min(abhiChapter, b.chapter.length - 1);
    box.innerHTML = `
      <div style="padding:22px;border-radius:24px;background:#fff7e8;color:#1e293b">
        <span style="padding:7px 13px;border-radius:999px;background:#fde68a;
          font-size:13px;font-weight:bold">📖 ${b.type}</span>
        <span style="font-size:64px;float:right">${b.icon}</span>
        <h1 style="margin:16px 0 2px;font-size:31px">${b.naam}</h1>
        ${b.lekhak ? `<p style="color:#7c3aed;margin:0">${b.lekhak} ne likhi</p>` : ""}
        <b style="color:#b45309;font-size:20px">Chapter ${abhiChapter + 1}</b>
        <p style="color:#475569;margin:3px 0">${b.chapterNaam[abhiChapter] || ""}</p>
        <p style="font-size:${fontSize}px;line-height:1.85;white-space:pre-wrap">
          ${b.chapter[abhiChapter]}</p>
        <button class="bigBtn" onclick="bookSuno()">🔊 Suno</button>
      </div>
      <div style="display:flex;gap:10px;margin-top:13px">
        <button class="bigBtn ghost" onclick="chapterBadlo(-1)">‹ Pichla</button>
        <button class="bigBtn" onclick="chapterBadlo(1)">Agla ›</button>
      </div>
      <p style="color:#9a9ac2">Chapter ${abhiChapter + 1} / ${b.chapter.length}</p>`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">
          ${books.length} book · ${books.filter(x => x.chhapa).length} Community me
        </span></div>
    </div>
    ${[["Cover Banao","coverBanao()"],
       ["PDF Banao","bookPdf()"],
       ["Community Dekho","bookFooter('Community')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

function commentHtml(x){
  const i = community.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:40px;height:40px;border-radius:50%;display:grid;
            place-items:center;background:linear-gradient(145deg,#312e81,#17172b)">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b> &nbsp;${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="commentIn-${i}" placeholder="Comment likhein" style="flex:1">
        <button onclick="commentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}

window.communityMeDaalo = i => {
  const b = books[i];
  if(b.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return bookFooter("Community");
  }
  b.chhapa = true;
  community.unshift({
    naam:b.naam, lekhak:"Tum", type:b.type, icon:b.icon, rang:b.rang,
    cover:b.cover, pasand:0, pasandKiya:false, samay:"Abhi abhi",
    chapter:b.chapter, chapterNaam:b.chapterNaam, comment:[]
  });
  saveBooks(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert(b.naam + " Community me chali gayi brother.");
  bookFooter("Community");
  setTimeout(() => {
    community[0].pasand += 3;
    community[0].comment.push(
      ["Rahul","Bahut badhiya kahani hai bhai"],
      ["Anjali","Agla chapter kab aayega?"]);
    saveCommunity();
    bookFooter("Community");
  }, 5000);
};

window.communityPadho = i => {
  padhRahaCommunity = true;
  abhiBook = i; abhiChapter = 0;
  bookFooter("Padho");
};
window.pasandKaro = i => {
  const x = community[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  bookFooter("Community");
};
window.commentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  bookFooter("Community");
};
window.commentBhejo = i => {
  const input = document.getElementById("commentIn-" + i);
  if(!input.value.trim()) return;
  community[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  bookFooter("Community");
};
window.bookBaanto = async naam => {
  const baat = "Meri book padho: " + naam + " - Hamara AI Book Community";
  if(navigator.share) navigator.share({ title:naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};

window.bookBanao = async () => {
  const vishay = document.getElementById("bookVishay").value.trim();
  if(!vishay) return alert("Kuch likho bhai, book kis par hai");
  document.getElementById("bookHalat").innerHTML =
    "<p>Book likhi ja rahi hai bhai, ruk...</p>";
  let jawab;
  try{
    jawab = await askAI(
      "Is par " + chuna.type + " book likh, " + chuna.bhasha + " me. " +
      "Pehli line book ka naam. Phir " + chuna.chapter + " chapter, " +
      "har chapter is tarah shuru kar: CHAPTER: naam, phir kahani. " +
      "Vishay: " + vishay);
  }catch(e){
    jawab = vishay + "\nCHAPTER: Shuruaat\nEk din ek chhota sa dost " +
      "apne sapne ke peeche nikla.";
  }
  const hisse = jawab.split(/CHAPTER:/i);
  const naam = hisse[0].split("\n")[0].replace(/[*#]/g,"").trim() || vishay;
  const chapter = [], chapterNaam = [];
  hisse.slice(1).forEach(h => {
    const line = h.trim().split("\n");
    chapterNaam.push(line[0].trim());
    chapter.push(line.slice(1).join("\n").trim());
  });
  if(!chapter.length){ chapter.push(jawab); chapterNaam.push("Shuruaat"); }
  books.unshift({
    naam, type:chuna.type, icon:"📖",
    rang:["#16a34a","#ea580c","#2563eb","#9333ea"][books.length % 4],
    chapter, chapterNaam, padha:0, cover:null, chhapa:false
  });
  padhRahaCommunity = false;
  abhiBook = 0; abhiChapter = 0;
  saveBooks();
  alert(naam + " ban gayi brother.");
  bookFooter("Padho");
};

window.aageLikho = async i => {
  padhRahaCommunity = false;
  abhiBook = i;
  const b = books[i];
  alert("Agla chapter likha ja raha hai bhai, ruk");
  let jawab;
  try{
    jawab = await askAI(
      "Ye book aage badha. Pehli line naye chapter ka naam, phir kahani:\n" +
      b.chapter[b.chapter.length - 1].slice(-1200));
  }catch(e){
    jawab = "Naya Mod\nKahani me ek naya dost aaya.";
  }
  const line = jawab.split("\n").filter(Boolean);
  b.chapterNaam.push(line[0]);
  b.chapter.push(line.slice(1).join("\n"));
  saveBooks();
  abhiChapter = b.chapter.length - 1;
  bookFooter("Padho");
};

window.bookPadho = i => {
  padhRahaCommunity = false;
  abhiBook = i;
  abhiChapter = books[i].padha || 0;
  bookFooter("Padho");
};
window.chapterBadlo = d => {
  const b = padhRahaCommunity ? community[abhiBook] : books[abhiBook];
  abhiChapter = Math.max(0, Math.min(b.chapter.length - 1, abhiChapter + d));
  if(!padhRahaCommunity){ b.padha = abhiChapter; saveBooks(); }
  bookFooter("Padho");
};
window.fontBadlo = d => {
  fontSize = Math.max(14, Math.min(24, fontSize + d));
  bookFooter("Padho");
};
window.bookSuno = () => {
  speechSynthesis.cancel();
  const b = padhRahaCommunity ? community[abhiBook] : books[abhiBook];
  const bol = new SpeechSynthesisUtterance(
    b.naam + ". Chapter " + (abhiChapter + 1) + ". " + b.chapter[abhiChapter]);
  bol.lang = "hi-IN"; bol.rate = .92;
  speechSynthesis.speak(bol);
};
window.coverBanao = async () => {
  const b = books[abhiBook];
  alert("Cover ban raha hai bhai, ruk");
  try{
    b.cover = await makeImage(
      "children book cover, " + b.naam + ", cute panda adventure, " +
      "colorful, no text, portrait");
    saveBooks();
    bookFooter("Meri");
  }catch(e){ alert("Cover nahi bana bhai"); }
};
window.bookPdf = () => {
  const b = padhRahaCommunity ? community[abhiBook] : books[abhiBook];
  const w = window.open("", "_blank");
  const pre = w.document.createElement("pre");
  pre.style.cssText =
    "font-family:Arial;white-space:pre-wrap;padding:32px;line-height:1.8";
  pre.innerText = b.naam + "\n\n" + b.chapter.map((c,i) =>
    "Chapter " + (i + 1) + ": " + (b.chapterNaam[i] || "") + "\n\n" + c
  ).join("\n\n");
  w.document.body.appendChild(pre);
  w.document.close();
  w.print();
};
window.stopBook = () => speechSynthesis.cancel();
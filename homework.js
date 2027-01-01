import { askAI } from "./brain-link.js";

let mereSawal = JSON.parse(localStorage.getItem("padhaiSawal") || "null") || [
  { sawal:"Ek samkon tribhuj ki bhuja 6 cm aur 8 cm hai. Karn kitna hoga?",
    subject:"Maths", classNaam:"10", samay:"Aaj",
    jawab:"Step 1: Samkon tribhuj hai, isliye Pythagoras pramey lagega.\nStep 2: Sutra, Karn ka varg = Aadhar ka varg + Lamb ka varg.\nStep 3: Maan rakho, 6 ka varg 36, 8 ka varg 64.\nStep 4: Jod = 36 + 64 = 100.\nStep 5: Vargmool lo, 100 ka vargmool 10.\nAakhri Jawab: Karn = 10 cm" },
  { sawal:"Photosynthesis kya hai?",
    subject:"Science", classNaam:"8", samay:"Kal",
    jawab:"Paudha suraj ki roshni, paani aur hawa ki carbon dioxide se apna khana banata hai. Isi ko photosynthesis kehte hai.\nAakhri Jawab: Paudhe ka khana banane ka tareeka photosynthesis hai." }
];
let communitySawal = JSON.parse(localStorage.getItem("padhaiCommunity") || "null") || [
  { puchneWala:"Rahul Sharma", classNaam:"Class 10", subject:"Maths",
    samay:"2 ghante pehle", pasand:24, pasandKiya:false,
    sawal:"Sin 60 + Cos 30 ka value kya hoga? Step by step samjhao, kal test hai",
    jawab:"Sin 60 = root 3 / 2 aur Cos 30 = root 3 / 2. Dono jodne par root 3 aayega.",
    comment:[["Priya Singh","Trick yaad kar lo, dono ka value ek jaisa hai"]] },
  { puchneWala:"Ananya Verma", classNaam:"Class 9", subject:"Science",
    samay:"5 ghante pehle", pasand:56, pasandKiya:false,
    sawal:"Photosynthesis ke liye kaun kaun si cheezein zaroori hoti hai?",
    jawab:"Hara paudha, suraj ki roshni, paani aur carbon dioxide.",
    comment:[] },
  { puchneWala:"Aman Gupta", classNaam:"Class 11", subject:"English",
    samay:"1 din pehle", pasand:18, pasandKiya:false,
    sawal:"Reported Speech me He said, I am happy ko indirect kaise banayenge?",
    jawab:"He said that he was happy. Said ke baad that lagega aur am ka was ho jayega.",
    comment:[["Priya Singh","Yahi trick hai, example se clear ho gaya"]] }
];
const QUIZ = [
  { sawal:"3/4 + 5/8 = ?", vikalp:["1 3/8","1 1/4","1 1/2","7/8"],
    sahi:0, samjho:"3/4 = 6/8, phir 6/8 + 5/8 = 11/8 = 1 3/8" },
  { sawal:"15 ka 20% kitna hota hai?", vikalp:["2","3","5","20"],
    sahi:1, samjho:"15 x 20 / 100 = 3" },
  { sawal:"Paani ka formula kya hai?", vikalp:["CO2","O2","H2O","NaCl"],
    sahi:2, samjho:"2 Hydrogen aur 1 Oxygen milke H2O banta hai" },
  { sawal:"Bharat ki rajdhani kahan hai?",
    vikalp:["Mumbai","Kolkata","Chennai","New Delhi"],
    sahi:3, samjho:"Bharat ki rajdhani New Delhi hai" }
];
let abhiSawal = 0, chunaSubject = "Maths", chuniClass = "10";
let communityKism = "Sab", khulaComment = 0;
let quizNumber = 0, quizScore = 0, chunaJawab = -1, sahiKitne = 0;

const saveSawal = () =>
  localStorage.setItem("padhaiSawal", JSON.stringify(mereSawal));
const saveCommunity = () =>
  localStorage.setItem("padhaiCommunity", JSON.stringify(communitySawal));

window.openHomework = () => {
  kholoPanel("Padhai AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#1d4ed8,#065f46)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;background:#fff">📚</span>
        <div>
          <b style="font-size:25px;display:block">
            Padhai <span style="color:#38bdf8">AI</span></b>
          <span style="opacity:.95;font-size:14px">
            Padho · Samjho · Aage Badho</span>
        </div>
        <span style="font-size:48px;margin-left:auto">🐼🎓</span>
      </div>
      <div id="padhaiBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Sawal","?"],["Samjho","💡"],["Practice","◎"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="hwfoot-${n}" onclick="homeworkFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  homeworkFooter("Home");
};

window.homeworkFooter = n => {
  ["Home","Sawal","Samjho","Practice","Community","Menu"].forEach(x => {
    const b = document.getElementById("hwfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("padhaiBeech");
  const s = mereSawal[abhiSawal];

  if(n === "Home") box.innerHTML = `
    <div style="padding:21px;border-radius:24px;
         background:linear-gradient(145deg,#1e40af,#065f46)">
      <b style="font-size:29px">Sawal puchho,<br>
        <span style="color:#fde047">jawab pao</span></b>
      <p>Photo bhejo ya likho, step by step samjha dunga.</p>
      <span style="font-size:72px;float:right">🐼📚</span>
      <button onclick="homeworkFooter('Sawal')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Sawal Puchho →</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;
         padding:16px;margin-top:14px;border-radius:21px;background:#12122a;
         border:1px solid #f97316">
      <b style="font-size:20px">🔥 5 din ki streak</b>
      <span style="color:#fbbf24;font-weight:bold">⭐ ${quizScore} point</span>
    </div>
    <b style="display:block;font-size:21px;margin:18px 0 11px">Subject Chuno</b>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
      ${[["Maths","∑","#2563eb"],["Science","⚛️","#16a34a"],
         ["English","A","#9333ea"],["Hindi","अ","#ea580c"]].map(([t,i,r]) => `
        <button onclick="chunaSubject='${t}';homeworkFooter('Sawal')"
          style="padding:19px 3px;border-radius:20px;color:#fff;
            background:#12122a;border:1px solid ${r}">
          <span style="font-size:36px;display:block">${i}</span>${t}
        </button>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 6px">
      Haal Ke Sawal</b>
    ${mereSawal.map((x,i) => `
      <div onclick="sawalKholo(${i})" style="display:flex;gap:13px;
           align-items:center;padding:14px;margin:10px 0;border-radius:19px;
           background:#12122a;border:1px solid #33335c;cursor:pointer">
        <span style="padding:8px 12px;border-radius:11px;background:#312e81;
          font-size:12px">${x.subject}</span>
        <div style="flex:1"><b>${x.sawal.slice(0,44)}...</b><br>
          <span style="color:#9a9ac2;font-size:13px">
            Class ${x.classNaam} · ${x.samay}</span></div>
        <b>›</b>
      </div>`).join("")}
    <button class="bigBtn gold" onclick="homeworkFooter('Practice')">
      Practice Shuru Karo</button>`;

  if(n === "Sawal") box.innerHTML = `
    <b style="font-size:20px">Apna sawal likho</b>
    <textarea id="sawalIn" style="min-height:125px;margin:12px 0"
      placeholder="Jaise 3/4 + 5/8 kitna hoga? Step by step samjhao"></textarea>
    <div style="padding:20px;text-align:center;border-radius:21px;
         border:2px dashed #38bdf8;background:#11112b">
      <div style="font-size:52px">📷</div>
      <b>Photo se sawal bhejo</b>
      <p style="color:#9a9ac2">Copy ki photo lagao, sawal padh lunga</p>
      <input type="file" accept="image/*" onchange="photoSawal(this)">
    </div>
    <b style="display:block;margin:17px 0 10px">Subject</b>
    <div style="display:flex;gap:9px;overflow:auto">
      ${["Maths","Science","English","Hindi"].map(t => `
        <button onclick="chunaSubject='${t}';homeworkFooter('Sawal')"
          style="flex:1;padding:14px 6px;border-radius:16px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;white-space:nowrap;
            background:${chunaSubject === t
              ? "linear-gradient(145deg,#2563eb,#6d28d9)" : "#17172b"}">
          ${t}</button>`).join("")}
    </div>
    <b style="display:block;margin:17px 0 10px">Class</b>
    <div style="display:flex;gap:9px">
      ${["5","8","10","12"].map(c => `
        <button onclick="chuniClass='${c}';homeworkFooter('Sawal')"
          style="flex:1;padding:14px;border-radius:16px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;
            background:${chuniClass === c
              ? "linear-gradient(145deg,#2563eb,#6d28d9)" : "#17172b"}">
          ${c}</button>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:17px"
      onclick="jawabDo()">Jawab Do →</button>
    <div id="jawabHalat"></div>`;

  if(n === "Samjho") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;background:#fff7e8;color:#1e293b">
      <span style="padding:9px 15px;border-radius:12px;color:#fff;
        font-weight:bold;background:linear-gradient(90deg,#2563eb,#7c3aed)">
        🧮 ${s.subject} · Class ${s.classNaam}</span>
      <h2 style="line-height:1.5">Prashn: ${s.sawal}</h2>
      <hr style="border:1px dashed #cbd5e1">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:20px">✦ Step By Step Jawab</b>
        <span style="padding:8px 13px;border-radius:999px;background:#ede9fe;
          color:#6d28d9;font-size:13px">Aasan Bhasha Me</span>
      </div>
      <div id="jawabBox" style="margin-top:14px">
        ${s.jawab.split("\n").filter(Boolean).map((line,i) => `
          <div style="display:flex;gap:12px;margin:14px 0">
            <span style="width:36px;height:36px;flex:none;border-radius:50%;
              display:grid;place-items:center;color:#fff;font-weight:bold;
              background:linear-gradient(145deg,#2563eb,#7c3aed)">${i + 1}</span>
            <p style="margin:5px 0;line-height:1.7;font-size:17px">${line}</p>
          </div>`).join("")}
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:13px">
      <button class="bigBtn" onclick="aurSamjhao('aasan')">
        Aasan Bhasha Me</button>
      <button class="bigBtn ghost" onclick="aurSamjhao('aur')">
        Aur Samjhao</button>
      <button class="bigBtn ghost" onclick="jawabSuno()">🔊 Suno</button>
      <button class="bigBtn ghost" onclick="jawabCopy()">Copy</button>
    </div>
    <button class="bigBtn gold" style="margin-top:11px"
      onclick="communitySawalDaalo()">Community Me Daalo</button>`;

  if(n === "Practice"){
    const q = QUIZ[quizNumber % QUIZ.length];
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="padding:9px 14px;border-radius:12px;background:#6d28d9;
          font-weight:bold">Sawal ${quizNumber % QUIZ.length + 1} / ${QUIZ.length}</span>
        <b>🔥 5 Streak</b>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;
           padding:17px;margin-top:14px;border-radius:21px;background:#fff;
           color:#1e293b">
        <div><span style="color:#64748b">Score</span>
          <b style="display:block;font-size:34px">🏆 ${quizScore}</b></div>
        <div style="text-align:right;font-size:30px">
          ${"⭐".repeat(Math.min(3,sahiKitne))}${"☆".repeat(Math.max(0,3-sahiKitne))}
          <p style="font-size:14px;color:#64748b;margin:3px 0">
            ${sahiKitne} sahi</p></div>
      </div>
      <div style="padding:19px;margin-top:14px;border-radius:22px;
           background:#12122a;border:1px solid #33335c">
        <span style="padding:8px 14px;border-radius:11px;background:#312e81">
          🧮 ${chunaSubject}</span>
        <h2 style="line-height:1.5">${q.sawal}</h2>
        ${q.vikalp.map((v,i) => `
          <button onclick="quizJawab(${i})" style="width:100%;text-align:left;
            padding:17px;margin:8px 0;border-radius:16px;color:#fff;
            font-size:18px;
            background:${chunaJawab < 0 ? "#17172b"
              : i === q.sahi ? "#14532d"
              : i === chunaJawab ? "#7f1d1d" : "#17172b"};
            border:1px solid ${chunaJawab >= 0 && i === q.sahi
              ? "#22c55e" : chunaJawab === i ? "#ef4444" : "#33335c"}">
            <b>${"ABCD"[i]}</b> &nbsp; ${v}
            ${chunaJawab >= 0 && i === q.sahi ? " ✓ Sahi Jawab" : ""}
            ${chunaJawab === i && i !== q.sahi ? " ✕ Aapka Jawab" : ""}
          </button>`).join("")}
        ${chunaJawab >= 0 ? `
          <div style="padding:15px;border-radius:16px;background:#052e16;
               color:#86efac;line-height:1.65">
            💡 ${chunaJawab === q.sahi ? "Bilkul sahi!" : "Bahut badhiya koshish!"}
            <br>${q.samjho}
          </div>` : ""}
      </div>
      <button class="bigBtn" onclick="aglaQuiz()">Agla Sawal →</button>`;
  }

  if(n === "Community"){
    const list = communitySawal.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.subject === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:27px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">
            Sawal puchho, jawab pao, saath me seekho</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="homeworkFooter('Sawal')">+ Apna Sawal Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Maths","Science","English"].map(t => `
          <button onclick="communityKism='${t}';homeworkFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#2563eb,#6d28d9)" : "#17172b"}">
            ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          ${x.puchneWala === "Tum" ? `
            <span style="padding:7px 13px;border-radius:999px;background:#6d28d9;
              font-size:12px;font-weight:bold">👤 Mera Sawal</span>` : ""}
          <div style="display:flex;gap:11px;align-items:center;margin-top:10px">
            <span style="width:50px;height:50px;border-radius:50%;display:grid;
              place-items:center;font-size:28px;background:#312e81">
              ${x.puchneWala === "Tum" ? "🐼" : "🧑"}</span>
            <div style="flex:1"><b>${x.puchneWala}</b><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.classNaam} · ${x.samay}</span></div>
            <span style="padding:7px 13px;border-radius:999px;background:#991b1b;
              font-size:12px">${x.subject}</span>
          </div>
          <p style="font-size:18px;line-height:1.6">${x.sawal}</p>
          <div style="padding:14px;border-radius:16px;background:#0b1530;
               border:1px solid #2563eb">
            <b style="color:#38bdf8">✦ Padhai AI Answer</b>
            <span style="color:#4ade80">● Verified</span>
            <p style="color:#b9d6ff;line-height:1.65">
              ${x.jawab.slice(0, 130)}...</p>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="width:auto;padding:12px 20px"
              onclick="communityJawabDekho(${x.asli})">Jawab Dekho →</button>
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
      <span style="font-size:58px">🐼🎓</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">Class ${chuniClass} · 🔥 5 din streak</span></div>
    </div>
    ${[["Maths",72],["Science",55],["English",40]].map(([t,v]) => `
      <p style="margin:15px 0 5px">${t} <span style="float:right">${v}%</span></p>
      <div style="height:10px;background:#333;border-radius:99px">
        <div style="height:10px;width:${v}%;border-radius:99px;
             background:linear-gradient(90deg,#38bdf8,#22c55e)"></div>
      </div>`).join("")}
    ${[["Mere Sawal","homeworkFooter('Home')"],
       ["Formula Sheet","formulaSheet()"],
       ["Exam Plan Banao","examPlan()"],
       ["Community Dekho","homeworkFooter('Community')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}
    <div id="padhaiMenuAndar"></div>`;
};

window.sawalKholo = i => { abhiSawal = i; homeworkFooter("Samjho"); };
window.photoSawal = input => {
  if(!input.files[0]) return;
  document.getElementById("sawalIn").value =
    "Photo wala sawal: " + input.files[0].name +
    " (photo padhna library se hoga, sawal yaha likh do)";
  alert("Photo lag gayi brother. Photo padhna baad me aayega, sawal likh do.");
};

window.jawabDo = async () => {
  const sawal = document.getElementById("sawalIn").value.trim();
  if(!sawal) return alert("Sawal likho brother");
  document.getElementById("jawabHalat").innerHTML =
    "<p>Jawab ban raha hai brother, ruk...</p>";
  let jawab;
  try{
    jawab = await askAI(
      "Class " + chuniClass + " ke bacche ko " + chunaSubject +
      " ka ye sawal step by step asaan Hindi me samjhao. " +
      "Har step nayi line, aakhir me Aakhri Jawab likho. Sawal: " + sawal);
  }catch(e){
    jawab = "Step 1: Sawal ko dhyaan se padho.\n" +
      "Step 2: Formula yaad karo.\nAakhri Jawab: Brain se baat nahi hui, phir try karo.";
  }
  mereSawal.unshift({
    sawal, subject:chunaSubject, classNaam:chuniClass,
    samay:"Abhi", jawab
  });
  abhiSawal = 0;
  saveSawal();
  homeworkFooter("Samjho");
};

window.aurSamjhao = async kism => {
  const s = mereSawal[abhiSawal];
  const box = document.getElementById("jawabBox");
  box.innerHTML = "<p>Samjhaya ja raha hai...</p>";
  try{
    s.jawab = await askAI(
      (kism === "aasan"
        ? "Is jawab ko aur asaan bhasha me, chhote bacche jaise samjhao:\n"
        : "Is sawal ko aur gehrai se, ek aur example deke samjhao:\n") +
      s.sawal + "\n" + s.jawab);
    saveSawal();
  }catch(e){}
  homeworkFooter("Samjho");
};
window.jawabSuno = () => {
  speechSynthesis.cancel();
  const bol = new SpeechSynthesisUtterance(
    mereSawal[abhiSawal].sawal + ". " + mereSawal[abhiSawal].jawab);
  bol.lang = "hi-IN"; bol.rate = .92;
  speechSynthesis.speak(bol);
};
window.jawabCopy = async () => {
  await navigator.clipboard?.writeText(mereSawal[abhiSawal].jawab);
  alert("Jawab copy ho gaya brother.");
};

window.quizJawab = i => {
  if(chunaJawab >= 0) return;
  chunaJawab = i;
  const q = QUIZ[quizNumber % QUIZ.length];
  if(i === q.sahi){ quizScore += 60; sahiKitne++; }
  homeworkFooter("Practice");
};
window.aglaQuiz = () => {
  quizNumber++;
  chunaJawab = -1;
  homeworkFooter("Practice");
};

window.formulaSheet = () => {
  document.getElementById("padhaiMenuAndar").innerHTML = `
    <div style="padding:17px;border-radius:20px;background:#fff7e8;
         color:#1e293b;line-height:2">
      <b>Maths Formula</b><br>
      Karn² = Aadhar² + Lamb²<br>
      Varg ka kshetrafal = Bhuja x Bhuja<br>
      Aayat = Lambai x Chaudai<br>
      Pratishat = Maan x 100 / Kul
    </div>`;
};
window.examPlan = async () => {
  const box = document.getElementById("padhaiMenuAndar");
  box.innerHTML = "<p>Exam plan ban raha hai...</p>";
  try{
    const jawab = await askAI(
      "Class " + chuniClass + " ke liye 7 din ka exam padhai plan Hindi me do.");
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.75">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};

window.communitySawalDaalo = () => {
  const s = mereSawal[abhiSawal];
  communitySawal.unshift({
    puchneWala:"Tum", classNaam:"Class " + s.classNaam,
    subject:s.subject, samay:"Abhi abhi", pasand:0, pasandKiya:false,
    sawal:s.sawal, jawab:s.jawab, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Sawal Community me chala gaya brother.");
  homeworkFooter("Community");
};
window.communityJawabDekho = i => {
  const x = communitySawal[i];
  mereSawal.unshift({
    sawal:x.sawal, subject:x.subject,
    classNaam:x.classNaam.replace("Class ",""),
    samay:x.samay, jawab:x.jawab
  });
  abhiSawal = 0;
  saveSawal();
  homeworkFooter("Samjho");
};
window.sawalPasand = i => {
  const x = communitySawal[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  homeworkFooter("Community");
};
function sawalCommentHtml(x){
  const i = communitySawal.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#1e3a8a">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="sawalcommentIn-${i}" placeholder="Apna jawab likho..."
          style="flex:1">
        <button onclick="sawalCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#2563eb,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.sawalCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  homeworkFooter("Community");
};
window.sawalCommentBhejo = i => {
  const input = document.getElementById("sawalcommentIn-" + i);
  if(!input.value.trim()) return;
  communitySawal[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  homeworkFooter("Community");
};
window.sawalBaanto = async () => {
  const baat = "Mera sawal dekho - Hamara AI Padhai Community";
  if(navigator.share) navigator.share({ title:"Padhai AI", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
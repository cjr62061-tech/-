import { askAI } from "./brain-link.js";

let resumes = JSON.parse(localStorage.getItem("meraResume") || "null") || [
  { naam:"Rahul Kumar", kaam:"Sales Executive", sheher:"Lucknow",
    phone:"98765 43210", padhai:"B.Com, Delhi University",
    skill:["Communication","Sales","Team Work","Computer"],
    anubhav:"2 saal ka sales ka anubhav, grahakon se baatcheet aur target poora karna.",
    template:"Modern Blue", rang:"#1d4ed8", score:86 },
  { naam:"Khiladi", kaam:"Fresher", sheher:"Jabalpur",
    phone:"", padhai:"12th Pass",
    skill:["Computer","Hindi","English"],
    anubhav:"Naya kaam seekhne ki ichha hai.",
    template:"Fresher", rang:"#059669", score:64 }
];
let communityResume = JSON.parse(localStorage.getItem("resumeCommunity") || "null") || [
  { naam:"Rahul Sharma", kaam:"Graphic Designer", sheher:"Delhi",
    kism:"Design", samay:"2 min pehle", rang:"#2563eb",
    skill:["Figma","Photoshop","UI Design","Canva"],
    pasand:248, pasandKiya:false,
    comment:[["Priya Verma","Bahut clean layout hai, fonts ka combination perfect hai"]] },
  { naam:"Anjali Singh", kaam:"HR Executive", sheher:"Mumbai",
    kism:"Naukri", samay:"1 ghanta pehle", rang:"#059669",
    skill:["MS Excel","Recruitment","Communication","HRMS"],
    pasand:156, pasandKiya:false, comment:[] },
  { naam:"Amit Kumar", kaam:"Fresher", sheher:"Patna",
    kism:"Fresher", samay:"3 ghante pehle", rang:"#7c3aed",
    skill:["Computer","Excel","Hindi"],
    pasand:74, pasandKiya:false,
    comment:[["Rahul","Fresher ke liye badhiya hai"]] }
];
let abhiResume = 0, chunaTemplate = "Modern Blue", chunaRang = "#1d4ed8";
let chuneSkill = ["Communication","Sales","Team Work","Computer"];
let communityKism = "Sab", khulaComment = 0;

const saveResume = () =>
  localStorage.setItem("meraResume", JSON.stringify(resumes));
const saveCommunity = () =>
  localStorage.setItem("resumeCommunity", JSON.stringify(communityResume));

window.openResume = () => {
  kholoPanel("Resume AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#065f46,#0f766e)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;background:#fff">📄</span>
        <div>
          <b style="font-size:26px">Resume <span style="color:#34d399">AI</span></b>
          <span style="display:block;opacity:.95;font-size:14px">
            Naukri wala resume banao</span>
        </div>
        <span style="font-size:48px;margin-left:auto">🐼💼</span>
      </div>
      <div id="resumeBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Template","▦"],["Meri","📁"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="resfoot-${n}" onclick="resumeFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  resumeFooter("Home");
};

function resumePreview(r){
  return `
    <div style="background:#fff;color:#1e293b;border-radius:14px;
         overflow:hidden;text-align:left">
      <div style="display:flex;gap:13px;padding:17px;background:${r.rang};
           color:#fff">
        <span style="width:58px;height:58px;border-radius:50%;display:grid;
          place-items:center;font-size:34px;background:#ffffff33">🐼</span>
        <div><b style="font-size:22px">${r.naam}</b><br>
          <span>${r.kaam}</span><br>
          <small>📍 ${r.sheher} &nbsp; 📞 ${r.phone || "Phone nahi"}</small></div>
      </div>
      <div style="padding:17px">
        <b style="color:${r.rang}">MERE BAARE ME</b>
        <p style="line-height:1.65">${r.anubhav}</p>
        <b style="color:${r.rang}">SKILL</b>
        <p>${r.skill.map(s => `
          <span style="display:inline-block;padding:6px 11px;margin:3px;
            border-radius:999px;background:#e2e8f0;font-size:13px">${s}</span>
        `).join("")}</p>
        <b style="color:${r.rang}">PADHAI</b>
        <p>🎓 ${r.padhai}</p>
        <b style="color:${r.rang}">ANUBHAV</b>
        <p style="line-height:1.65">${r.anubhav}</p>
      </div>
    </div>`;
}

window.resumeFooter = n => {
  ["Home","Banao","Template","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("resfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("resumeBeech");
  const r = resumes[abhiResume];

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#059669,#065f46)">
      <span style="padding:8px 14px;border:1px solid #ffffff88;
        border-radius:999px;font-size:13px">
        ✦ AI se banaye professional resume</span>
      <h1 style="font-size:34px;margin:15px 0 5px">
        Resume banao,<br><span style="color:#fde047">Naukri pakki!</span></h1>
      <p>2 minute me professional CV, AI ke saath.</p>
      <span style="font-size:82px;float:right">🐼💼</span>
      <button onclick="resumeFooter('Banao')" style="padding:14px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Abhi Resume Banao →</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-top:14px">
      ${[["📄✦","Naya Resume","AI se naya CV banao","#4c1d95","Banao"],
         ["▦","Template","Designs dekho","#065f46","Template"],
         ["💼","Meri Naukri","Saved resumes & jobs","#1e3a8a","Meri"]]
        .map(([i,t,b,rang,tab]) => `
        <button onclick="resumeFooter('${tab}')" style="padding:19px 12px;
          border-radius:21px;color:#fff;text-align:left;border:none;
          background:linear-gradient(160deg,${rang},#11112b)">
          <span style="font-size:38px;display:block">${i}</span>
          <b style="display:block;margin-top:11px">${t}</b>
          <small style="color:#c7d2fe">${b}</small><br>→
        </button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:19px 0 11px">Resume Samples</b>
      <button onclick="resumeFooter('Template')" style="background:none;
        border:none;color:#34d399;font-weight:bold">Sab Dekho ›</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
      ${[["Modern Blue","#1d4ed8","Rahul Sharma"],
         ["Classic","#475569","Priya Verma"],
         ["Fresher","#059669","Amit Kumar"]].map(([t,rang,naam]) => `
        <div onclick="chunaTemplate='${t}';chunaRang='${rang}';
             resumeFooter('Template')" style="cursor:pointer">
          <div style="height:150px;border-radius:13px;background:#fff;
               color:#1e293b;padding:11px">
            <div style="height:10px;background:${rang};margin:-11px -11px 10px"></div>
            <b style="font-size:13px">${naam}</b>
            <p style="font-size:10px;color:#64748b;line-height:1.8">
              Skill<br>Padhai<br>Anubhav<br>——————<br>————</p>
          </div>
          <b style="display:block;margin-top:8px">${t} →</b>
        </div>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">Quick Tips</b>
    <div style="display:flex;gap:13px;align-items:center;padding:16px;
         border-radius:20px;background:#12122a;border:1px solid #33335c">
      <span style="width:54px;height:54px;border-radius:16px;display:grid;
        place-items:center;font-size:29px;background:#6d28d9">💡</span>
      <div style="flex:1"><b>ATS Friendly Resume Tips</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          Apna resume 80%+ ATS score ke saath banao</span></div>
      <button onclick="resumeFooter('Menu')" style="padding:11px 16px;
        border-radius:999px;border:none;background:#065f46;color:#fff">
        Padho →</button>
    </div>`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:20px;border-radius:23px;
         background:linear-gradient(145deg,#059669,#065f46)">
      <b style="font-size:30px">Resume <span style="color:#6ee7b7">AI</span></b>
      <p style="margin:5px 0">Apna professional resume minute me banao</p>
      <span style="font-size:62px;float:right">📄✓</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;
         margin-top:17px">
      <div><b style="font-size:21px">✎ Apni jaankari bharo</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          Jitni zyada jaankari, utna behtar resume</span></div>
      <span style="padding:8px 14px;border-radius:999px;border:1px solid #22c55e;
        color:#4ade80">● BANAO</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:14px">
      ${[["Naam","resNaam","Rahul Kumar"],["Kaam","resKaam","Sales Executive"],
         ["Sheher","resSheher","Lucknow"],["Phone","resPhone","98765 43210"]]
        .map(([t,id,m]) => `
        <label><b>${t}</b>
          <input id="${id}" placeholder="e.g. ${m}" style="margin-top:7px">
        </label>`).join("")}
    </div>
    <label style="display:block;margin-top:13px"><b>🎓 Padhai</b>
      <input id="resPadhai" placeholder="e.g. B.Com, Delhi University"
        style="margin-top:7px"></label>
    <div style="display:flex;justify-content:space-between;margin:17px 0 10px">
      <b style="font-size:19px">⭐ Skill</b>
      <span style="color:#9a9ac2">Chuno ya likho</span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${["Communication","Sales","Team Work","Computer","Driving",
         "Hindi","English","Excel"].map(s => `
        <button onclick="skillBadlo('${s}')"
          style="padding:13px 17px;border-radius:999px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;
            background:${chuneSkill.includes(s)
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${s} ${chuneSkill.includes(s) ? "✓" : ""}</button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;margin:17px 0 9px">
      <b style="font-size:19px">💼 Anubhav</b>
      <span style="color:#9a9ac2">(vaikalpik)</span>
    </div>
    <textarea id="resAnubhav" maxlength="300" style="min-height:105px"
      placeholder="Apna anubhav likho... jaise 2 saal ka sales ka anubhav"></textarea>
    <button class="bigBtn ghost" style="margin-top:12px" onclick="aiLikho()">
      ✦ AI Likho &nbsp;<small>AI se behtar shabdon me likho</small></button>
    <button class="bigBtn gold" onclick="resumeBanao()">
      📄 Resume Banao →</button>
    <div id="resumeHalat"></div>`;

  if(n === "Template") box.innerHTML = `
    <b style="font-size:21px">Template Chuno</b>
    <p style="color:#9a9ac2">Design chuno, resume waisa dikhega</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${[["Modern Blue","#1d4ed8"],["Classic","#475569"],
         ["Fresher","#059669"],["Creative","#9333ea"],
         ["Sunahra","#d97706"],["Gulabi","#db2777"]].map(([t,rang]) => `
        <button onclick="chunaTemplate='${t}';chunaRang='${rang}';
          resumeFooter('Template')"
          style="padding:10px;border-radius:20px;background:#12122a;color:#fff;
            border:${chunaTemplate === t
              ? "3px solid #a855f7" : "1px solid #33335c"}">
          <div style="height:165px;border-radius:12px;background:#fff;
               color:#1e293b;padding:12px;text-align:left">
            <div style="height:12px;background:${rang};margin:-12px -12px 11px"></div>
            <b>Khiladi</b><br>
            <small style="color:${rang}">Fresher</small>
            <p style="font-size:11px;color:#64748b;line-height:1.9">
              Skill<br>Padhai<br>Anubhav<br>——————</p>
          </div>
          <b style="display:block;margin-top:10px">${t}
            ${chunaTemplate === t ? "✓" : ""}</b>
        </button>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:16px"
      onclick="resumeFooter('Banao')">Is Template Me Banao →</button>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Mera Resume · ${resumes.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="resumeFooter('Banao')">+ Naya</button>
    </div>
    <div style="margin-top:14px">${resumePreview(r)}</div>
    <p style="color:#9a9ac2">${r.template} · Score
      <b style="color:#4ade80">${r.score}/100</b></p>
    <div style="height:11px;background:#333;border-radius:99px">
      <div style="height:11px;width:${r.score}%;border-radius:99px;
           background:linear-gradient(90deg,#22c55e,#38bdf8)"></div>
    </div>
    <div style="display:flex;gap:9px;margin-top:14px">
      <button class="bigBtn gold" onclick="resumePdf()">⬇ PDF Download</button>
      <button class="bigBtn" onclick="communityResumeDaalo()">Community</button>
      <button class="bigBtn ghost" onclick="resumeBaanto()">Share</button>
    </div>
    <b style="display:block;margin:18px 0 6px">Save Kiye Resume</b>
    ${resumes.map((x,i) => `
      <div onclick="abhiResume=${i};resumeFooter('Meri')"
        style="display:flex;gap:12px;align-items:center;padding:13px;
          margin:9px 0;border-radius:18px;background:#12122a;
          border:1px solid ${i === abhiResume ? "#22c55e" : "#33335c"};
          cursor:pointer">
        <span style="width:48px;height:58px;border-radius:10px;display:grid;
          place-items:center;background:${x.rang}">📄</span>
        <div style="flex:1"><b>${x.naam}</b><br>
          <span style="color:#9a9ac2;font-size:13px">
            ${x.kaam} · ${x.template}</span></div>
        <b style="color:#4ade80">${x.score}</b>
      </div>`).join("")}`;

  if(n === "Community"){
    const list = communityResume.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="padding:21px;border-radius:23px;
           background:linear-gradient(145deg,#059669,#065f46)">
        <span style="padding:8px 13px;border:1px solid #ffffff88;
          border-radius:999px;font-size:13px">✦ Resume AI</span>
        <h2 style="margin:13px 0 4px">Apka Resume, Ab<br>Community Ke Saath</h2>
        <p style="margin:0">Dusron ke resumes dekho, seekho aur apna bhi share karo.</p>
        <span style="font-size:62px;float:right">📄↗</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;
           margin-top:17px">
        <div><b style="font-size:27px">👥 Community</b><br>
          <span style="color:#4ade80;font-size:13px">
            ● Roz naye resumes</span></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="resumeFooter('Meri')">⬆ Apna Resume Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Naukri","Fresher","Design"].map(k => `
          <button onclick="communityKism='${k}';resumeFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          ${x.naam === "Tum" || x.mera ? `
            <span style="padding:8px 15px;border-radius:11px;
              background:#6d28d9;font-weight:bold">👑 Mera Resume</span>` : ""}
          <span style="float:right;color:#9a9ac2">${x.samay}</span>
          <div style="display:flex;gap:14px;margin-top:13px">
            <div style="width:34%;height:150px;border-radius:13px;background:#fff;
                 color:#1e293b;padding:11px">
              <div style="height:10px;background:${x.rang};
                   margin:-11px -11px 10px"></div>
              <b style="font-size:13px">${x.naam}</b><br>
              <small style="color:${x.rang}">${x.kaam}</small>
              <p style="font-size:10px;color:#64748b;line-height:1.9">
                Skill<br>Padhai<br>——————</p>
            </div>
            <div style="flex:1">
              <b style="font-size:20px">${x.naam} ✓</b><br>
              <span style="color:#9a9ac2">📍 ${x.kaam} · ${x.sheher}</span>
              <p>${x.skill.map(s => `
                <span style="display:inline-block;padding:7px 12px;margin:3px;
                  border-radius:11px;border:1px solid #33335c;
                  font-size:13px">${s}</span>`).join("")}</p>
            </div>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn gold" style="width:auto;padding:12px 24px"
              onclick="communityResumeDekho(${x.asli})">👁 Dekho</button>
            <button onclick="resumePasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="resumeCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="resumeBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="resumecomment-${x.asli}">
            ${khulaComment === x.asli ? resumeCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼💼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">
          ${resumes.length} resume · Score ${r.score}/100</span></div>
    </div>
    <div style="height:11px;background:#333;border-radius:99px;margin:16px 0">
      <div style="height:11px;width:${r.score}%;border-radius:99px;
           background:linear-gradient(90deg,#22c55e,#38bdf8)"></div>
    </div>
    ${[["Naukri Khojo","naukriKhojo()"],
       ["Interview Taiyaari","interviewTaiyaari()"],
       ["Cover Letter Banao","coverLetter()"],
       ["ATS Tips Padho","atsTips()"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}
    <div id="resumeMenuAndar"></div>`;
};

window.skillBadlo = s => {
  chuneSkill = chuneSkill.includes(s)
    ? chuneSkill.filter(x => x !== s) : [...chuneSkill, s];
  resumeFooter("Banao");
};
window.aiLikho = async () => {
  const kaam = document.getElementById("resKaam").value.trim() || "Fresher";
  const area = document.getElementById("resAnubhav");
  area.value = "AI likh raha hai...";
  try{
    area.value = await askAI(
      kaam + " ke resume ke liye anubhav 2 line me professional shabdon me likho.");
  }catch(e){
    area.value = kaam + " ke kaam me mahir, samay ka paband aur team ke saath kaam karne wala.";
  }
};
window.resumeBanao = () => {
  const naam = document.getElementById("resNaam").value.trim();
  if(!naam) return alert("Naam likho brother");
  const data = {
    naam,
    kaam:document.getElementById("resKaam").value.trim() || "Fresher",
    sheher:document.getElementById("resSheher").value.trim() || "India",
    phone:document.getElementById("resPhone").value.trim(),
    padhai:document.getElementById("resPadhai").value.trim() || "12th Pass",
    skill:chuneSkill,
    anubhav:document.getElementById("resAnubhav").value.trim()
      || "Mehnati aur samay ka paband hu.",
    template:chunaTemplate, rang:chunaRang, score:0
  };
  data.score = Math.min(96, 45 + data.skill.length * 6 +
    (data.phone ? 10 : 0) + (data.anubhav.length > 40 ? 12 : 0));
  resumes.unshift(data);
  abhiResume = 0;
  saveResume();
  alert("Resume ban gaya brother, score " + data.score + "/100");
  resumeFooter("Meri");
};

window.resumePdf = () => {
  const r = resumes[abhiResume];
  const w = window.open("", "_blank");
  w.document.write(`
    <div style="font-family:Arial;max-width:700px;margin:auto">
      ${resumePreview(r)}
    </div>`);
  w.document.close();
  w.print();
};
window.resumeBaanto = async () => {
  const r = resumes[abhiResume];
  const baat = "Mera resume: " + r.naam + ", " + r.kaam + ", " + r.sheher;
  if(navigator.share) navigator.share({ title:"Resume AI", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};

window.naukriKhojo = async () => {
  const box = document.getElementById("resumeMenuAndar");
  box.innerHTML = "<p>Naukri dhundhi ja rahi hai...</p>";
  try{
    const jawab = await askAI(
      resumes[abhiResume].kaam + " ke liye " + resumes[abhiResume].sheher +
      " me naukri dhundhne ke 5 tareeke Hindi me batao.");
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.75">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};
window.interviewTaiyaari = async () => {
  const box = document.getElementById("resumeMenuAndar");
  box.innerHTML = "<p>Sawal ban rahe hai...</p>";
  try{
    const jawab = await askAI(
      resumes[abhiResume].kaam +
      " interview ke 5 sawal aur unke chhote jawab Hindi me do.");
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.75">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};
window.coverLetter = async () => {
  const r = resumes[abhiResume];
  const box = document.getElementById("resumeMenuAndar");
  box.innerHTML = "<p>Cover letter ban raha hai...</p>";
  try{
    const jawab = await askAI(
      r.naam + ", " + r.kaam + ", " + r.sheher +
      " ke liye chhota cover letter likho. Skill: " + r.skill.join(", "));
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.75">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};
window.atsTips = () => {
  document.getElementById("resumeMenuAndar").innerHTML = `
    <div style="padding:17px;border-radius:20px;background:#fff7e8;
         color:#1e293b;line-height:2">
      <b>ATS Tips</b><br>
      1. Naukri wale shabd resume me likho<br>
      2. Phone aur sheher zaroor likho<br>
      3. Skill saaf saaf likho<br>
      4. Ek page ka resume best hai
    </div>`;
};

window.communityResumeDaalo = () => {
  const r = resumes[abhiResume];
  communityResume.unshift({
    naam:r.naam, kaam:r.kaam, sheher:r.sheher, kism:"Naukri",
    samay:"Abhi abhi", rang:r.rang, skill:r.skill,
    pasand:0, pasandKiya:false, comment:[], mera:true
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Resume Community me chala gaya brother.");
  resumeFooter("Community");
};
window.communityResumeDekho = i => {
  const x = communityResume[i];
  resumes.unshift({
    naam:x.naam, kaam:x.kaam, sheher:x.sheher, phone:"",
    padhai:"", skill:x.skill, anubhav:x.kaam + " ka anubhav hai.",
    template:chunaTemplate, rang:x.rang, score:80
  });
  abhiResume = 0;
  saveResume();
  resumeFooter("Meri");
};
window.resumePasand = i => {
  const x = communityResume[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  resumeFooter("Community");
};
function resumeCommentHtml(x){
  const i = communityResume.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#065f46">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="resumecommentIn-${i}" placeholder="Apna comment likho..."
          style="flex:1">
        <button onclick="resumeCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#059669,#065f46)">➤</button>
      </div>
    </div>`;
}
window.resumeCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  resumeFooter("Community");
};
window.resumeCommentBhejo = i => {
  const input = document.getElementById("resumecommentIn-" + i);
  if(!input.value.trim()) return;
  communityResume[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  resumeFooter("Community");
};
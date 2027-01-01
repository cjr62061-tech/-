import { askAI } from "./brain-link.js";

const CALCULATOR = `<!DOCTYPE html>
<html><head><meta name="viewport" content="width=device-width">
<style>
body{font-family:Arial;background:#11112b;margin:0;padding:18px}
#display{background:#fff;border-radius:18px;padding:24px;font-size:44px;
text-align:right;font-weight:bold;margin-bottom:14px}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
button{padding:20px 0;font-size:23px;border:none;border-radius:16px;
background:#fff;font-weight:bold}
.op{background:#f97316;color:#fff}.eq{background:#7c3aed;color:#fff}
</style></head><body>
<div id="display">42</div>
<div class="grid" id="grid"></div>
<script>
let exp="28+14";
const d=document.getElementById("display");
["C","%","÷","×","7","8","9","-","4","5","6","+","1","2","3","=","0","."]
.forEach(k=>{
  const b=document.createElement("button");
  b.innerText=k;
  if("÷×-+".includes(k))b.className="op";
  if(k==="=")b.className="eq";
  b.onclick=()=>{
    if(k==="C")exp="";
    else if(k==="="){
      try{exp=String(eval(exp.replaceAll("÷","/").replaceAll("×","*")))}
      catch(e){exp="Error"}
    } else exp+=k;
    d.innerText=exp||"0";
  };
  document.getElementById("grid").appendChild(b);
});
console.log("Result: 42");
<\/script></body></html>`;

let projects = JSON.parse(localStorage.getItem("meraCode") || "null") || [
  { naam:"Calculator App", bhasha:"HTML", kism:"Website", code:CALCULATOR },
  { naam:"Snake Game", bhasha:"HTML", kism:"Game",
    code:`<!DOCTYPE html><html><body style="background:#052e16;color:#fff;
      font-family:Arial;text-align:center">
      <h2>SNAKE</h2><p>Score: 120</p><div style="font-size:90px">🐍🍎</div>
      <p>Arrow dabao, seb khao</p></body></html>` },
  { naam:"Login Page", bhasha:"HTML", kism:"Website",
    code:`<!DOCTYPE html><html><body style="font-family:Arial;
      background:#11112b;color:#fff;padding:30px">
      <h2>Welcome Back</h2>
      <input placeholder="Email" style="width:90%;padding:15px;margin:8px 0">
      <input type="password" placeholder="Password"
        style="width:90%;padding:15px;margin:8px 0">
      <button style="width:96%;padding:16px;background:#7c3aed;color:#fff;
        border:none;border-radius:14px;font-size:17px">Login</button>
      </body></html>` }
];
let communityCode = JSON.parse(localStorage.getItem("codeCommunity") || "null") || [
  { naam:"Snake Game - Classic Wala", bananeWala:"Rahul Kumar", kism:"Game",
    bhasha:"HTML · JS", icon:"🐍🍎", rang:"#052e16",
    pasand:248, pasandKiya:false, samay:"2 ghante pehle",
    code:projects[1].code,
    comment:[["Priya Singh","Bhai mast banaya hai! Score system ekdum smooth hai"]] },
  { naam:"Portfolio Website - Dark Theme", bananeWala:"Anjali Verma",
    kism:"Website", bhasha:"HTML · CSS", icon:"💻", rang:"#1e1b4b",
    pasand:186, pasandKiya:false, samay:"5 ghante pehle",
    code:`<!DOCTYPE html><html><body style="background:#0b0b20;color:#fff;
      font-family:Arial;padding:34px"><h1>Hi, I'm Anjali</h1>
      <p style="color:#c084fc">Frontend Developer</p>
      <button style="padding:13px 20px;background:#7c3aed;color:#fff;
      border:none;border-radius:12px">View Projects</button></body></html>`,
    comment:[] },
  { naam:"Number Guess Python", bananeWala:"Arman", kism:"Python",
    bhasha:"Python", icon:"🐍", rang:"#713f12",
    pasand:94, pasandKiya:false, samay:"1 din pehle",
    code:"import random\nnumber = random.randint(1, 10)\nprint('Number guess karo')",
    comment:[] }
];
let abhiProject = 0, bhashaChuni = "HTML", levelChuna = "Asaan";
let promptText = "Ek calculator app banao";
let communityKism = "Sab", khulaComment = 0;

const saveProjects = () =>
  localStorage.setItem("meraCode", JSON.stringify(projects));
const saveCommunity = () =>
  localStorage.setItem("codeCommunity", JSON.stringify(communityCode));
const bachao = s => s.replaceAll("&","&amp;").replaceAll("<","&lt;");

window.openCode = () => {
  kholoPanel("Code AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#1e293b,#4c1d95)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:25px;font-weight:bold;
          background:linear-gradient(145deg,#2563eb,#7c3aed)">&lt;/&gt;</span>
        <div>
          <b style="font-size:25px;display:block">Code <span
            style="color:#a855f7">AI</span></b>
          <span style="opacity:.9;font-size:14px">Batao code bana dunga</span>
        </div>
        <span style="font-size:48px;margin-left:auto">🐼💻</span>
      </div>
      <div id="codeBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","✦"],["Chalao","▶"],["Meri","▤"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="codefoot-${n}" onclick="codeFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  codeFooter("Home");
};

window.codeFooter = n => {
  ["Home","Banao","Chalao","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("codefoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("codeBeech");
  const p = projects[abhiProject];

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:radial-gradient(circle at 80% 40%,#4c1d95,#11112b 72%)">
      <b style="font-size:34px">Kya code<br>
        <span style="color:#a855f7">banana hai?</span></b>
      <p>Bas likho, main turant code bana dunga.</p>
      <span style="font-size:88px;float:right">🐼💻</span>
      <span style="padding:9px 13px;border:1px solid #4c3a8a;border-radius:12px">
        ✦ HTML · Python · JS</span>
    </div>
    <textarea id="homePrompt" style="min-height:95px;margin-top:15px"
      placeholder='Apna code likho... jaise "Ek calculator app banao"'>${promptText}</textarea>
    <button class="bigBtn" onclick="homeSeBanao()">Banao ➤</button>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:15px 0">
      ${[["🧮","Calculator"],["🐍","Snake Game"],["👤","Login Page"],["🌐","Website"]]
        .map(([i,t]) => `
        <button onclick="promptUse('${t} banao')"
          style="padding:17px 3px;border-radius:19px;background:#12122a;
                 border:1px solid #33335c;color:#fff">
          <span style="font-size:38px;display:block">${i}</span>${t}
        </button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Popular Code</b>
      <button onclick="codeFooter('Community')" style="background:none;
        border:none;color:#a855f7;font-weight:bold">Sab Dekho ›</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-top:12px">
      ${[["HTML","Web Pages","#ea580c"],["JavaScript","Interactive","#eab308"],
         ["Python","Apps & Logic","#2563eb"]].map(([t,b,r]) => `
        <button onclick="bhashaChuni='${t === "JavaScript" ? "JavaScript" : t}';
          codeFooter('Banao')"
          style="padding:19px 8px;border-radius:20px;background:#12122a;
                 border:1px solid ${r};color:#fff;text-align:left">
          <b style="font-size:19px">${t}</b><br>
          <small style="color:#9a9ac2">${b}</small>
        </button>`).join("")}
    </div>`;

  if(n === "Banao") box.innerHTML = `
    <b style="font-size:20px">Kaisa code chahiye?</b>
    <textarea id="promptIn" style="min-height:105px;margin:12px 0"
      oninput="promptText=this.value">${promptText}</textarea>
    <b>Bhasha</b>
    <div style="display:flex;gap:9px;margin:11px 0">
      ${["HTML","JavaScript","Python"].map(b => `
        <button onclick="bhashaChuni='${b}';codeFooter('Banao')"
          style="flex:1;padding:14px;border-radius:16px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;
            background:${bhashaChuni === b
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${b}</button>`).join("")}
    </div>
    <b>Level</b>
    <div style="display:flex;gap:9px;margin:11px 0">
      ${["Asaan","Beech","Advance"].map(b => `
        <button onclick="levelChuna='${b}';codeFooter('Banao')"
          style="flex:1;padding:14px;border-radius:16px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;
            background:${levelChuna === b
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${b}</button>`).join("")}
    </div>
    <button class="bigBtn gold" onclick="codeBanaoAI()">✦ Code Banao</button>
    <div id="codeHalat" style="margin-top:14px">
      ${codeEditor(p)}
    </div>`;

  if(n === "Chalao") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <span style="color:#86efac">● LIVE PREVIEW</span>
      <span style="padding:9px 14px;border:1px solid #33335c;border-radius:12px">
        📱 ${p.naam}</span>
    </div>
    <iframe id="runFrame" sandbox="allow-scripts"
      style="width:100%;height:430px;border:none;border-radius:20px;
             background:#fff;margin-top:12px"></iframe>
    ${codeEditor(p)}
    <div style="padding:15px;border-radius:18px;background:#052e16;
         color:#86efac;font-family:monospace;line-height:1.7">
      &gt;_ Console<br>
      <span id="consoleOut">▶ Chalao dabao...</span>
    </div>
    <div style="display:flex;gap:10px;margin-top:13px">
      <button class="bigBtn" onclick="codeChalao()">▶ Run</button>
      <button class="bigBtn ghost" onclick="codeRoko()">■ Stop</button>
      <button class="bigBtn ghost" onclick="codeChalao()">↻ Refresh</button>
    </div>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Mera Code · ${projects.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="codeFooter('Banao')">+ Naya Banao</button>
    </div>
    ${projects.map((x,i) => `
      <div style="padding:15px;margin:12px 0;border-radius:21px;background:#12122a;
           border:1px solid #33335c">
        <div style="display:flex;justify-content:space-between">
          <b style="font-size:19px">${x.naam}</b>
          <span style="padding:6px 12px;border-radius:999px;background:#312e81;
            font-size:12px">${x.bhasha}</span>
        </div>
        <pre style="white-space:pre-wrap;max-height:92px;overflow:hidden;
          color:#93c5fd;font-size:12px">${bachao(x.code.slice(0,260))}</pre>
        <div style="display:flex;gap:8px">
          <button class="bigBtn" onclick="projectChalao(${i})">▶ Chalao</button>
          <button class="bigBtn ghost" onclick="codeCopy(${i})">Copy</button>
          <button class="bigBtn ghost"
            onclick="communityCodeDaalo(${i})">Community</button>
        </div>
      </div>`).join("")}`;

  if(n === "Community"){
    const list = communityCode.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="padding:20px;border-radius:23px;
           background:linear-gradient(145deg,#1e3a8a,#312e81)">
        <b style="font-size:29px">Community</b>
        <p style="margin:5px 0">Roz naya code dekho, chalao aur seekho</p>
        <span style="font-size:58px;float:right">👥💻</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;
           margin-top:17px">
        <b style="font-size:26px">Community</b>
        <button class="bigBtn gold" style="width:auto;padding:12px 16px"
          onclick="codeFooter('Meri')">+ Apna Code Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Game","Website","Python"].map(k => `
          <button onclick="communityKism='${k}';codeFooter('Community')"
            style="padding:12px 19px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          <div style="display:flex;gap:11px;align-items:center">
            <span style="width:50px;height:50px;border-radius:50%;display:grid;
              place-items:center;font-size:28px;background:#312e81">
              ${x.bananeWala === "Tum" ? "🐼" : "🧑"}</span>
            <div><b>${x.bananeWala}</b><br>
              <span style="color:#9a9ac2;font-size:13px">
                ne banaya · ${x.samay}</span></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <h3>${x.naam}</h3>
            ${x.bananeWala === "Tum" ? `
              <span style="padding:7px 12px;border-radius:999px;
                background:#713f12;color:#fde047;font-size:12px;
                font-weight:bold">👑 Mera Code</span>` : ""}
          </div>
          <span style="padding:6px 12px;border-radius:10px;background:#312e81;
            font-size:12px">${x.bhasha}</span>
          <div style="height:190px;margin-top:13px;border-radius:19px;
               display:grid;place-items:center;font-size:82px;
               background:radial-gradient(circle,${x.rang},#0b0b20)">
            ${x.icon}</div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:14px">
            <button class="bigBtn" style="width:auto;padding:13px 24px"
              onclick="communityCodeChalao(${x.asli})">▶ Chalao</button>
            <button onclick="codePasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="codeCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="codeBaanto('${x.naam}')" style="background:none;
              border:none;color:#fff">➦ Share</button>
          </div>
          <div id="codecomment-${x.asli}">
            ${khulaComment === x.asli ? codeCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼💻</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">${projects.length} project banaye</span></div>
    </div>
    <b style="display:block;margin:17px 0 8px">Seekhna</b>
    ${[["HTML",72],["JavaScript",48],["Python",25]].map(([t,v]) => `
      <p style="margin:11px 0 5px">${t} <span style="float:right">${v}%</span></p>
      <div style="height:10px;background:#333;border-radius:99px">
        <div style="height:10px;width:${v}%;border-radius:99px;
             background:linear-gradient(90deg,#38bdf8,#a855f7)"></div>
      </div>`).join("")}
    ${[["Galti Sudharo","galtiSudharo()"],
       ["Code Samjhao","codeSamjhao()"],
       ["Download Karo","codeDownload()"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}
    <div id="codeMenuAndar"></div>`;
};

function codeEditor(p){
  return `
    <div style="margin:14px 0;border-radius:20px;overflow:hidden;
         background:#08081a;border:1px solid #33335c">
      <div style="display:flex;justify-content:space-between;align-items:center;
           padding:12px 15px;background:#12122a">
        <span>🟠 index.html &nbsp; 🔵 style.css &nbsp; 🟡 script.js</span>
        <button onclick="codeCopy(${abhiProject})" style="background:none;
          border:none;color:#fff;font-size:19px">⧉</button>
      </div>
      <pre style="margin:0;padding:16px;overflow:auto;max-height:300px;
        color:#93c5fd;font-size:13px;line-height:1.65">${bachao(p.code)}</pre>
    </div>`;
}

window.promptUse = p => { promptText = p; codeFooter("Banao"); };
window.homeSeBanao = () => {
  promptText = document.getElementById("homePrompt").value.trim() || promptText;
  codeFooter("Banao");
};

window.codeBanaoAI = async () => {
  promptText = document.getElementById("promptIn").value.trim();
  if(!promptText) return alert("Kuch likho brother, kaisa code chahiye");
  const box = document.getElementById("codeHalat");
  box.innerHTML = "<p>Code ban raha hai brother, ruk...</p>";
  let code;
  try{
    code = await askAI(
      promptText + ". " + bhashaChuni + " me " + levelChuna +
      " level ka poora chalne wala code do. " +
      (bhashaChuni === "HTML"
        ? "Ek hi HTML file, CSS aur JS andar. "
        : "") +
      "Sirf code do, samjhaya mat karo, code block mat lagao.");
    code = code.replace(/```[a-z]*/gi, "").trim();
  }catch(e){
    code = bhashaChuni === "Python"
      ? "print('Namaste brother')"
      : CALCULATOR;
  }
  projects.unshift({
    naam:promptText.slice(0, 34), bhasha:bhashaChuni,
    kism:bhashaChuni === "Python" ? "Python" : "Website", code
  });
  abhiProject = 0;
  saveProjects();
  box.innerHTML = codeEditor(projects[0]) + `
    <button class="bigBtn" onclick="codeFooter('Chalao')">▶ Chalao</button>`;
};

window.projectChalao = i => {
  abhiProject = i;
  codeFooter("Chalao");
  setTimeout(codeChalao, 100);
};
window.codeChalao = () => {
  const p = projects[abhiProject];
  const frame = document.getElementById("runFrame");
  const out = document.getElementById("consoleOut");
  if(p.bhasha === "Python"){
    frame.srcdoc = `<body style="font-family:Arial;padding:24px">
      <h2>Python code</h2><pre>${bachao(p.code)}</pre></body>`;
    out.innerText = "Python yaha nahi chalta brother, code copy karke chalao.";
    return;
  }
  frame.srcdoc = p.code.includes("<html") ? p.code
    : `<!DOCTYPE html><html><body><script>${p.code}<\/script></body></html>`;
  out.innerText = "▶ Running " + p.naam + "...\n✓ Chal gaya";
};
window.codeRoko = () => {
  document.getElementById("runFrame").srcdoc = "";
  document.getElementById("consoleOut").innerText = "■ Ruk gaya";
};

window.codeCopy = async i => {
  await navigator.clipboard?.writeText(projects[i].code);
  alert("Code copy ho gaya brother.");
};
window.codeDownload = () => {
  const p = projects[abhiProject];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([p.code], { type:"text/plain" }));
  a.download = p.naam.replace(/\s+/g,"-") +
    (p.bhasha === "Python" ? ".py" : ".html");
  a.click();
};
window.galtiSudharo = async () => {
  const box = document.getElementById("codeMenuAndar");
  box.innerHTML = "<p>Galti dhundhi ja rahi hai...</p>";
  try{
    const jawab = await askAI(
      "Is code ki galti Hindi me batao aur sahi code do:\n" +
      projects[abhiProject].code.slice(0, 4000));
    box.innerHTML = `<pre style="white-space:pre-wrap">${bachao(jawab)}</pre>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};
window.codeSamjhao = async () => {
  const box = document.getElementById("codeMenuAndar");
  box.innerHTML = "<p>Samjhaya ja raha hai...</p>";
  try{
    const jawab = await askAI(
      "Is code ko asaan Hindi me point bana ke samjhao:\n" +
      projects[abhiProject].code.slice(0, 4000));
    box.innerHTML = `<p style="white-space:pre-wrap;line-height:1.7">${jawab}</p>`;
  }catch(e){ box.innerHTML = "<p>Brain se baat nahi hui brother.</p>"; }
};

window.communityCodeDaalo = i => {
  const p = projects[i];
  communityCode.unshift({
    naam:p.naam, bananeWala:"Tum", kism:p.kism, bhasha:p.bhasha,
    icon:"💻", rang:"#312e81", pasand:0, pasandKiya:false,
    samay:"Abhi abhi", code:p.code, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Code Community me chala gaya brother.");
  codeFooter("Community");
};
window.communityCodeChalao = i => {
  const x = communityCode[i];
  projects.unshift({ naam:x.naam, bhasha:"HTML", kism:x.kism, code:x.code });
  abhiProject = 0;
  saveProjects();
  codeFooter("Chalao");
  setTimeout(codeChalao, 100);
};
window.codePasand = i => {
  const x = communityCode[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  codeFooter("Community");
};
function codeCommentHtml(x){
  const i = communityCode.indexOf(x);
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
        <input id="codecommentIn-${i}" placeholder="Comment likho..." style="flex:1">
        <button onclick="codeCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.codeCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  codeFooter("Community");
};
window.codeCommentBhejo = i => {
  const input = document.getElementById("codecommentIn-" + i);
  if(!input.value.trim()) return;
  communityCode[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  codeFooter("Community");
};
window.codeBaanto = async naam => {
  const baat = "Mera code dekho: " + naam + " - Hamara AI Code Community";
  if(navigator.share) navigator.share({ title:naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
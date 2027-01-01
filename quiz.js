import { askAI } from "./brain-link.js";

const SAWAL = [
  ["Bharat ka sabse bada rajya kaun sa hai?",["Rajasthan","Maharashtra","Madhya Pradesh","Uttar Pradesh"],0,"Iska registan mashhoor hai"],
  ["Paani ka formula kya hai?",["CO2","H2O","O2","NaCl"],1,"Do hydrogen, ek oxygen"],
  ["Taj Mahal kis sheher me hai?",["Delhi","Jaipur","Agra","Lucknow"],2,"Yamuna kinare hai"],
  ["Ek saal me kitne din hote hai?",["360","364","365","366"],2,"Leap saal alag hai"],
  ["Suraj kis disha se nikalta hai?",["Paschim","Poorab","Uttar","Dakshin"],1,"Subah wali disha"],
  ["Bharat ki rajdhani kya hai?",["Mumbai","Kolkata","New Delhi","Chennai"],2,"Sansad wahi hai"],
  ["Sabse tez daudne wala janwar?",["Sher","Cheetah","Ghoda","Hiran"],1,"Dhabbe wala hai"],
  ["15 + 27 kitna hota hai?",["32","42","52","40"],1,"15 aur 25 hota 40"],
  ["Chand par pehla kadam kisne rakha?",["Yuri Gagarin","Neil Armstrong","Rakesh Sharma","Kalpana Chawla"],1,"1969 me hua tha"],
  ["Ped paudhe khana kaise banate hai?",["Jad se","Photosynthesis se","Hawa se","Mitti kha ke"],1,"Suraj ki roshni lagti hai"],
  ["Ganga nadi kaha se nikalti hai?",["Gangotri","Haridwar","Prayagraj","Patna"],0,"Pahado se aati hai"],
  ["Computer ka dimaag kise kehte hai?",["RAM","CPU","Monitor","Keyboard"],1,"Teen akshar hai"],
  ["Ek ghante me kitne second?",["600","3600","60","360"],1,"60 guna 60"],
  ["Sabse bada grah kaun sa hai?",["Shani","Mangal","Brihaspati","Prithvi"],2,"Jupiter kehte hai"],
  ["Bharat ka rashtriya phool?",["Gulab","Kamal","Genda","Surajmukhi"],1,"Paani me khilta hai"],
  ["9 x 8 kitna hota hai?",["64","72","81","69"],1,"9 x 4 ka dugna"],
  ["Hawa me sabse zyada kaun si gas hai?",["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],2,"78 percent hai"],
  ["Madhya Pradesh ki rajdhani?",["Indore","Jabalpur","Bhopal","Gwalior"],2,"Jheelo ka sheher"],
  ["Pehla Bharatiya antariksh yatri?",["Rakesh Sharma","Vikram Sarabhai","APJ Abdul Kalam","Sunita Williams"],0,"1984 me gaye the"],
  ["Barf kis temperature par pighalti hai?",["0 degree","10 degree","50 degree","100 degree"],0,"Thanda wala number"]
];

let quiz = JSON.parse(localStorage.getItem("quizHaal") || "null") ||
  { level:1, streak:0, sahi:0, kul:0 };
let list = [], number = 0, samay = 20, ghadi = null, jawabDiya = false;
let madad = { pachas:true, hint:true, skip:true };

const coinPadho = () => {
  const h = JSON.parse(localStorage.getItem("janwarDuniya") || "{}");
  return h.coin || 500;
};
const coinJodo = n => {
  const h = JSON.parse(localStorage.getItem("janwarDuniya") || "{}");
  h.coin = (h.coin || 500) + n;
  localStorage.setItem("janwarDuniya", JSON.stringify(h));
};
const saveQuiz = () => localStorage.setItem("quizHaal", JSON.stringify(quiz));

window.openQuiz = () => {
  kholoPanel("Sawal Jawab", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#fb923c,#ea580c)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/2753.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:23px;display:block">Sawal Jawab</b>
          <span style="opacity:.92;font-size:14px">Dimaag lagao inaam jeeto</span>
        </div>
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3c6.png"
             style="width:48px;height:48px;margin-left:auto">
      </div>
      <div id="quizUpar" style="display:grid;grid-template-columns:repeat(3,1fr);
           gap:9px;padding:13px"></div>
      <div id="quizBeech" style="padding:0 13px 15px"></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Khelo","🎮"],["Level","▥"],["Inaam","🏆"],["Dost","☺"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="qfoot-${n}" onclick="qFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:12px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  uparQuiz();
  qFooter("Khelo");
};

function uparQuiz(){
  document.getElementById("quizUpar").innerHTML = `
    ${[["Level",quiz.level],["Coins",coinPadho()],["Streak",quiz.streak]]
      .map(([n,v]) => `
      <div style="padding:12px;border-radius:17px;background:#17172b;
           border:1px solid #33335c;text-align:center">
        <span style="color:#9a9ac2;font-size:12px">${n}</span>
        <b style="display:block;font-size:21px">${v}</b>
      </div>`).join("")}`;
}

window.qFooter = n => {
  ["Khelo","Level","Inaam","Dost","Menu"].forEach(x => {
    const b = document.getElementById("qfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  clearInterval(ghadi);
  const box = document.getElementById("quizBeech");

  if(n === "Khelo") box.innerHTML = `
    <b style="font-size:19px">Kaun se sawal kheloge?</b>
    ${["Sab Mila Ke","Padhai","Bharat","Khel","Brain Se Naye Sawal"].map(k => `
      <button class="bigBtn ${k === "Sab Mila Ke" ? "gold" : "ghost"}"
        style="margin:7px 0" onclick="khelShuru('${k}')">${k}</button>`).join("")}
    <p style="color:#9a9ac2;font-size:13px">
      10 sawal, har sawal 20 second. Sahi jawab par 20 coin.</p>`;

  if(n === "Level") box.innerHTML = `
    <b style="font-size:19px">Tera Level ${quiz.level}</b>
    <div style="height:14px;background:#333;border-radius:99px;margin:13px 0">
      <div style="height:14px;border-radius:99px;
           background:linear-gradient(90deg,#fb923c,#a855f7);
           width:${quiz.sahi % 10 * 10}%"></div>
    </div>
    <p>Kul sawal: ${quiz.kul}<br>Sahi jawab: ${quiz.sahi}<br>
       Lagatar sahi: ${quiz.streak}</p>
    <button class="bigBtn gold" onclick="qFooter('Khelo')">Khelna Shuru Karo</button>`;

  if(n === "Inaam") box.innerHTML = `
    <b style="font-size:19px">Inaam</b>
    ${[["Roz ka pehla khel","50 coin"],["5 lagatar sahi","100 coin"],
       ["10 me se 10 sahi","Gift dabba"],["Level badha","200 coin"]]
      .map(([a,b]) => `
      <div style="display:flex;justify-content:space-between;padding:13px 0;
           border-bottom:1px solid #ffffff22">
        <span>${a}</span><b style="color:#ffd54d">${b}</b>
      </div>`).join("")}
    <p style="color:#9a9ac2;font-size:13px">
      Coin game ki dukaan me bhi chalenge.</p>`;

  if(n === "Dost") box.innerHTML = `
    <b style="font-size:19px">Dost Se Muqabla</b>
    ${["Rahul","Priya","Arman"].map(d => `
      <div style="display:flex;justify-content:space-between;align-items:center;
           padding:12px 0;border-bottom:1px solid #ffffff22">
        <span><span style="color:#66bb6a">●</span> ${d}</span>
        <button class="bigBtn" style="width:auto;padding:9px 15px"
          onclick="khelShuru('Sab Mila Ke')">Challenge</button>
      </div>`).join("")}
    <p style="color:#9a9ac2;font-size:13px">
      Abhi dost bot hai, Firebase ke baad asli dost honge.</p>`;

  if(n === "Menu") box.innerHTML = `
    <b style="font-size:19px">Menu</b>
    ${[["Awaaz Band / Chalu","alert('Awaaz setting save ho gayi')"],
       ["Sawal ki Bhasha","alert('Abhi Hindi hai bhai')"],
       ["Mera Record","qFooter('Level')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:6px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

window.khelShuru = async kism => {
  madad = { pachas:true, hint:true, skip:true };
  number = 0;
  if(kism === "Brain Se Naye Sawal"){
    document.getElementById("quizBeech").innerHTML =
      "<p>Brain naye sawal bana raha hai, ruk...</p>";
    try{
      const jawab = await askAI(
        "10 asaan Hindi quiz sawal de. Har line is tarah: " +
        "sawal|jawab1|jawab2|jawab3|jawab4|sahi number 0 se 3|hint. " +
        "Sirf 10 line, aur kuch nahi.");
      list = jawab.split("\n").filter(l => l.includes("|")).slice(0,10)
        .map(l => {
          const p = l.split("|");
          return [p[0], p.slice(1,5), parseInt(p[5]) || 0, p[6] || ""];
        });
      if(list.length < 5) throw 0;
    }catch(e){
      list = [...SAWAL].sort(() => Math.random() - .5).slice(0,10);
    }
  } else {
    list = [...SAWAL].sort(() => Math.random() - .5).slice(0,10);
  }
  sawalDikhao();
};

function sawalDikhao(){
  if(number >= list.length){
    clearInterval(ghadi);
    document.getElementById("quizBeech").innerHTML = `
      <div style="text-align:center;padding:18px 0">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3c6.png"
             style="width:82px;height:82px">
        <h2>Khel Khatam</h2>
        <p>Streak ${quiz.streak} · Coin ${coinPadho()}</p>
        <button class="bigBtn gold" onclick="khelShuru('Sab Mila Ke')">
          Phir Khelo</button>
      </div>`;
    return;
  }
  jawabDiya = false;
  samay = 20;
  const [sawal, jawab] = list[number];
  document.getElementById("quizBeech").innerHTML = `
    <div style="padding:17px;border-radius:22px;background:#12122a;
         border:1px solid #33335c">
      <div style="display:flex;align-items:center;gap:12px">
        <span>Sawal <b style="color:#fb923c">${number + 1}/${list.length}</b></span>
        <div style="flex:1;height:9px;background:#333;border-radius:99px">
          <div style="height:9px;border-radius:99px;
               background:linear-gradient(90deg,#fb923c,#ffd54d);
               width:${(number + 1) / list.length * 100}%"></div>
        </div>
        <b id="ghadiBox" style="width:54px;height:54px;border-radius:50%;
           display:grid;place-items:center;border:4px solid #fb923c;
           font-size:19px">20</b>
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <h2 style="flex:1;line-height:1.35">${sawal}</h2>
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f43c.png"
             style="width:76px;height:76px">
      </div>
      <div id="jawabBox">
        ${jawab.map((j,i) => `
          <button id="jawab-${i}" onclick="jawabChuno(${i})"
            style="width:100%;text-align:left;padding:15px;margin:7px 0;
              border-radius:17px;border:1px solid #33335c;background:#17172b;
              color:#fff;font-size:16px">
            <b style="display:inline-grid;place-items:center;width:34px;height:34px;
               border-radius:10px;background:#2b2452;margin-right:11px">
              ${"ABCD"[i]}</b>${j}
          </button>`).join("")}
      </div>
      <p id="hintBox" style="color:#ffd54d;min-height:20px"></p>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:9px">
        <button class="bigBtn ghost" onclick="madadUse('pachas')">50-50</button>
        <button class="bigBtn ghost" onclick="madadUse('hint')">Hint</button>
        <button class="bigBtn ghost" onclick="madadUse('skip')">Skip</button>
      </div>
    </div>`;

  clearInterval(ghadi);
  ghadi = setInterval(() => {
    samay--;
    const g = document.getElementById("ghadiBox");
    if(g) g.innerText = samay;
    if(samay <= 0){
      clearInterval(ghadi);
      quiz.streak = 0; quiz.kul++; saveQuiz(); uparQuiz();
      jawabRang(-1);
      setTimeout(() => { number++; sawalDikhao(); }, 1500);
    }
  }, 1000);
}

function jawabRang(chuna){
  const sahi = list[number][2];
  list[number][1].forEach((_,i) => {
    const b = document.getElementById("jawab-" + i);
    if(!b) return;
    if(i === sahi) b.style.background = "linear-gradient(145deg,#16a34a,#14532d)";
    else if(i === chuna) b.style.background = "linear-gradient(145deg,#dc2626,#7f1d1d)";
    b.disabled = true;
  });
}

window.jawabChuno = i => {
  if(jawabDiya) return;
  jawabDiya = true;
  clearInterval(ghadi);
  quiz.kul++;
  if(i === list[number][2]){
    quiz.sahi++; quiz.streak++;
    coinJodo(20);
    if(quiz.streak % 5 === 0) coinJodo(100);
    if(quiz.sahi % 10 === 0){ quiz.level++; coinJodo(200); }
  } else quiz.streak = 0;
  saveQuiz(); uparQuiz(); jawabRang(i);
  setTimeout(() => { number++; sawalDikhao(); }, 1500);
};

window.madadUse = kism => {
  if(!madad[kism]) return alert("Ye madad use ho gayi bhai");
  madad[kism] = false;
  const sahi = list[number][2];
  if(kism === "pachas"){
    let hataye = 0;
    list[number][1].forEach((_,i) => {
      if(i !== sahi && hataye < 2){
        document.getElementById("jawab-" + i).style.opacity = ".18";
        document.getElementById("jawab-" + i).disabled = true;
        hataye++;
      }
    });
  }
  if(kism === "hint")
    document.getElementById("hintBox").innerText =
      "Hint: " + (list[number][3] || "Dhyaan se socho bhai");
  if(kism === "skip"){
    clearInterval(ghadi);
    number++;
    sawalDikhao();
  }
};

window.stopQuiz = () => clearInterval(ghadi);
import { askAI } from "./brain-link.js";

const SAWAL_BANK = [
  ["Bharat ki rajdhani kya hai?", ["Mumbai","Delhi","Kolkata","Chennai"], 1],
  ["Suraj kis disha se nikalta hai?", ["Paschim","Uttar","Purab","Dakshin"], 2],
  ["Paani ka formula kya hai?", ["CO2","H2O","O2","NaCl"], 1],
  ["Ek saal me kitne din hote hai?", ["360","365","364","366"], 1],
  ["Sabse bada grah kaun sa hai?", ["Dharti","Mangal","Shani","Brihaspati"], 3],
  ["Taj Mahal kaha hai?", ["Delhi","Agra","Jaipur","Lucknow"], 1],
  ["15 + 27 kitna hota hai?", ["32","42","52","41"], 1],
  ["Machhli saans kis se leti hai?", ["Fefde","Naak","Galphade","Khaal"], 2],
  ["Cricket me ek over me kitni gend?", ["4","5","6","8"], 2],
  ["Sabse tez daudne wala jaanwar?", ["Ghoda","Cheetah","Sher","Hiran"], 1],
  ["Dharti Suraj ke chaaron or kitne me ghumti hai?",
    ["1 din","1 mahina","1 saal","10 saal"], 2],
  ["Barf kis par pighalti hai?", ["Garam","Thanda","Dono","Koi nahi"], 0]
];

let sawalNo = 0, sahi = 0, quizList = [];
let timer = null, bacha = 15;

window.openQuiz = () => {
  kholoPanel("Quiz Khel", `
    <div style="text-align:center;padding:8px 0">
      <div style="width:92px;height:92px;border-radius:28px;margin:auto;
        display:grid;place-items:center;
        background:linear-gradient(135deg,#6d5cff,#00c2ff);
        box-shadow:0 18px 42px rgba(109,92,255,.5)">
        <i data-lucide="puzzle" style="width:46px;height:46px"></i>
      </div>
    </div>
    <p style="text-align:center">
      10 sawal, har sawal 15 second.<br>
      Har sahi jawab par <b>10 gems</b><br>
      Saare sahi toh <b>50 gems extra</b>
    </p>
    <select id="quizType">
      <option value="bank">Aam Sawal, turant</option>
      <option value="ai">AI Ke Sawal, naye har baar</option>
    </select>
    <button class="bigBtn" onclick="quizShuru()">Khel Shuru Karo</button>
    <div id="quizBox"></div>`);
  window.iconBanao?.();
  window.playAppMusic?.("edm");
};

window.quizShuru = async () => {
  sawalNo = 0;
  sahi = 0;
  const type = document.getElementById("quizType").value;

  if(type === "bank"){
    quizList = [...SAWAL_BANK]
      .sort(() => Math.random() - .5).slice(0, 10);
    sawalDikhao();
    return;
  }

  document.getElementById("quizBox").innerHTML =
    `<div class="bubble ai">AI sawal bana raha hai, ruk...</div>`;

  try{
    const jawab = await askAI(
      `10 asaan quiz sawal bana Roman Hindi me, baccho ke liye.
Har sawal bilkul is tarah, ek line me:
Sawal? | galat | sahi | galat | galat | 2
Aakhri number sahi jawab ka hai, 1 se 4 tak.
Sirf 10 line de, kuch aur mat likh.`);

    quizList = jawab.split("\n")
      .filter(l => l.includes("|"))
      .map(l => {
        const h = l.split("|").map(s => s.trim());
        return [h[0], [h[1], h[2], h[3], h[4]], (+h[5] || 1) - 1];
      })
      .filter(q => q[0] && q[1].every(Boolean))
      .slice(0, 10);

    if(quizList.length < 3) throw new Error("kam sawal");
  }catch(e){
    quizList = [...SAWAL_BANK]
      .sort(() => Math.random() - .5).slice(0, 10);
  }
  sawalDikhao();
};

function sawalDikhao(){
  clearInterval(timer);
  if(sawalNo >= quizList.length) return quizKhatam();

  const [sawal, jawab, sahiNo] = quizList[sawalNo];
  bacha = 15;
  const box = document.getElementById("quizBox");
  box.innerHTML = `
    <p style="color:#9a9ac2">
      Sawal ${sawalNo + 1} / ${quizList.length}
      | ${sahi} sahi
      | Time <b id="quizTimer">15</b>
    </p>
    <div style="height:9px;background:#101024;border-radius:7px">
      <div id="quizBar" style="height:9px;width:100%;border-radius:7px;
        background:linear-gradient(90deg,#6d5cff,#00c2ff);
        transition:1s linear"></div>
    </div>
    <h3 id="quizSawal"></h3>
    <div id="quizJawab"></div>`;

  document.getElementById("quizSawal").innerText = sawal;
  const jawabBox = document.getElementById("quizJawab");

  jawab.forEach((j, i) => {
    const btn = document.createElement("button");
    btn.className = "bigBtn ghost";
    btn.style.textAlign = "left";
    btn.innerText = "ABCD"[i] + ". " + j;
    btn.onclick = () => jawabDo(i, sahiNo);
    jawabBox.appendChild(btn);
  });

  timer = setInterval(() => {
    bacha--;
    const t = document.getElementById("quizTimer");
    const bar = document.getElementById("quizBar");
    if(t) t.innerText = bacha;
    if(bar) bar.style.width = (bacha / 15 * 100) + "%";
    if(bacha <= 0){
      clearInterval(timer);
      sawalNo++;
      alert("Time khatam. Sahi tha: " + jawab[sahiNo]);
      sawalDikhao();
    }
  }, 1000);
}

window.jawabDo = (chuna, sahiNo) => {
  clearInterval(timer);
  const jawab = quizList[sawalNo][1];
  if(chuna === sahiNo){
    sahi++;
    alert("Sahi bhai. 10 gems");
  }else{
    alert("Galat. Sahi tha: " + jawab[sahiNo]);
  }
  sawalNo++;
  sawalDikhao();
};

async function quizKhatam(){
  const extra = sahi === quizList.length ? 50 : 0;
  const mile = sahi * 10 + extra;

  document.getElementById("quizBox").innerHTML = `
    <div style="text-align:center;padding:10px 0">
      <div style="width:92px;height:92px;border-radius:50%;margin:auto;
        display:grid;place-items:center;
        background:linear-gradient(135deg,#b8860b,#ffd54d);
        color:#241a00;box-shadow:0 18px 42px rgba(255,213,77,.35)">
        <i data-lucide="trophy" style="width:46px;height:46px"></i>
      </div>
    </div>
    <h2 style="text-align:center">${sahi} / ${quizList.length} sahi</h2>
    <p style="text-align:center">
      ${mile} gems mile
      ${extra ? "<br>Saare sahi, 50 extra" : ""}
    </p>
    <button class="bigBtn" onclick="quizShuru()">Phir Khelo</button>
    <button class="bigBtn ghost" onclick="openLeaderboard()">
      Top Players Dekho
    </button>`;
  window.iconBanao?.();

  if(window.currentUser && mile){
    await window.updateMyProfile({
      gems:(window.myProfile?.gems ?? 100) + mile
    });
  }
}
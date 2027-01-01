import { askAI } from "./brain-link.js";

let dostList = [
  { naam:"Rahul", icon:"🧑", online:true, unread:3,
    aakhri:"Plaza me milte hai 5 baje?", samay:"10:12 AM" },
  { naam:"Priya", icon:"👧", online:true, unread:2,
    aakhri:"Haha sahi hai, bhej diya maine", samay:"9:47 AM" },
  { naam:"Panda", icon:"🐼", online:true, unread:0,
    aakhri:"Photo bheja hai, dekh lo", samay:"Kal" },
  { naam:"Foxy", icon:"🦊", online:true, unread:1,
    aakhri:"Tumne game khela kya?", samay:"Kal" },
  { naam:"Rohan", icon:"🧒", online:false, unread:0,
    aakhri:"Thanks bro, mil gaya", samay:"Tue" },
  { naam:"Sneha", icon:"👩", online:false, unread:0,
    aakhri:"Kal milte hai na?", samay:"Mon" }
];
let baatcheet = JSON.parse(localStorage.getItem("messageBaat") || "{}");
let abhiDost = dostList[0];
let callTimer = null, callSecond = 0, micBand = false;
let blockList = JSON.parse(localStorage.getItem("blockList") || "[]");

const saveBaat = () =>
  localStorage.setItem("messageBaat", JSON.stringify(baatcheet));

window.openMessage = () => {
  kholoPanel("Message", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:19px 17px;
           background:linear-gradient(145deg,#2563eb,#6d28d9)">
        <div>
          <b style="font-size:27px;display:block">Message</b>
          <span style="opacity:.92;font-size:14px">Dost se baat karo</span>
        </div>
        <span style="font-size:62px;margin-left:auto">🐼🦊</span>
      </div>
      <div id="msgBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Chat","💬"],["Dost","👥"],["Group","👨‍👩‍👧"],["Call","📞"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="msgfoot-${n}" onclick="msgFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:12px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  msgFooter("Chat");
};

window.msgFooter = n => {
  ["Chat","Dost","Group","Call","Menu"].forEach(x => {
    const b = document.getElementById("msgfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  if(n !== "Call") clearInterval(callTimer);
  const box = document.getElementById("msgBeech");

  if(n === "Chat") box.innerHTML = `
    <input placeholder="Search karo... naam ya message"
      oninput="dostKhojo(this.value)">
    <div id="chatList" style="margin-top:8px">
      ${dostList.filter(d => !blockList.includes(d.naam))
        .map(chatPankti).join("")}
    </div>`;

  if(n === "Dost") chatKholo(abhiDost.naam);

  if(n === "Group") box.innerHTML = `
    ${[["Plaza Dost","128 members · 12 online","Rahul: Kal 7 baje Plaza par milte hai?","2 min"],
       ["Tournament Team","24 members · 8 online","Aman: Lobby ready hai, 9 baje","1 hr"],
       ["Dukaan Wale","56 members · 21 online","Suresh: Naya stock aa gaya hai","Kal"]]
      .map(([naam,log,msg,samay]) => `
      <div style="padding:16px;margin:11px 0;border-radius:21px;
           background:#12122a;border:1px solid #33335c">
        <div style="display:flex;justify-content:space-between">
          <b style="font-size:19px">👥 ${naam}</b>
          <span style="color:#9a9ac2;font-size:13px">${samay}</span>
        </div>
        <p style="color:#8ab4ff;margin:7px 0">${log}</p>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="flex:1">${msg}</span>
          <button class="bigBtn" style="width:auto;padding:11px 22px"
            onclick="groupJoin('${naam}')">Join</button>
        </div>
      </div>`).join("")}
    <button class="bigBtn gold" onclick="groupBanao()">+ Create Group</button>`;

  if(n === "Call"){
    callSecond = 0;
    box.innerHTML = `
      <div style="text-align:center;padding:8px 0">
        <div style="width:150px;height:150px;margin:auto;border-radius:50%;
             display:grid;place-items:center;font-size:84px;
             border:5px solid #a855f7;
             background:radial-gradient(circle,#312e81,#11112b);
             box-shadow:0 0 42px #7c3aed88">👧</div>
        <h2 style="margin:14px 0 2px">Priya</h2>
        <p style="color:#c084fc;margin:0">Mobile</p>
        <b id="callSamay" style="font-size:21px">00:00</b>
        <span style="color:#86efac"> ● chal rahi hai...</span>
        <div style="display:flex;align-items:flex-end;gap:4px;height:54px;
             justify-content:center;margin:17px 0">
          ${Array.from({length:36},(_,i) => `
            <div style="width:5px;border-radius:99px;
              height:${10 + Math.abs(Math.sin(i * 1.6)) * 42}px;
              background:linear-gradient(#c084fc,#6366f1)"></div>`).join("")}
        </div>
        <div style="display:flex;justify-content:center;gap:22px">
          <button onclick="micBadlo()" style="width:66px;height:66px;
            border-radius:50%;border:none;background:#1e293b;color:#fff;
            font-size:25px">🎤</button>
          <button onclick="alert('Speaker chalu hai')" style="width:66px;height:66px;
            border-radius:50%;border:none;background:#1e293b;color:#fff;
            font-size:25px">🔊</button>
          <button onclick="giftBhejo()" style="width:66px;height:66px;
            border-radius:50%;border:none;background:#1e293b;color:#fff;
            font-size:25px">🎁</button>
          <button onclick="callBand()" style="width:72px;height:72px;
            border-radius:50%;border:none;background:#dc2626;color:#fff;
            font-size:28px">📞</button>
        </div>
        <p style="color:#9a9ac2;font-size:13px">
          Abhi call bot wali hai. Asli mic Firebase ke baad chalega.</p>
      </div>
      <b>Haal ke call</b>
      ${[["Rahul","Aaj 9:41 · 12:36"],["Ananya","Aaj 8:15 · Missed"],
         ["Amit","Kal 7:22 · 05:18"]].map(([naam,baat]) => `
        <div style="display:flex;justify-content:space-between;padding:13px 0;
             border-bottom:1px solid #ffffff22">
          <span><b>${naam}</b><br>
            <small style="color:#9a9ac2">${baat}</small></span>
          <span style="font-size:23px">📞</span>
        </div>`).join("")}`;
    clearInterval(callTimer);
    callTimer = setInterval(() => {
      callSecond++;
      const t = document.getElementById("callSamay");
      if(t) t.innerText =
        String(Math.floor(callSecond / 60)).padStart(2,"0") + ":" +
        String(callSecond % 60).padStart(2,"0");
    }, 1000);
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#86efac">● Online</span></div>
    </div>
    ${[["Dost Jodo","dostJodo()"],
       ["Block List","blockDikhao()"],
       ["Report Karo","reportKaro()"],
       ["Privacy","alert('Sirf dost hi message kar sakte hai')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}
    <div id="msgMenuAndar"></div>`;
};

function chatPankti(d){
  return `
    <div onclick="chatKholo('${d.naam}')"
      style="display:flex;align-items:center;gap:13px;padding:13px 2px;
             border-bottom:1px solid #ffffff18;cursor:pointer">
      <div style="position:relative;width:58px;height:58px;border-radius:50%;
           display:grid;place-items:center;font-size:34px;
           background:linear-gradient(145deg,#312e81,#17172b)">
        ${d.icon}
        ${d.online ? `<span style="position:absolute;right:1px;bottom:2px;
          width:14px;height:14px;border-radius:50%;background:#22c55e;
          border:2px solid #0d0d24"></span>` : ""}
      </div>
      <div style="flex:1">
        <b>${d.naam}</b><br>
        <span style="color:#b9b9d6;font-size:14px">${d.aakhri}</span>
      </div>
      <div style="text-align:right">
        <span style="color:#c084fc;font-size:13px">${d.samay}</span>
        ${d.unread ? `<b style="display:grid;place-items:center;width:27px;
          height:27px;margin:5px 0 0 auto;border-radius:50%;
          background:#7c3aed">${d.unread}</b>` : ""}
      </div>
    </div>`;
}
window.dostKhojo = baat => {
  document.getElementById("chatList").innerHTML =
    dostList.filter(d =>
      d.naam.toLowerCase().includes(baat.toLowerCase()) &&
      !blockList.includes(d.naam)).map(chatPankti).join("");
};

window.chatKholo = naam => {
  abhiDost = dostList.find(d => d.naam === naam) || dostList[0];
  abhiDost.unread = 0;
  if(!baatcheet[naam]) baatcheet[naam] = [
    { mera:false, text:"Hi bhai, Plaza me aaye the kya?" },
    { mera:true, text:"Haan, dukaan lagayi thi maine" },
    { mera:false, text:"Mera lomdi Lv 18 ho gaya, fight kare?" }
  ];
  ["Chat","Dost","Group","Call","Menu"].forEach(x => {
    const b = document.getElementById("msgfoot-" + x);
    if(b){
      b.style.background = x === "Dost"
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === "Dost" ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("msgBeech");
  box.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;padding-bottom:12px;
         border-bottom:1px solid #ffffff22">
      <button onclick="msgFooter('Chat')" style="background:none;border:none;
        color:#fff;font-size:24px">←</button>
      <span style="font-size:42px">${abhiDost.icon}</span>
      <div style="flex:1"><b style="font-size:19px">${abhiDost.naam}</b><br>
        <span style="color:${abhiDost.online ? "#86efac" : "#9a9ac2"};font-size:13px">
          ${abhiDost.online ? "● Online" : "Offline"}</span></div>
      <button onclick="msgFooter('Call')" style="background:none;border:none;
        font-size:24px">📞</button>
      <button onclick="blockKaro()" style="background:none;border:none;
        color:#f87171;font-weight:bold">Block</button>
    </div>
    <div id="baatBox" style="height:340px;overflow:auto;padding:14px 2px">
      ${baatcheet[naam].map(m => bulbul(m)).join("")}
    </div>
    <div style="display:flex;gap:8px;align-items:center">
      <button onclick="giftBhejo()" style="width:50px;height:50px;border-radius:50%;
        border:none;background:#1e293b;font-size:22px">🎁</button>
      <input id="msgIn" placeholder="Message likho" style="flex:1"
        onkeydown="if(event.key==='Enter')msgBhejo()">
      <button onclick="awaazMsg()" style="width:50px;height:50px;border-radius:50%;
        border:none;background:#1e293b;font-size:22px">🎤</button>
      <button onclick="msgBhejo()" style="width:54px;height:54px;border-radius:50%;
        border:none;color:#fff;font-size:22px;
        background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
    </div>`;
  const b = document.getElementById("baatBox");
  b.scrollTop = b.scrollHeight;
};

function bulbul(m){
  return `
    <div style="display:flex;justify-content:${m.mera ? "flex-end" : "flex-start"};
         margin:9px 0">
      <div style="max-width:76%;padding:12px 15px;line-height:1.5;
           border-radius:${m.mera ? "19px 19px 5px 19px" : "19px 19px 19px 5px"};
           background:${m.mera
             ? "linear-gradient(145deg,#7c3aed,#6d28d9)" : "#1c1c38"}">
        ${m.text}
        ${m.mera ? `<span style="color:#93c5fd;font-size:12px"> ✓✓</span>` : ""}
      </div>
    </div>`;
}

window.msgBhejo = async () => {
  const input = document.getElementById("msgIn");
  const text = input.value.trim();
  if(!text) return;
  const naam = abhiDost.naam;
  baatcheet[naam].push({ mera:true, text });
  saveBaat();
  input.value = "";
  chatKholo(naam);
  const box = document.getElementById("baatBox");
  box.innerHTML += `<p style="color:#9a9ac2">${naam} likh raha hai...</p>`;
  box.scrollTop = box.scrollHeight;
  let jawab;
  try{
    jawab = await askAI(
      "Tum " + naam + " naam ke dost ho, game khelte ho. " +
      "Is message ka chhota dostana Hinglish jawab do, 1-2 line: " + text);
  }catch(e){
    jawab = "Sahi hai bhai, Plaza me milte hai phir.";
  }
  baatcheet[naam].push({ mera:false, text:jawab });
  saveBaat();
  if(abhiDost.naam === naam) chatKholo(naam);
};

window.giftBhejo = () => {
  const h = JSON.parse(localStorage.getItem("janwarDuniya") || "{}");
  if(!h.bag?.gift) return alert("Gift dabba nahi hai bhai, dukaan se lo");
  h.bag.gift--;
  localStorage.setItem("janwarDuniya", JSON.stringify(h));
  baatcheet[abhiDost.naam] = baatcheet[abhiDost.naam] || [];
  baatcheet[abhiDost.naam].push({ mera:true, text:"🎁 Gift bheja hai, kholo" });
  baatcheet[abhiDost.naam].push({ mera:false, text:"Thank you bhai, bada mast hai" });
  saveBaat();
  chatKholo(abhiDost.naam);
};
window.awaazMsg = () =>
  alert("Mic dabaa ke bolo wala hissa Firebase ke baad chalega bhai.");

window.groupJoin = naam => alert(naam + " group join ho gaya bhai.");
window.groupBanao = () => alert("Naya group ban gaya bhai, dost jodo.");
window.callBand = () => {
  clearInterval(callTimer);
  alert("Call band ho gayi, " + callSecond + " second baat hui.");
  msgFooter("Chat");
};
window.micBadlo = () => {
  micBand = !micBand;
  alert(micBand ? "Mic band" : "Mic chalu");
};
window.blockKaro = () => {
  blockList.push(abhiDost.naam);
  localStorage.setItem("blockList", JSON.stringify(blockList));
  alert(abhiDost.naam + " block ho gaya.");
  msgFooter("Chat");
};
window.dostJodo = () => {
  document.getElementById("msgMenuAndar").innerHTML = `
    <input id="nayaDost" placeholder="Dost ka naam likho">
    <button class="bigBtn" onclick="dostJodDiya()">Dost Jodo</button>`;
};
window.dostJodDiya = () => {
  const naam = document.getElementById("nayaDost").value.trim();
  if(!naam) return;
  dostList.unshift({ naam, icon:"🧑", online:true, unread:0,
    aakhri:"Naya dost joda", samay:"Abhi" });
  alert(naam + " dost ban gaya bhai.");
  msgFooter("Chat");
};
window.blockDikhao = () => {
  document.getElementById("msgMenuAndar").innerHTML =
    "<p>" + (blockList.join("<br>") || "Koi block nahi hai.") + "</p>";
};
window.reportKaro = () =>
  alert("Report bhej di gayi bhai. Galat bolne wale ko Block bhi kar sakte ho.");
window.stopMessage = () => clearInterval(callTimer);
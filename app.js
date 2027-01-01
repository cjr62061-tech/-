import { askAI } from "./brain-link.js";

const $ = s => document.querySelector(s);
window.$ = $;

// 3D graphic wala style, yahi se lagega
const st = document.createElement("style");
st.textContent = `
#appGrid{perspective:700px}
#appGrid>div{transition:transform .18s ease}
#appGrid>div:active{transform:scale(.9)}
.appIcon{
  position:relative;overflow:hidden;
  transform:rotateX(14deg) rotateY(-10deg);
  transform-style:preserve-3d;
  transition:transform .25s ease;
  border:1px solid rgba(255,255,255,.35)!important;
}
.appIcon::before{
  content:"";position:absolute;left:6%;right:6%;top:4%;height:42%;
  border-radius:16px 16px 50% 50%;
  background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0));
  z-index:1;
}
.appIcon::after{
  content:"";position:absolute;inset:auto 8% 5% 8%;height:16%;
  border-radius:50%;background:rgba(0,0,0,.35);filter:blur(5px);
}
#appGrid>div:hover .appIcon{transform:rotateX(4deg) rotateY(-3deg) translateY(-4px)}
#appGrid span{text-shadow:0 2px 6px rgba(0,0,0,.7)}
`;
document.head.appendChild(st);

document.querySelectorAll(".nav").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll(".nav").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".page").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    document.getElementById(b.dataset.page).classList.add("active");
    window.playAppMusic?.(b.dataset.page);
    window.iconBanao?.();
  };
});

$("#menuBtn").onclick = () => {
  $("#drawer").classList.add("open");
  $("#shade").style.display = "block";
  window.iconBanao?.();
};

window.closeAll = () => {
  $("#drawer").classList.remove("open");
  $("#shade").style.display = "none";
  $("#panel").style.display = "none";
  window.stopGame?.();
  window.stopCozy?.();
  window.gaanaRoko?.();
};

window.kholoPanel = (naam, html) => {
  $("#drawer").classList.remove("open");
  $("#shade").style.display = "block";
  $("#panel").style.display = "block";
  $("#panelTitle").innerText = naam;
  $("#panelBody").innerHTML = html;
  $("#panel").scrollTop = 0;
  window.iconBanao?.();
};

// 24 App, har ek par sticker tasveer, dekh ke pehchan
const APPS = [
  ["1f4da","Book AI","openBook()","linear-gradient(145deg,#f59e0b,#b45309)"],
  ["1f4c4","PDF AI","openPdf()","linear-gradient(145deg,#ef4444,#991b1b)"],
  ["1f3ac","Video AI","openVideoAI()","linear-gradient(145deg,#8b5cf6,#5b21b6)"],
  ["1f5bc","Image AI","openImage()","linear-gradient(145deg,#06b6d4,#155e75)"],
  ["1f3b5","Music","openMusic()","linear-gradient(145deg,#ec4899,#9d174d)"],
  ["1f43c","3D Character","openCharacter()","linear-gradient(145deg,#6366f1,#312e81)"],
  ["1f4ca","Excel","openExcel()","linear-gradient(145deg,#22c55e,#166534)"],
  ["1f39e","Animation","openAnimation()","linear-gradient(145deg,#f97316,#9a3412)"],
  ["1f4bb","Code AI","openCode()","linear-gradient(145deg,#334155,#020617)"],
  ["1f3a4","Voice AI","openVoice()","linear-gradient(145deg,#14b8a6,#115e59)"],
  ["1f3ae","Game 3D","openGame()","linear-gradient(145deg,#a855f7,#581c87)"],
  ["1f4ac","Text Chat","openTextChat()","linear-gradient(145deg,#3b82f6,#1e3a8a)"],
  ["1f4f9","Video Chat","openVideoChat()","linear-gradient(145deg,#0ea5e9,#075985)"],
  ["1f3e0","Cozy Loft","openCozy()","linear-gradient(145deg,#d97706,#78350f)"],
  ["1f465","Friends","openFriends()","linear-gradient(145deg,#10b981,#065f46)"],
  ["2709","Message","openPrivate()","linear-gradient(145deg,#f43f5e,#881337)"],
  ["1f4f8","Photo Jaadu","openPhotoAI()","linear-gradient(145deg,#eab308,#854d0e)"],
  ["1f4d6","Kahani","openStory()","linear-gradient(145deg,#fb7185,#9f1239)"],
  ["1f9e9","Quiz","openQuiz()","linear-gradient(145deg,#84cc16,#3f6212)"],
  ["1f3a7","Gaana","openSong()","linear-gradient(145deg,#d946ef,#701a75)"],
  ["1f3ad","Awaaz Badlo","openVoiceChange()","linear-gradient(145deg,#7c3aed,#3b0764)"],
  ["1f6cd","Dukaan","openShop()","linear-gradient(145deg,#f59e0b,#92400e)"],
  ["1f3c6","Top Players","openLeaderboard()","linear-gradient(145deg,#facc15,#a16207)"],
  ["1f43e","My Creature","meraJaanwarDikhao()","linear-gradient(145deg,#34d399,#064e3b)"]
];

function appsDikhao(list = APPS){
  $("#appGrid").innerHTML = list.map(a => `
    <div onclick="${a[2]}">
      <div class="appIcon" style="background:${a[3]};box-shadow:0 14px 24px rgba(0,0,0,.5),inset 0 2px 2px rgba(255,255,255,.5),inset 0 -8px 14px rgba(0,0,0,.45)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${a[0]}.png"
             alt="${a[1]}"
             style="width:40px;height:40px;position:relative;z-index:2;filter:drop-shadow(0 5px 5px rgba(0,0,0,.55))">
      </div>
      <span>${a[1]}</span>
    </div>`).join("") || "<p>Koi app nahi mila bhai</p>";
}
appsDikhao();

window.searchApps = t =>
  appsDikhao(APPS.filter(a =>
    a[1].toLowerCase().includes(t.toLowerCase())));

window.newChat = () => {
  closeAll();
  document.querySelector('[data-page="homePage"]').click();
  $("#chat").innerHTML = `
    <div class="hero">
      <div id="heroPanda"></div>
      <h1 id="welcome">What can I help<br>you today?</h1>
      <p>Chat, photo, video, game, kahani, sab ek jagah</p>
    </div>
    <div class="chips">
      <button onclick="chipAsk(this)">Write</button>
      <button onclick="chipAsk(this)">Ideas</button>
      <button onclick="chipAsk(this)">Code</button>
      <button onclick="chipAsk(this)">Study</button>
    </div>`;
  window.heroPandaBanao?.();
};

window.chipAsk = btn => {
  $("#msg").value = btn.innerText.trim() + " me madad karo: ";
  $("#msg").focus();
};

async function bhejo(){
  const t = $("#msg").value.trim();
  if(!t) return;
  document.querySelector(".hero")?.remove();
  document.querySelector(".chips")?.remove();

  const mera = document.createElement("div");
  mera.className = "bubble mera";
  mera.innerText = t;
  $("#chat").appendChild(mera);
  $("#msg").value = "";

  const wait = document.createElement("div");
  wait.className = "bubble ai";
  wait.innerText = "Soch raha hu...";
  $("#chat").appendChild(wait);
  window.scrollTo(0, document.body.scrollHeight);

  try{
    const jawab = await askAI(t, window.currentUser?.email || "");
    wait.innerText = jawab;
    window.saveChat?.(t, jawab);
  }catch(e){
    wait.innerText = "Brain se baat nahi hui bhai. Server chalu hai kya, wo dekh.";
  }
  window.scrollTo(0, document.body.scrollHeight);
}
$("#sendBtn").onclick = bhejo;
$("#msg").addEventListener("keydown", e => {
  if(e.key === "Enter") bhejo();
});

// Dost ke ghar wala link
const gharWala = new URLSearchParams(location.search).get("ghar");
if(gharWala){
  setTimeout(() => {
    window.openCozy?.();
    setTimeout(() =>
      window.socket?.emit("cozyJoin", { ghar: gharWala }), 900);
  }, 1100);
}
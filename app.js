import { askAI } from "./brain-link.js";

const $ = s => document.querySelector(s);
window.$ = $;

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

// 24 App, icon library wale, emoji nahi
const APPS = [
  ["book-open","Book AI","openBook()"],
  ["file-text","PDF AI","openPdf()"],
  ["clapperboard","Video AI","openVideoAI()"],
  ["image","Image AI","openImage()"],
  ["music","Music","openMusic()"],
  ["box","3D Character","openCharacter()"],
  ["table-2","Excel","openExcel()"],
  ["pencil-ruler","Animation","openAnimation()"],
  ["code-2","Code AI","openCode()"],
  ["mic","Voice AI","openVoice()"],
  ["gamepad-2","Game 3D","openGame()"],
  ["messages-square","Text Chat","openTextChat()"],
  ["video","Video Chat","openVideoChat()"],
  ["house","Cozy Loft","openCozy()"],
  ["users","Friends","openFriends()"],
  ["mail","Message","openPrivate()"],
  ["camera","Photo Jaadu","openPhotoAI()"],
  ["book-heart","Kahani","openStory()"],
  ["puzzle","Quiz","openQuiz()"],
  ["audio-lines","Gaana","openSong()"],
  ["drama","Awaaz Badlo","openVoiceChange()"],
  ["shopping-bag","Dukaan","openShop()"],
  ["trophy","Top Players","openLeaderboard()"],
  ["paw-print","My Creature","meraJaanwarDikhao()"]
];

function appsDikhao(list = APPS){
  $("#appGrid").innerHTML = list.map(a => `
    <div onclick="${a[2]}">
      <div class="appIcon"><i data-lucide="${a[0]}"></i></div>
      <span>${a[1]}</span>
    </div>`).join("") || "<p>Koi app nahi mila bhai</p>";
  window.iconBanao?.();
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
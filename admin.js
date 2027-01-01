import { db } from "./firebase.js";
import { collection, getDocs, doc, updateDoc }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

let saareUser = [];
let timerSecond = 16 * 60;
let timerChalu = null;

window.openAdmin = async () => {
  // Sirf tera email, dusra koi nahi
  if(!window.isAdmin ||
     window.currentUser?.email?.toLowerCase() !== "cjr62061@gmail.com"){
    alert("Ye sirf admin ke liye hai");
    return;
  }

  window.chatJudJao?.();

  kholoPanel("Admin Panel", `
    <div class="stats">
      <div><b id="statUser">-</b><span>Total User</span></div>
      <div><b id="statOnline">0</b><span>Online</span></div>
      <div><b id="statChat">0 / 150</b><span>Chat Message</span></div>
    </div>

    <h3>Chat Control</h3>
    <p style="color:#9a9ac2;font-size:13px">
      150 message bas rahenge, 151wa aate hi purana delete.<br>
      Har 16 minute me saari chat apne aap saaf.
    </p>
    <p>Agli safai me: <b id="timerBox">16:00</b></p>
    <button class="bigBtn danger" onclick="chatSaafKaro()">
      Abhi Saari Chat Delete Karo
    </button>

    <h3>User Sambhalo</h3>
    <input id="userSearch" placeholder="Username dhundho..."
      oninput="userDikhao(this.value)">
    <div id="userList">Load ho raha hai...</div>

    <h3>Ghoshna</h3>
    <textarea id="ghoshna" placeholder="Sabko kya bolna hai?"></textarea>
    <button class="bigBtn" onclick="ghoshnaBhejo()">Sabko Bhejo</button>
  `);

  window.socket?.emit("adminChatCount");
  await userLoad();
  timerDikhao();
};

async function userLoad(){
  try{
    const snap = await getDocs(collection(db, "users"));
    saareUser = snap.docs.map(d => ({ uid:d.id, ...d.data() }));
  }catch(e){
    saareUser = [];
    const box = document.getElementById("userList");
    if(box){
      box.innerText =
        "User nahi aaye bhai, Firestore Rules dekhna padega";
    }
  }
  const total = document.getElementById("statUser");
  const online = document.getElementById("statOnline");
  if(total) total.innerText = saareUser.length;
  if(online) online.innerText = (window.onlineUsers || []).length;
  userDikhao("");
}

window.userDikhao = (dhundho = "") => {
  const box = document.getElementById("userList");
  if(!box) return;
  const onlineNaam = (window.onlineUsers || []).map(u => u.username);
  const list = saareUser.filter(u =>
    (u.username || "").toLowerCase().includes(dhundho.toLowerCase()));

  box.innerHTML = "";
  if(!list.length){
    box.innerHTML = "<p>Koi user nahi mila</p>";
    return;
  }

  list.forEach(u => {
    const row = document.createElement("div");
    row.className = "userRow";

    const dot = document.createElement("span");
    dot.innerText = onlineNaam.includes(u.username) ? "Online" : "Offline";
    dot.style.cssText = "font-size:11px;color:" +
      (onlineNaam.includes(u.username) ? "#35d07f" : "#9a9ac2");

    const naam = document.createElement("b");
    naam.innerText = "@" + u.username;
    const chhota = document.createElement("small");
    chhota.style.cssText = "display:block;color:#9a9ac2;font-weight:400";
    chhota.innerText =
      "Level " + (u.level ?? 1) + " | " + (u.plan || "free") +
      (u.banned ? " | BAN" : "") + (u.muted ? " | MUTE" : "");
    naam.appendChild(chhota);

    const banBtn = document.createElement("button");
    banBtn.className = u.banned ? "good" : "danger";
    banBtn.innerText = u.banned ? "Unban" : "Ban";
    banBtn.onclick = () => banBadlo(u.uid, !u.banned);

    const muteBtn = document.createElement("button");
    muteBtn.innerText = u.muted ? "Unmute" : "Mute";
    muteBtn.onclick = () => muteBadlo(u.uid, !u.muted);

    row.append(dot, naam, banBtn, muteBtn);
    box.appendChild(row);
  });
};

window.banBadlo = async (uid, ban) => {
  if(!window.isAdmin) return;
  if(!confirm(ban ? "Pakka ban karu?" : "Unban karu?")) return;
  await updateDoc(doc(db, "users", uid), { banned:ban });
  const u = saareUser.find(x => x.uid === uid);
  if(u) u.banned = ban;
  window.socket?.emit("adminBan", {
    uid, username:u?.username, ban,
    email:window.currentUser.email
  });
  userDikhao(document.getElementById("userSearch").value);
  alert(ban ? "Ban ho gaya" : "Unban ho gaya");
};

window.muteBadlo = async (uid, mute) => {
  if(!window.isAdmin) return;
  await updateDoc(doc(db, "users", uid), { muted:mute });
  const u = saareUser.find(x => x.uid === uid);
  if(u) u.muted = mute;
  window.socket?.emit("adminMute", {
    uid, username:u?.username, mute,
    email:window.currentUser.email
  });
  userDikhao(document.getElementById("userSearch").value);
};

window.chatSaafKaro = () => {
  if(!window.isAdmin) return;
  if(!confirm("Saari chat delete karu bhai?")) return;
  window.socket?.emit("adminChatSaaf", {
    email:window.currentUser.email
  });
};

window.ghoshnaBhejo = () => {
  if(!window.isAdmin) return;
  const t = document.getElementById("ghoshna").value.trim();
  if(!t) return alert("Kuch likh toh sahi");
  window.socket?.emit("adminGhoshna", {
    text:t, email:window.currentUser.email
  });
  document.getElementById("ghoshna").value = "";
  alert("Ghoshna bhej di");
};

function timerDikhao(){
  clearInterval(timerChalu);
  timerChalu = setInterval(() => {
    const box = document.getElementById("timerBox");
    if(!box){
      clearInterval(timerChalu);
      return;
    }
    timerSecond = Math.max(0, timerSecond - 1);
    const m = String(Math.floor(timerSecond / 60)).padStart(2, "0");
    const s = String(timerSecond % 60).padStart(2, "0");
    box.innerText = m + ":" + s;
  }, 1000);
}

window.adminListBadlo = list => {
  const box = document.getElementById("statOnline");
  if(box) box.innerText = list.length;
};

window.socket?.on("chatCount", ({ count, bachaSecond }) => {
  if(bachaSecond) timerSecond = bachaSecond;
  const box = document.getElementById("statChat");
  if(box) box.innerText = count + " / 150";
});

window.socket?.on("ghoshna", t => alert("Admin: " + t));
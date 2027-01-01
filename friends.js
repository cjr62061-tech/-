import { db } from "./firebase.js";
import { collection, doc, setDoc, deleteDoc, getDocs, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.profileKholo = async username => {
  kholoPanel("@" + username, "<p>Load ho raha hai...</p>");
  const box = document.getElementById("panelBody");

  let banda = null;
  try{
    const snap = await getDocs(collection(db, "users"));
    banda = snap.docs
      .map(d => ({ uid:d.id, ...d.data() }))
      .find(u => u.username === username);
  }catch(e){}

  if(!banda){
    box.innerHTML = "<p>Ye banda nahi mila bhai</p>";
    return;
  }

  const online = (window.onlineUsers || [])
    .some(u => u.username === username);

  box.innerHTML = `
    <div style="text-align:center">
      <div id="dostDp" style="width:118px;height:118px;border-radius:50%;
        margin:auto;background:radial-gradient(circle at 35% 30%,#fff 0 34%,#222233 35%);
        border:3px solid #6d5cff;overflow:hidden;
        box-shadow:0 0 28px rgba(109,92,255,.55)"></div>
      <h2 id="dostNaam"></h2>
      <p id="dostBio" style="color:#9a9ac2"></p>
      <p style="color:${online ? "#35d07f" : "#9a9ac2"}">
        ${online ? "Online hai" : "Offline hai"}
      </p>
    </div>
    <div class="stats">
      <div><b>${banda.level ?? 1}</b><span>Level</span></div>
      <div><b>${banda.wins ?? 0}</b><span>Wins</span></div>
      <div><b>${banda.gems ?? 100}</b><span>Gems</span></div>
    </div>
    <button class="bigBtn" onclick="dostJodo('${banda.uid}')">
      Dost Banao
    </button>
    <button class="bigBtn ghost" id="privateBtn">
      Private Message
    </button>
    <button class="bigBtn ghost" onclick="openTextChat()">
      Chat Me Baat Karo
    </button>
    <button class="bigBtn ghost" onclick="openVideoChat()">
      Video Call Karo
    </button>`;

  if(banda.dp){
    document.getElementById("dostDp").innerHTML =
      `<img src="${banda.dp}" draggable="false"
        style="width:100%;height:100%;object-fit:cover">`;
  }
  document.getElementById("dostNaam").innerText =
    "@" + banda.username +
    (banda.plan === "king" ? " | King" :
     banda.plan === "pro" ? " | Pro" : "");
  document.getElementById("dostBio").innerText =
    banda.bio || "Kuch nahi likha";
  document.getElementById("privateBtn").onclick =
    () => window.openPrivate?.(banda.username);

  window._dostNaam = banda.username;
};

window.dostJodo = async uid => {
  if(!window.currentUser) return openPanel("login");
  if(uid === window.currentUser.uid)
    return alert("Khud ko dost banayega kya");
  await setDoc(
    doc(db, "users", window.currentUser.uid, "friends", uid),
    {
      username: window._dostNaam || "",
      time: Date.now(),
      createdAt: serverTimestamp()
    });
  alert("Dost ban gaya bhai");
};

window.dostHatao = async uid => {
  await deleteDoc(
    doc(db, "users", window.currentUser.uid, "friends", uid));
  openFriends();
};

window.openFriends = async () => {
  if(!window.currentUser) return openPanel("login");
  kholoPanel("Mere Dost", "<p>Load ho raha hai...</p>");
  window.chatJudJao?.();

  const snap = await getDocs(
    collection(db, "users", window.currentUser.uid, "friends"));
  const list = snap.docs.map(d => ({ uid:d.id, ...d.data() }));
  const onlineNaam = (window.onlineUsers || []).map(u => u.username);
  const box = document.getElementById("panelBody");
  box.innerHTML = "";

  if(!list.length){
    box.innerHTML =
      "<p>Abhi koi dost nahi hai bhai.<br>" +
      "Chat me kisi ke naam par dabao, dost banao.</p>";
    return;
  }

  list.forEach(f => {
    const row = document.createElement("div");
    row.className = "userRow";

    const dot = document.createElement("span");
    const online = onlineNaam.includes(f.username);
    dot.innerText = online ? "Online" : "Offline";
    dot.style.cssText = "font-size:11px;color:" +
      (online ? "#35d07f" : "#9a9ac2");

    const naam = document.createElement("b");
    naam.innerText = "@" + f.username;
    naam.style.cursor = "pointer";
    naam.onclick = () => profileKholo(f.username);

    const msgBtn = document.createElement("button");
    msgBtn.innerText = "Message";
    msgBtn.onclick = () => window.openPrivate?.(f.username);

    const hataoBtn = document.createElement("button");
    hataoBtn.className = "danger";
    hataoBtn.innerText = "Hatao";
    hataoBtn.onclick = () => dostHatao(f.uid);

    row.append(dot, naam, msgBtn, hataoBtn);
    box.appendChild(row);
  });
};
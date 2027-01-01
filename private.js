let kisseBaat = "";
let baatein = {};

function saveKaro(){
  localStorage.setItem("privateChat", JSON.stringify(baatein));
}
function loadKaro(){
  baatein = JSON.parse(localStorage.getItem("privateChat") || "{}");
}
loadKaro();

window.openPrivate = (username = "") => {
  if(!window.currentUser) return openPanel("login");
  window.chatJudJao?.();

  const dost = Object.keys(baatein);
  kholoPanel("Private Message", `
    <input id="privateNaam"
      placeholder="Kisko bhejna hai? Username likho">
    <button class="bigBtn" onclick="privateKholo()">
      Baat Shuru Karo
    </button>
    <div id="puraniBaatein"></div>
    <div id="privateBox"></div>`);

  document.getElementById("privateNaam").value = username;

  const purani = document.getElementById("puraniBaatein");
  if(dost.length){
    const h = document.createElement("h3");
    h.innerText = "Purani Baatein";
    purani.appendChild(h);

    dost.forEach(naam => {
      const aakhri = baatein[naam][baatein[naam].length - 1];
      const row = document.createElement("div");
      row.className = "userRow";

      const b = document.createElement("b");
      b.style.cursor = "pointer";
      b.innerText = "@" + naam;
      const small = document.createElement("small");
      small.style.cssText = "display:block;color:#9a9ac2;font-weight:400";
      small.innerText = (aakhri?.text || "").slice(0, 42);
      b.appendChild(small);
      b.onclick = () => privateKholo(naam);

      const btn = document.createElement("button");
      btn.innerText = "Kholo";
      btn.onclick = () => privateKholo(naam);

      row.append(b, btn);
      purani.appendChild(row);
    });
  }else{
    purani.innerHTML =
      `<p style="color:#9a9ac2">
         Abhi kisi se private baat nahi hui.<br>
         Dost ka username likho, ya Friends me jaake chuno.
       </p>`;
  }

  if(username) privateKholo(username);
};

window.privateKholo = naam => {
  kisseBaat = (naam ||
    document.getElementById("privateNaam").value).trim();

  if(!kisseBaat) return alert("Username likh bhai");
  if(kisseBaat === window.myProfile?.username)
    return alert("Khud ko message karega kya");

  baatein[kisseBaat] = baatein[kisseBaat] || [];
  const online = (window.onlineUsers || [])
    .some(u => u.username === kisseBaat);

  document.getElementById("privateBox").innerHTML = `
    <h3 id="privateTitle"></h3>
    <div id="privateChat"
      style="height:290px;overflow:auto;padding:6px 0"></div>
    <div style="display:flex;gap:8px;align-items:center">
      <input id="privateInput" style="flex:1">
      <button class="bigBtn"
        style="width:auto;margin:6px 0;padding:14px 18px"
        onclick="privateBhejo()">Bhejo</button>
    </div>
    <p style="font-size:12px;color:#9a9ac2">
      ${online
        ? "Online hai, turant jayega."
        : "Offline hai, abhi nahi jayega. Online aaye tab bhejna."}
    </p>`;

  document.getElementById("privateTitle").innerText =
    "@" + kisseBaat + (online ? " | Online" : " | Offline");
  document.getElementById("privateInput").placeholder =
    "Sirf @" + kisseBaat + " ko jayega...";
  document.getElementById("privateInput").onkeydown =
    e => { if(e.key === "Enter") privateBhejo(); };

  privateDikhao();
};

function privateDikhao(){
  const box = document.getElementById("privateChat");
  if(!box) return;
  box.innerHTML = "";
  (baatein[kisseBaat] || []).forEach(m => {
    const div = document.createElement("div");
    div.className = "bubble " + (m.mera ? "mera" : "ai");
    div.innerText = m.text;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}

window.privateBhejo = () => {
  const input = document.getElementById("privateInput");
  const text = input.value.trim();
  if(!text) return;
  window.socket?.emit("privateMsg", { to:kisseBaat, text });
  input.value = "";
};

window.socket?.on("privateGaya", ({ to, text, mila }) => {
  baatein[to] = baatein[to] || [];
  baatein[to].push({ text, mera:true, time:Date.now() });
  baatein[to] = baatein[to].slice(-100);
  saveKaro();
  if(kisseBaat === to) privateDikhao();
  if(!mila)
    alert("@" + to + " offline hai bhai, message nahi gaya");
});

window.socket?.on("privateMsg", ({ from, text }) => {
  baatein[from] = baatein[from] || [];
  baatein[from].push({ text, mera:false, time:Date.now() });
  baatein[from] = baatein[from].slice(-100);
  saveKaro();

  if(kisseBaat === from &&
     document.getElementById("privateChat")){
    privateDikhao();
    return;
  }

  const khabar = document.createElement("div");
  khabar.innerText = "@" + from + ": " + text.slice(0, 42);
  khabar.style.cssText =
    "position:fixed;top:72px;left:50%;transform:translateX(-50%);" +
    "background:linear-gradient(135deg,#6d5cff,#00c2ff);color:#fff;" +
    "padding:13px 18px;border-radius:17px;z-index:999;cursor:pointer;" +
    "box-shadow:0 16px 40px rgba(0,0,0,.45);max-width:88vw";
  khabar.onclick = () => {
    khabar.remove();
    openPrivate(from);
  };
  document.body.appendChild(khabar);
  setTimeout(() => khabar.remove(), 5200);
  navigator.vibrate?.(120);
});
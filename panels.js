const BRAIN_LIST = [
  ["auto", "Auto, jo khaali ho wahi", "Sabse tez"],
  ["meta-llama/Llama-3.1-8B-Instruct", "Llama 3.1", "Baat cheet me tagda"],
  ["mistralai/Mistral-7B-Instruct-v0.3", "Mistral", "Tez jawab"],
  ["Qwen/Qwen2.5-7B-Instruct", "Qwen", "Code aur Hindi me accha"]
];

window.openPanel = async name => {
  if(name === "login") return loginPanel();
  if(name === "history") return historyPanel();
  if(name === "saved") return savedPanel();
  if(name === "brain") return brainPanel();
  if(name === "settings") return settingsPanel();
  if(name === "upgrade") return window.openUpgrade();
};

function dabbaIcon(icon, id, type, placeholder){
  return `
    <div style="display:flex;align-items:center;gap:10px;padding:0 15px;
      margin:9px 0;border-radius:17px;background:#111126;
      border:1px solid #2b2b55">
      <i data-lucide="${icon}" style="width:21px;height:21px;color:#8b7cff;flex:none"></i>
      <input id="${id}" type="${type}" placeholder="${placeholder}"
        style="margin:0;padding:16px 0;border:0;background:transparent;box-shadow:none">
    </div>`;
}

function loginPanel(){
  kholoPanel("Login / Signup", `
    <div style="text-align:center;padding:6px 0 4px">
      <div id="loginPanda" style="height:150px"></div>
      <h2 style="font-size:27px">Welcome to Hamara AI</h2>
      <p style="color:#9a9ac2;margin-top:6px">
        Login karo, tumhara sab data wapas aa jayega
      </p>
    </div>
    ${dabbaIcon("user", "userInput", "text", "Username, sirf signup me")}
    ${dabbaIcon("mail", "emailInput", "email", "Email")}
    ${dabbaIcon("lock", "passInput", "password", "Password")}
    <button class="bigBtn" onclick="doSignup()">
      <i data-lucide="user-plus"></i> Naya Account Banao
    </button>
    <button class="bigBtn ghost" onclick="doLogin()">
      <i data-lucide="log-in"></i> Login Karo
    </button>
    <div style="display:flex;align-items:center;gap:12px;margin:16px 0">
      <div style="flex:1;height:1px;background:#33335c"></div>
      <span style="color:#9a9ac2;font-size:13px">ya</span>
      <div style="flex:1;height:1px;background:#33335c"></div>
    </div>
    <button class="bigBtn ghost" onclick="doGoogle()"
      style="background:#ffffff;color:#17172b;border:0">
      <b style="font-size:21px">
        <span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span>
      </b>
      Se Login
    </button>
    <p style="font-size:12px;color:#9a9ac2;text-align:center;line-height:1.6">
      Password Firebase ke taale me jayega, hamare paas save nahi hota.<br>
      Dusro ko sirf username aur DP dikhega, email nahi.
    </p>`);
  window.iconBanao?.();
  loginPandaBanao();
}

function loginPandaBanao(){
  const box = document.getElementById("loginPanda");
  if(!box || !window.pandaBanao) return;
  import("three").then(THREE => {
    const s = new THREE.Scene();
    const c = new THREE.PerspectiveCamera(42, box.clientWidth/150, .1, 50);
    c.position.set(0, .55, 6.4);
    const r = new THREE.WebGLRenderer({ antialias:true, alpha:true });
    r.setSize(box.clientWidth, 150);
    box.appendChild(r.domElement);
    s.add(new THREE.AmbientLight(0xffffff, 1.6));
    const roshni = new THREE.DirectionalLight(0x8b7cff, 2.4);
    roshni.position.set(3,5,4);
    s.add(roshni);
    const panda = window.pandaBanao(
      localStorage.getItem("charColor") || "#ffffff", .9);
    s.add(panda);
    const ghadi = new THREE.Clock();
    (function ghumao(){
      if(!document.getElementById("loginPanda")) return;
      requestAnimationFrame(ghumao);
      const t = ghadi.getElapsedTime();
      panda.position.y = Math.sin(t*2) * .09;
      panda.rotation.y = Math.sin(t*.8) * .38;
      const l = panda.getObjectByName("leftArm");
      const rr = panda.getObjectByName("rightArm");
      if(l) l.position.y = .38 + Math.sin(t*2.4) * .1;
      if(rr) rr.position.y = .38 - Math.sin(t*2.4) * .1;
      r.render(s, c);
    })();
  }).catch(() => {
    box.innerHTML =
      `<div style="width:96px;height:96px;margin:20px auto;border-radius:50%;
        background:radial-gradient(circle at 35% 30%,#fff 0 34%,#222233 35%);
        border:3px solid #6d5cff"></div>`;
  });
}

async function historyPanel(){
  kholoPanel("Recent Chats", "<p>Load ho raha hai...</p>");
  const list = await window.historyLoad?.() || [];
  window._history = list;
  const box = document.getElementById("panelBody");
  box.innerHTML = "";
  if(!list.length){
    box.innerHTML = "<p>Abhi koi chat nahi hai bhai, Home par kuch puch</p>";
    return;
  }
  list.forEach((h, i) => {
    const div = document.createElement("div");
    div.className = "bubble";
    div.style.cursor = "pointer";
    const b = document.createElement("b");
    b.innerText = h.sawal.slice(0, 70);
    const small = document.createElement("small");
    small.style.cssText = "display:block;color:#9a9ac2;margin-top:5px";
    small.innerText = new Date(h.time).toLocaleString("hi-IN");
    div.append(b, small);
    div.onclick = () => historyKholo(i);
    box.appendChild(div);
  });
}
window.historyKholo = i => {
  const h = window._history[i];
  closeAll();
  document.querySelector('[data-page="homePage"]').click();
  const chat = document.getElementById("chat");
  chat.innerHTML = "";
  const mera = document.createElement("div");
  mera.className = "bubble mera";
  mera.innerText = h.sawal;
  const ai = document.createElement("div");
  ai.className = "bubble ai";
  ai.innerText = h.jawab;
  chat.append(mera, ai);
};

async function savedPanel(){
  kholoPanel("Saved Files", "<p>Load ho raha hai...</p>");
  const list = await window.savedLoad?.() || [];
  window._saved = list;
  const box = document.getElementById("panelBody");
  box.innerHTML = "";
  if(!list.length){
    box.innerHTML =
      "<p>Abhi kuch save nahi hai. Book ya Code banao, apne aap save hoga.</p>";
    return;
  }
  list.forEach((f, i) => {
    const div = document.createElement("div");
    div.className = "bubble";
    const b = document.createElement("b");
    b.innerText = f.type;
    const small = document.createElement("small");
    small.style.color = "#9a9ac2";
    small.innerText = " " + new Date(f.time).toLocaleDateString("hi-IN");
    const p = document.createElement("p");
    p.style.cssText = "max-height:92px;overflow:hidden";
    p.innerText = f.content.slice(0, 230);
    const btn = document.createElement("button");
    btn.className = "bigBtn ghost";
    btn.innerText = "Download Karo";
    btn.onclick = () => savedDownload(i);
    div.append(b, small, p, btn);
    box.appendChild(div);
  });
}
window.savedDownload = i => {
  const f = window._saved[i];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([f.content], { type:"text/plain" }));
  a.download = (f.type.replace(/[^a-zA-Z]/g, "") || "file") + ".txt";
  a.click();
};

function brainPanel(){
  const chuna = localStorage.getItem("brainModel") || "auto";
  kholoPanel("Brain Models",
    `<p style="color:#9a9ac2;font-size:13px">
       Hugging Face ke brain hai ye. Ek thake toh dusra apne aap lagega.
     </p>` +
    BRAIN_LIST.map(([id, naam, baat]) => `
      <button class="bigBtn ${id === chuna ? "good" : "ghost"}"
        onclick="brainChuno('${id}')">
        ${naam}<br><small>${baat}</small>
      </button>`).join(""));
}
window.brainChuno = id => {
  localStorage.setItem("brainModel", id);
  brainPanel();
};

function settingsPanel(){
  const p = window.myProfile || {};
  const music = localStorage.getItem("musicOn") !== "off";
  kholoPanel("Settings", `
    <label>Username</label>
    <input id="setUsername">
    <label>Bio</label>
    <input id="setBio" placeholder="Apne baare me ek line">
    <button class="bigBtn" onclick="settingsSave()">Save Karo</button>
    <button class="bigBtn ghost" onclick="musicToggle()">
      Auto Music: ${music ? "CHALU" : "BAND"}
    </button>
    <button class="bigBtn ghost" onclick="openTheme()">Rang Aur Naam Badlo</button>
    <button class="bigBtn ghost" onclick="openCharacter()">3D Character Badlo</button>
    <button class="bigBtn ghost" onclick="openDownload()">Install App</button>
    <button class="bigBtn danger" onclick="doLogout()">Logout</button>`);
  document.getElementById("setUsername").value = p.username || "";
  document.getElementById("setBio").value = p.bio || "";
}
window.settingsSave = async () => {
  if(!window.currentUser) return openPanel("login");
  await window.updateMyProfile({
    username: document.getElementById("setUsername").value.trim(),
    bio: document.getElementById("setBio").value.trim()
  });
  window.chatJudJao?.();
  alert("Save ho gaya bhai");
};
window.musicToggle = () => {
  const on = localStorage.getItem("musicOn") !== "off";
  localStorage.setItem("musicOn", on ? "off" : "on");
  if(on) window.stopMusic?.();
  settingsPanel();
};
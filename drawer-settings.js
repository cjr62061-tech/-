const settingLo = () =>
  JSON.parse(localStorage.getItem("appSettings") || "null") || {
    notification:true, awaaz:true, vibration:false,
    bhasha:"hindi", akshar:16
  };
const settingSave = s =>
  localStorage.setItem("appSettings", JSON.stringify(s));

window.drawerSettings = () => {
  const s = settingLo();
  const naam = window.myProfile?.username ||
    document.getElementById("username")?.innerText || "Panda User";
  const email = window.currentUser?.email ||
    document.getElementById("email")?.innerText || "";
  const plan = document.getElementById("planBadge")?.innerText || "FREE PLAN";
  const brain = localStorage.getItem("brainModel") || "Panda Brain";
  const dp = localStorage.getItem("myDP");

  const sticker = (icon, rang) => `
    <span style="width:58px;height:58px;flex:none;border-radius:17px;
      display:grid;place-items:center;font-size:34px;
      background:linear-gradient(145deg,${rang},#12122a);
      box-shadow:0 8px 20px rgba(0,0,0,.45)">${icon}</span>`;
  const row = (icon, rang, naam, baat, daayein, kaam) => `
    <button onclick="${kaam}"
      style="display:flex;gap:14px;align-items:center;width:100%;
        text-align:left;padding:15px;margin:10px 0;border-radius:20px;
        color:#fff;background:rgba(99,102,241,.09);
        border:1px solid rgba(129,140,248,.28)">
      ${sticker(icon, rang)}
      <span style="flex:1"><b style="font-size:19px">${naam}</b><br>
        <span style="color:#9a9ac2;font-size:14px">${baat}</span></span>
      ${daayein}
    </button>`;
  const switchBtn = key => `
    <span style="width:72px;height:42px;flex:none;border-radius:999px;
      display:flex;align-items:center;padding:4px;box-sizing:border-box;
      justify-content:${s[key] ? "flex-end" : "flex-start"};
      background:${s[key] ? "#2563eb" : "#334155"}">
      <span style="width:34px;height:34px;border-radius:50%;
        background:#fff"></span></span>`;
  const teer = `<span style="color:#818cf8;font-size:26px">›</span>`;
  const hisaa = naam => `
    <p style="color:#818cf8;font-weight:bold;letter-spacing:2px;
       margin:22px 4px 4px">${naam}</p>`;

  kholoPanel("⚙️ Settings", `
    <button onclick="accountKholo()"
      style="display:flex;gap:15px;align-items:center;width:100%;
        text-align:left;padding:17px;border-radius:23px;color:#fff;
        background:linear-gradient(145deg,#1e2a6e,#12122a);
        border:1px solid #4c3a8a">
      <span style="width:82px;height:82px;flex:none;border-radius:50%;
        display:grid;place-items:center;font-size:54px;overflow:hidden;
        background:radial-gradient(circle,#818cf8,#312e81);
        border:3px solid #818cf8">
        ${dp ? `<img src="${dp}" style="width:100%;height:100%;object-fit:cover">` : "🐼"}
      </span>
      <span style="flex:1">
        <b style="font-size:25px">${naam}</b><br>
        <span style="padding:6px 14px;border-radius:999px;
          background:#4f46e5;font-size:13px">👑 ${plan}</span><br>
        <span style="color:#c7d2fe;font-size:14px">${email}</span>
      </span>${teer}
    </button>

    ${row("👤", "#2563eb", "Account", "Profile, email aur suraksha",
      teer, "accountKholo()")}
    ${row("🌐", "#db2777", "Language", "Hindi · English", `
      <span style="display:flex;background:#0b0b20;border-radius:999px;padding:4px">
        <span style="padding:9px 17px;border-radius:999px;
          ${s.bhasha === "hindi" ? "background:#2563eb" : ""}">हिंदी</span>
        <span style="padding:9px 17px;border-radius:999px;
          ${s.bhasha === "english" ? "background:#2563eb" : ""}">English</span>
      </span>`, "bhashaBadlo()")}

    ${hisaa("NOTIFICATIONS")}
    ${row("🔔", "#d97706", "Notification", "Nayi khabar aur inaam",
      switchBtn("notification"), "settingBadlo('notification')")}
    ${row("🎵", "#159947", "Sound", "App ke andar ki awaaz",
      switchBtn("awaaz"), "settingBadlo('awaaz')")}
    ${row("📳", "#9333ea", "Vibration", "Dabane par phone hilega",
      switchBtn("vibration"), "settingBadlo('vibration')")}

    ${hisaa("APPEARANCE")}
    ${row("🌙", "#4f46e5", "Theme", "3D duniya aur rang", `
      <span style="padding:10px 18px;border-radius:999px;
        background:#2563eb;font-weight:bold">🌙 Dark</span>`,
      "openTheme()")}
    <div style="display:flex;gap:14px;align-items:center;padding:15px;
         margin:10px 0;border-radius:20px;background:rgba(99,102,241,.09);
         border:1px solid rgba(129,140,248,.28)">
      ${sticker("A", "#0284c7")}
      <span style="flex:1"><b style="font-size:19px">Font Size</b><br>
        <span style="color:#9a9ac2;font-size:14px">Akshar chhota bada karo</span>
        <input type="range" min="14" max="21" value="${s.akshar}"
          style="width:100%;margin-top:9px"
          oninput="aksharSetting(this.value)">
      </span>
      <span style="padding:8px 15px;border-radius:999px;background:#312e81;
        font-size:13px">${s.akshar <= 15 ? "Chhota"
          : s.akshar >= 19 ? "Bada" : "Medium"}</span>
    </div>

    ${hisaa("AI & DATA")}
    ${row("🧠", "#db2777", "Brain Model", brain, `
      <span style="padding:8px 15px;border-radius:999px;
        background:#312e81;font-size:13px">v2.5</span>${teer}`,
      "drawerBrain()")}
    ${row("🛡️", "#0284c7", "Privacy", "Ijaazat aur control",
      teer, "privacyKholo()")}
    ${row("🗑️", "#dc2626", "Clear Chat Data", "Saari chat mita do", `
      <span style="color:#f87171;font-weight:bold;font-size:18px">Clear</span>${teer}`,
      "chatSaaf()")}
    ${row("ℹ️", "#2563eb", "About", "Hamara AI · Version 2.4.1", `
      <span style="color:#9a9ac2">v2.4.1</span>${teer}`,
      "aboutKholo()")}

    <button class="bigBtn danger" style="font-size:21px;padding:19px;margin-top:18px"
      onclick="doLogout()">🚪 Log Out</button>
    <p style="text-align:center;color:#9a9ac2">
      Made with ❤️ for smarter chats</p>`);
};

window.settingBadlo = async key => {
  const s = settingLo();
  s[key] = !s[key];
  settingSave(s);
  if(key === "notification" && s[key] && "Notification" in window){
    const ijaazat = await Notification.requestPermission();
    if(ijaazat === "granted")
      new Notification("Hamara AI 🐼", { body:"Notification chalu ho gaya brother" });
    else alert("Phone ki setting me notification band hai brother");
  }
  if(key === "awaaz" && s[key]){
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.frequency.value = 880;
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + .18);
  }
  if(key === "vibration" && s[key]) navigator.vibrate?.(120);
  drawerSettings();
};

window.bhashaBadlo = () => {
  const s = settingLo();
  s.bhasha = s.bhasha === "hindi" ? "english" : "hindi";
  settingSave(s);
  localStorage.setItem("appBhasha", s.bhasha);
  const welcome = document.getElementById("welcome");
  if(welcome) welcome.innerHTML = s.bhasha === "hindi"
    ? "Batao brother,<br>kya madad karu?"
    : "What can I help<br>you today?";
  drawerSettings();
};

window.aksharSetting = size => {
  const s = settingLo();
  s.akshar = parseInt(size);
  settingSave(s);
  document.documentElement.style.fontSize = size + "px";
  localStorage.setItem("aksharSize", size);
};

window.accountKholo = () => {
  window.closeAll?.();
  document.querySelector('[data-page="profilePage"]')?.click();
};

window.privacyKholo = () => {
  kholoPanel("🛡️ Privacy", `
    <div style="text-align:center"><span style="font-size:95px">🐼🛡️</span>
      <h3>Tumhara data, tumhari marzi</h3></div>
    ${[["📷","Camera","Photo lene ke liye"],
       ["🎤","Mic","Bol kar baat karne ke liye"],
       ["🔔","Notification","Khabar bhejne ke liye"]]
      .map(([i, n, b]) => `
      <div style="display:flex;gap:14px;align-items:center;padding:15px;
           margin:10px 0;border-radius:19px;background:rgba(99,102,241,.09);
           border:1px solid #33335c">
        <span style="font-size:44px">${i}</span>
        <div style="flex:1"><b>${n}</b><br>
          <span style="color:#9a9ac2">${b}</span></div></div>`).join("")}
    <button class="bigBtn ghost" onclick="drawerSettings()">‹ Settings Par Wapas</button>`);
};

window.chatSaaf = () => {
  if(!confirm("Saari chat sach me mita du brother?")) return;
  localStorage.removeItem("recentChats");
  localStorage.removeItem("chatHistory");
  alert("Ho gaya, saari chat saaf 🐼");
  drawerSettings();
};

window.aboutKholo = () => {
  kholoPanel("ℹ️ About", `
    <div style="text-align:center;padding:22px">
      <span style="font-size:115px">🐼</span>
      <h2>Hamara AI</h2>
      <p style="color:#9a9ac2">Version 2.4.1<br>
        Chat, photo, video, game, kahani, sab ek jagah</p>
      <p>Made with ❤️ in India 🇮🇳</p></div>
    <button class="bigBtn ghost" onclick="drawerSettings()">‹ Settings Par Wapas</button>`);
};

const puraniSetting = settingLo();
document.documentElement.style.fontSize = puraniSetting.akshar + "px";
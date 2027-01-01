window.drawerHistory = () => {
  const chats = JSON.parse(localStorage.getItem("recentChats") || "[]");
  kholoPanel("🕐 Recent Chats", `
    <input placeholder="🔍 Chat dhundho..."
      oninput="document.querySelectorAll('.chatRow').forEach(r =>
        r.style.display = r.innerText.toLowerCase()
          .includes(this.value.toLowerCase()) ? 'flex' : 'none')">
    ${chats.length ? chats.map((c, i) => `
      <div class="chatRow" style="display:flex;gap:13px;align-items:center;
           padding:15px;margin:11px 0;border-radius:19px;
           background:rgba(99,102,241,.1);border:1px solid #33335c">
        <span style="font-size:40px">${c.pin ? "📌" : "💬"}</span>
        <div style="flex:1" onclick="chatKholo(${i})">
          <b>${c.title || "Chat"}</b><br>
          <span style="color:#9a9ac2;font-size:13px">
            ${(c.last || "").slice(0, 45)}</span></div>
        <button onclick="chatPin(${i})"
          style="background:none;border:none;font-size:21px">📌</button>
        <button onclick="chatHatao(${i})"
          style="background:none;border:none;font-size:21px">🗑️</button>
      </div>`).join("")
      : `<div style="text-align:center;padding:34px">
           <span style="font-size:90px">🐼💬</span>
           <h3>Abhi koi chat nahi</h3>
           <button class="bigBtn" onclick="drawerNewChat()">
             ✏️ Nayi Chat Shuru Karo</button></div>`}`);
};
window.chatKholo = i => {
  const chats = JSON.parse(localStorage.getItem("recentChats") || "[]");
  if(window.chatLoad) chatLoad(chats[i]);
  else { closeAll?.(); document.querySelector('[data-page="homePage"]')?.click(); }
};
window.chatPin = i => {
  const chats = JSON.parse(localStorage.getItem("recentChats") || "[]");
  chats[i].pin = !chats[i].pin;
  chats.sort((a, b) => (b.pin || 0) - (a.pin || 0));
  localStorage.setItem("recentChats", JSON.stringify(chats));
  drawerHistory();
};
window.chatHatao = i => {
  const chats = JSON.parse(localStorage.getItem("recentChats") || "[]");
  chats.splice(i, 1);
  localStorage.setItem("recentChats", JSON.stringify(chats));
  drawerHistory();
};
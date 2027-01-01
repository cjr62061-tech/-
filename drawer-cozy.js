window.drawerCozy = () => {
  kholoPanel("🏠 Cozy Loft", `
    <div style="text-align:center;padding:25px;border-radius:24px;
         background:linear-gradient(160deg,#7c2d12,#331024)">
      <span style="font-size:115px">🐼🛋️</span>
      <h2 style="margin:8px">Cozy Loft</h2>
      <p style="color:#fed7aa">Tumhara sapno wala kamra</p>
      <button class="bigBtn gold" onclick="cozyShuru()">
        🏠 Kamra Sajana Shuru Karo</button>
    </div>
    <h3>Room Style</h3>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
      ${[["🛋️","Living"],["🛏️","Bedroom"],["🪑","Reading"],["💻","Kaam"]]
        .map(([i, n]) => `
        <button onclick="cozyShuru()"
          style="padding:17px 4px;border-radius:19px;color:#fff;
            background:#12122a;border:1px solid #33335c">
          <span style="font-size:44px;display:block">${i}</span>${n}
        </button>`).join("")}
    </div>`);
};
window.cozyShuru = () => {
  if(window.openCozy) openCozy();
  else if(window.openRoom) openRoom();
  else alert("Cozy file abhi judi nahi brother 🏠");
};
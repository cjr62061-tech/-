window.drawerIntChat = () => {
  const rooms = [["🌍","Global Lounge","English"],["🇮🇳","India Dost","Hindi"],
    ["🇯🇵","Tokyo Night","Japanese"],["🇧🇷","Brasil","Portuguese"],
    ["🇪🇸","Español","Spanish"],["🇫🇷","Paris","French"]];
  kholoPanel("🌍 International Chat", `
    <div style="text-align:center">
      <span style="font-size:110px">🌍</span>
      <h3>Duniya bhar ke dost</h3>
      <p style="color:#9a9ac2">🟢 Live chat room chuno</p></div>
    ${rooms.map(([i, n, b]) => `
      <div style="display:flex;gap:14px;align-items:center;padding:15px;
           margin:11px 0;border-radius:19px;background:rgba(99,102,241,.1);
           border:1px solid #33335c">
        <span style="font-size:48px">${i}</span>
        <div style="flex:1"><b style="font-size:18px">${n}</b><br>
          <span style="color:#9a9ac2">${b}</span></div>
        <button class="bigBtn" style="width:auto;padding:12px 21px"
          onclick="roomJoin('${n}')">Join</button>
      </div>`).join("")}`);
};
window.roomJoin = n => {
  localStorage.setItem("intRoom", n);
  if(window.openTextChat) openTextChat();
  else alert(n + " room jald khulega brother 🌍");
};
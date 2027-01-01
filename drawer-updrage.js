window.drawerUpgrade = () => {
  const plan = document.getElementById("planBadge")?.innerText || "FREE PLAN";
  kholoPanel("👑 Upgrade Plan", `
    <div style="text-align:center">
      <span style="font-size:105px">👑</span>
      <h2>Raja wala plan</h2>
      <p style="color:#9a9ac2">Abhi tumhara plan: <b>${plan}</b></p></div>
    ${[["🎁","Free","₹0","Roz 50 chat · 24 app",false],
       ["💎","Pro","₹199","Bina rukawat chat · Saare brain · No ads",true],
       ["👑","King","₹499","Sab kuch · King badge · Pehle naye feature",false]]
      .map(([i, n, p, b, top]) => `
      <div style="padding:21px;margin:13px 0;border-radius:23px;
           background:${top ? "linear-gradient(150deg,#3a2a05,#171006)" : "#12122a"};
           border:${top ? "3px solid #ffd54d" : "1px solid #33335c"}">
        ${top ? "<span style='background:#ffd54d;color:#241a00;padding:6px 14px;border-radius:999px;font-weight:bold'>SABSE BEST</span>" : ""}
        <div style="display:flex;justify-content:space-between;align-items:center">
          <b style="font-size:26px">${i} ${n}</b>
          <b style="font-size:27px">${p}<small>/mahina</small></b></div>
        <p style="color:#c7d2fe">✓ ${b}</p>
        <button class="bigBtn ${top ? "gold" : "ghost"}"
          onclick="planLo('${n}')">${n} Lo</button>
      </div>`).join("")}
    <p style="text-align:center;color:#9a9ac2">
      🛡️ Surakshit payment · Kabhi bhi band karo</p>`);
};
window.planLo = n => {
  if(window.openPanel) openPanel("upgrade");
  else alert(n + " plan ka payment jald judega brother 👑");
};
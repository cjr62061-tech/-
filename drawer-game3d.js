window.drawerGame3D = () => {
  const gems = document.getElementById("gemsBox")?.innerText || 100;
  const level = document.getElementById("levelBox")?.innerText || 1;
  kholoPanel("🎮 Game 3D World", `
    <div style="text-align:center;padding:24px;border-radius:24px;
         background:linear-gradient(160deg,#075985,#14532d)">
      <span style="font-size:120px">🐼🏝️</span>
      <h2 style="margin:8px">Game 3D World</h2>
      <p>Level ${level} · 💎 ${gems} Gems</p>
      <button class="bigBtn good" style="font-size:23px;padding:19px"
        onclick="gameShuru()">▶ PLAY</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px">
      ${[["🧰","Shop"],["🗺️","Quests"],["🎁","Rewards"],["🏆","Ranking"]]
        .map(([i, n]) => `
        <button onclick="alert('${n} jald aa raha hai brother')"
          style="padding:17px 4px;border-radius:19px;color:#fff;
            background:#12122a;border:1px solid #33335c">
          <span style="font-size:44px;display:block">${i}</span>${n}
        </button>`).join("")}
    </div>
    <h3>Tumhari Duniya</h3>
    ${[["🌿","Bamboo Forest","Khela hua ✓"],["🏝️","Sky Island","68%"],
       ["🔮","Crystal Cave","Band hai 🔒"]].map(([i, n, b]) => `
      <div style="display:flex;gap:14px;align-items:center;padding:15px;
           margin:10px 0;border-radius:19px;background:rgba(99,102,241,.1);
           border:1px solid #33335c">
        <span style="font-size:50px">${i}</span>
        <div style="flex:1"><b>${n}</b><br>
          <span style="color:#9a9ac2">${b}</span></div><span>›</span>
      </div>`).join("")}`);
};
window.gameShuru = () => {
  if(window.openGame) openGame();
  else alert("Game file abhi judi nahi brother 🎮");
};
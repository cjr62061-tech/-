let games = JSON.parse(localStorage.getItem("mereGames") || "null") || [
  { naam:"Snake", type:"Snake", icon:"🐍🍎", rang:"#14532d",
    best:240, chhapa:false, baat:"Classic snake, seb khao bada bano" },
  { naam:"Panda Runner", type:"Daud", icon:"🐼🏃", rang:"#312e81",
    best:120, chhapa:false, baat:"Panda ko daudao, rukawat se bacho" },
  { naam:"Quiz Master", type:"Quiz", icon:"❓🏆", rang:"#7c2d12",
    best:86, chhapa:false, baat:"Sawal ke sahi jawab do" },
  { naam:"Number Guess", type:"Quiz", icon:"🔢", rang:"#831843",
    best:45, chhapa:false, baat:"1 se 100 tak number guess karo" }
];
let communityGames = JSON.parse(localStorage.getItem("gameCommunity") || "null") || [
  { naam:"Snake Jungle Adventure", bananeWala:"PriyaQueen", type:"Snake",
    icon:"🐍🌴", rang:"#14532d", pasand:1240, pasandKiya:false,
    samay:"2 ghante pehle", best:860,
    baat:"Jungle wala snake, seb ke saath sona bhi milta hai!",
    comment:[["Rahul_Pro","Level 3 bahut mushkil hai, maza aaya"]] },
  { naam:"Panda Space Jump", bananeWala:"AmanX", type:"Daud",
    icon:"🐼🚀", rang:"#312e81", pasand:856, pasandKiya:false,
    samay:"5 ghante pehle", best:640,
    baat:"Panda ko chand tak kudao, taare ikatthe karo.",
    comment:[] },
  { naam:"GK Quiz Dhamaka", bananeWala:"SnehaPlayz", type:"Quiz",
    icon:"❓🔥", rang:"#7c2d12", pasand:512, pasandKiya:false,
    samay:"1 din pehle", best:420,
    baat:"Roz naye sawal, doston ko harao.",
    comment:[["AmanX","10 me se 9 sahi kiye maine"]] }
];
let abhiGame = 0;
let chuna = { type:"Snake", mushkil:"Mushkil", rang:"#7c3aed" };
let communityKism = "Sab", khulaComment = 0;
let snake = [], khana = {x:8,y:8}, disha = {x:1,y:0};
let score = 0, jaan = 3, gameChal = null, raftaar = 180;

const saveGames = () => localStorage.setItem("mereGames", JSON.stringify(games));
const saveCommunity = () =>
  localStorage.setItem("gameCommunity", JSON.stringify(communityGames));

window.openGame = () => {
  kholoPanel("Game AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#6d28d9,#be123c)">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;
          background:linear-gradient(145deg,#a855f7,#ec4899)">🎮</span>
        <div>
          <b style="font-size:27px">Game <span style="color:#38bdf8">AI</span></b>
          <span style="display:block;opacity:.95;font-size:14px">
            Khelo · Jeeto · Badho</span>
        </div>
        <span style="font-size:44px;margin-left:auto">🔔 🐼🎧</span>
      </div>
      <div id="gameBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Khelo","🎮"],["Banao","✦"],["Meri","📁"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="gamefoot-${n}" onclick="gameFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  gameFooter("Home");
};

function cover(g, unchai = 160){
  return `
    <div style="height:${unchai}px;border-radius:19px;display:grid;
         place-items:center;font-size:76px;position:relative;
         background:radial-gradient(circle at 50% 35%,#a855f7,${g.rang} 74%)">
      ${g.icon}
      <span style="position:absolute;left:10px;bottom:10px;padding:5px 10px;
        border-radius:9px;background:rgba(0,0,0,.65);font-size:13px">
        🏆 Best ${g.best}</span>
    </div>`;
}

window.gameFooter = n => {
  ["Home","Khelo","Banao","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("gamefoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  if(n !== "Khelo") gameRoko();
  const box = document.getElementById("gameBeech");
  const g = games[abhiGame];

  if(n === "Home") box.innerHTML = `
    <div style="padding:22px;border-radius:24px;
         background:linear-gradient(145deg,#6d28d9,#1e3a8a)">
      <b style="font-size:38px">Game <span style="color:#38bdf8">AI</span></b>
      <h2 style="margin:9px 0 4px">Khelo, jeeto, aage badho</h2>
      <p>Snake khelo, AI ke saath jeeto!</p>
      <span style="font-size:84px;float:right">🐼🎮</span>
      <button onclick="gameKhelo(0)" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        Abhi Khelo →</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:19px 0 11px">Featured Game</b>
      <button onclick="gameFooter('Community')" style="background:none;
        border:none;color:#c084fc;font-weight:bold">Sabhi Dekhe ›</button>
    </div>
    <div style="position:relative">
      ${cover(games[0], 235)}
      <b style="position:absolute;left:16px;bottom:42px;font-size:28px;
         text-shadow:0 3px 10px #000">Snake Adventure</b>
      <span style="position:absolute;left:16px;bottom:16px">
        Classic Arcade · Best ${games[0].best}</span>
      <button onclick="gameKhelo(0)" style="position:absolute;right:15px;
        bottom:15px;width:66px;height:66px;border-radius:50%;border:none;
        color:#fff;font-size:27px;
        background:linear-gradient(145deg,#a855f7,#6d28d9)">▶</button>
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">Game Chunein</b>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
      ${games.map((x,i) => `
        <button onclick="gameKhelo(${i})" style="padding:18px 4px;
          border-radius:20px;color:#fff;background:#12122a;
          border:1px solid #4c3a8a">
          <span style="font-size:42px;display:block">${x.icon}</span>
          ${x.naam.split(" ")[0]}<br>
          <small style="color:#9a9ac2">🏆 ${x.best}</small>
        </button>`).join("")}
    </div>`;

  if(n === "Khelo") box.innerHTML = `
    <div style="display:flex;align-items:center;gap:13px">
      <span style="font-size:48px">${g.icon}</span>
      <div style="flex:1"><b style="font-size:27px">${g.naam}</b><br>
        <span style="color:#8ab4ff">Classic Arcade</span></div>
      <button onclick="gameRoko()" style="width:56px;height:56px;
        border-radius:50%;border:1px solid #4c3a8a;background:#17172b;
        color:#fff;font-size:21px">❚❚</button>
      <button onclick="gameShuru()" style="width:56px;height:56px;
        border-radius:50%;border:1px solid #4c3a8a;background:#17172b;
        color:#fff;font-size:24px">↻</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px">
      <div style="padding:14px;border-radius:18px;background:#12122a;
           border:1px solid #33335c">
        🏆 Score<b id="scoreBox" style="display:block;font-size:30px">0</b></div>
      <div style="padding:14px;border-radius:18px;background:#12122a;
           border:1px solid #33335c">
        👑 Best<b style="display:block;font-size:30px">${g.best}</b></div>
      <div style="padding:14px;border-radius:18px;background:#12122a;
           border:1px solid #33335c">
        Lives<b id="jaanBox" style="display:block;font-size:24px">
          ❤️❤️❤️</b></div>
    </div>
    <canvas id="gameCanvas" width="360" height="360"
      style="width:100%;border-radius:20px;margin-top:13px;
             border:2px solid #22c55e;background:#166534"></canvas>
    <p style="text-align:center;color:#9a9ac2" id="lambaiBox">
      Lambai: 3 · Speed: Saamaanya</p>
    <div style="display:grid;grid-template-columns:repeat(3,86px);
         justify-content:center;gap:8px">
      <span></span>
      <button class="bigBtn ghost" onclick="dishaBadlo(0,-1)">⌃</button>
      <span></span>
      <button class="bigBtn ghost" onclick="dishaBadlo(-1,0)">‹</button>
      <button class="bigBtn" onclick="gameShuru()">▶</button>
      <button class="bigBtn ghost" onclick="dishaBadlo(1,0)">›</button>
      <span></span>
      <button class="bigBtn ghost" onclick="dishaBadlo(0,1)">⌄</button>
      <button class="bigBtn" onclick="boost()">⚡ BOOST x2</button>
    </div>`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:21px;border-radius:23px;
         background:linear-gradient(145deg,#6d28d9,#4c1d95)">
      <b style="font-size:38px">Game <span style="color:#fde047">AI</span> ✦</b>
      <p style="margin:6px 0">Idea likho, Game ready!</p>
      <span style="font-size:74px;float:right">🐼👑</span>
    </div>
    <div style="display:flex;justify-content:space-between;margin:17px 0 9px">
      <b style="font-size:21px">✎ Tumhara Idea</b>
      <span style="color:#9a9ac2">0/200</span>
    </div>
    <textarea id="gameIdea" maxlength="200" style="min-height:115px"
      placeholder="panda wala game banao"></textarea>
    <div style="display:flex;gap:9px;margin-top:11px">
      <button class="bigBtn ghost"
        onclick="document.getElementById('gameIdea').value='Panda wala snake game'">
        ✦ AI Idea</button>
      <button class="bigBtn ghost" onclick="alert('Bolo wala hissa baad me')">
        🎤 Bolo</button>
    </div>
    <div style="display:flex;justify-content:space-between;margin:18px 0 10px">
      <b style="font-size:20px">🎮 Game Type</b>
      <span style="color:#8ab4ff">Ek select karo</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
      ${[["Snake","🐍"],["Quiz","❓"],["Daud","🏃"]].map(([t,i]) => `
        <button onclick="chuna.type='${t}';gameFooter('Banao')"
          style="padding:20px 5px;border-radius:20px;color:#fff;font-size:18px;
            border:${chuna.type === t
              ? "3px solid #a855f7" : "1px solid #33335c"};
            background:${chuna.type === t ? "#4c1d95" : "#12122a"}">
          <span style="font-size:48px;display:block">${i}</span>${t}
          ${chuna.type === t ? "✓" : ""}
        </button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;margin:18px 0 10px">
      <b style="font-size:20px">⏱️ Mushkil</b>
      <span style="color:#9a9ac2">Difficulty</span>
    </div>
    <div style="display:flex;gap:9px">
      ${[["Asaan","🟢"],["Beech","🔥"],["Mushkil","💀"]].map(([t,i]) => `
        <button onclick="chuna.mushkil='${t}';gameFooter('Banao')"
          style="flex:1;padding:16px 5px;border-radius:999px;color:#fff;
            font-weight:bold;border:1px solid #4c3a8a;
            background:${chuna.mushkil === t
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${i} ${t}</button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between;margin:18px 0 10px">
      <b style="font-size:20px">🎨 Rang</b>
      <span style="color:#9a9ac2">Theme color</span>
    </div>
    <div style="display:flex;gap:12px">
      ${["#7c3aed","#2563eb","#16a34a","#ea580c","#ec4899","#dc2626"].map(r => `
        <button onclick="chuna.rang='${r}';gameFooter('Banao')"
          style="width:52px;height:52px;border-radius:50%;background:${r};
            color:#fff;font-size:21px;
            border:${chuna.rang === r ? "4px solid #fff" : "2px solid #ffffff44"}">
          ${chuna.rang === r ? "✓" : ""}</button>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:19px"
      onclick="gameBanao()">✦ Game Banao →</button>
    <p style="text-align:center;color:#9a9ac2">
      🛡️ AI 30 second me game banayega</p>`;

  if(n === "Meri") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px">Mere Games · ${games.length}</b>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="gameFooter('Banao')">+ Naya Banao</button>
    </div>
    <div style="padding:16px;margin-top:13px;border-radius:20px;background:#12122a;
         border:1px solid #f59e0b">
      <b>🏆 Level 7</b>
      <span style="float:right">1250 / 2000 XP</span>
      <div style="height:11px;background:#333;border-radius:99px;margin-top:11px">
        <div style="height:11px;width:62%;border-radius:99px;
             background:linear-gradient(90deg,#a855f7,#ec4899)"></div>
      </div>
    </div>
    ${games.map((x,i) => `
      <div style="display:flex;gap:13px;padding:13px;margin:12px 0;
           border-radius:21px;background:#12122a;border:1px solid #33335c">
        <div style="width:38%">${cover(x, 125)}</div>
        <div style="flex:1">
          <b style="font-size:18px">${x.naam}</b><br>
          <span style="color:#c084fc;font-size:13px">
            ${x.type} · Best ${x.best}</span>
          <p style="color:#9a9ac2;font-size:13px">${x.baat}</p>
          <div style="display:flex;gap:7px">
            <button class="bigBtn" onclick="gameKhelo(${i})">▶ Khelo</button>
            <button class="bigBtn ghost"
              onclick="communityGameDaalo(${i})">
              ${x.chhapa ? "✓ Community" : "Community"}</button>
          </div>
        </div>
      </div>`).join("")}`;

  if(n === "Community"){
    const list = communityGames.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.type === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div><b style="font-size:27px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">Sabke game yaha hai</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="gameFooter('Meri')">+ Apna Game Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Snake","Quiz","Daud"].map(t => `
          <button onclick="communityKism='${t}';gameFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === t
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${t}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c;position:relative">
          ${x.bananeWala === "Tum" ? `
            <span style="position:absolute;top:13px;left:13px;z-index:2;
              padding:7px 13px;border-radius:999px;background:#f59e0b;
              color:#111;font-size:12px;font-weight:bold">★ Mera Game</span>` : ""}
          <div style="display:flex;gap:14px">
            <div style="width:40%">${cover(x, 145)}</div>
            <div style="flex:1">
              <b style="font-size:19px">${x.naam}</b><br>
              <span style="color:#c084fc">${x.bananeWala} ne banaya</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.type} · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px">${x.baat}</p>
            </div>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="width:auto;padding:12px 24px"
              onclick="communityGameKhelo(${x.asli})">▶ Khelo</button>
            <button onclick="gamePasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="gameCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="gameBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
          </div>
          <div id="gamecomment-${x.asli}">
            ${khulaComment === x.asli ? gameCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #4c3a8a">
      <span style="font-size:62px">🐼🎧</span>
      <div style="flex:1"><b style="font-size:25px">Khiladi 👑</b><br>
        <span style="padding:6px 12px;border-radius:9px;background:#6d28d9;
          font-size:13px">LEVEL 7</span>
        <span style="color:#9a9ac2"> 1250 / 2000 XP</span>
        <div style="height:10px;background:#333;border-radius:99px;margin-top:9px">
          <div style="height:10px;width:62%;border-radius:99px;
               background:#a855f7"></div>
        </div></div>
      <div style="text-align:right">
        <b>🪙 12,540</b><br><br><b>💎 86</b></div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:18px 0 10px">🏆 Leaderboard</b>
      <span style="color:#8ab4ff">Top Players ›</span>
    </div>
    ${[["1","🦁","Rahul_Pro","LVL 12","9,850"],
       ["2","🧑","PriyaQueen","LVL 11","9,120"],
       ["3","🐯","AmanX","LVL 10","8,760"],
       ["4","🐱","SnehaPlayz","LVL 9","8,430"],
       ["5","🐼","Khiladi YOU","LVL 7","7,920"]]
      .map(([rank,icon,naam,level,point]) => `
      <div style="display:flex;gap:13px;align-items:center;padding:14px;
           margin:9px 0;border-radius:19px;
           background:${naam.includes("YOU") ? "#312e81" : "#12122a"};
           border:1px solid #4c3a8a">
        <b style="font-size:22px">${rank}</b>
        <span style="font-size:42px">${icon}</span>
        <div style="flex:1"><b>${naam}</b><br>
          <span style="color:#8ab4ff;font-size:13px">${level}</span></div>
        <b>🏆 ${point}</b>
      </div>`).join("")}
    ${[["🎁","Roz Ka Inaam","Roz Ka Inaam","rozInaam()"],
       ["⚙️","Setting","Setting","alert('Setting baad me aayegi')"],
       ["🔥","Firebase Save","Data save karein",
        "alert('Firebase last me lagega bhai')"]]
      .map(([i,t,b,f]) => `
      <button onclick="${f}" style="display:flex;align-items:center;gap:14px;
        width:100%;text-align:left;padding:16px;margin:10px 0;border-radius:20px;
        background:#12122a;border:1px solid #33335c;color:#fff">
        <span style="width:56px;height:56px;border-radius:17px;display:grid;
          place-items:center;font-size:28px;background:#312e81">${i}</span>
        <span style="flex:1"><b style="font-size:20px">${t}</b><br>
          <span style="color:#8ab4ff;font-size:13px">${b}</span></span>
        <b>›</b>
      </button>`).join("")}`;
};

window.gameKhelo = i => {
  abhiGame = i;
  gameFooter("Khelo");
  gameShuru();
};
window.communityGameKhelo = i => {
  const x = communityGames[i];
  games.unshift({ naam:x.naam, type:x.type, icon:x.icon, rang:x.rang,
    best:x.best, chhapa:false, baat:x.baat });
  abhiGame = 0;
  saveGames();
  gameFooter("Khelo");
  gameShuru();
};

window.gameShuru = () => {
  snake = [{x:5,y:9},{x:4,y:9},{x:3,y:9}];
  khana = {x:11,y:9};
  disha = {x:1,y:0};
  score = 0;
  jaan = 3;
  raftaar = chuna.mushkil === "Asaan" ? 240
    : chuna.mushkil === "Mushkil" ? 130 : 180;
  gameRoko();
  gameChal = setInterval(gameKadamm, raftaar);
  gameDraw();
};
window.gameRoko = () => {
  if(gameChal) clearInterval(gameChal);
  gameChal = null;
};
window.dishaBadlo = (x, y) => {
  if(snake.length && disha.x === -x && disha.y === -y) return;
  disha = {x, y};
};
window.boost = () => {
  raftaar = Math.max(70, raftaar - 40);
  gameRoko();
  gameChal = setInterval(gameKadamm, raftaar);
};

function gameKadamm(){
  const sir = { x:snake[0].x + disha.x, y:snake[0].y + disha.y };
  if(sir.x < 0 || sir.y < 0 || sir.x >= 18 || sir.y >= 18 ||
     snake.some(s => s.x === sir.x && s.y === sir.y)){
    jaan--;
    const jaanBox = document.getElementById("jaanBox");
    if(jaanBox) jaanBox.innerText = "❤️".repeat(Math.max(0, jaan));
    if(jaan <= 0){
      gameRoko();
      const g = games[abhiGame];
      if(score > g.best){ g.best = score; saveGames(); }
      alert("Game khatm brother, score " + score);
      return;
    }
    snake = [{x:5,y:9},{x:4,y:9},{x:3,y:9}];
    disha = {x:1,y:0};
    return gameDraw();
  }
  snake.unshift(sir);
  if(sir.x === khana.x && sir.y === khana.y){
    score += 20;
    khana = { x:Math.floor(Math.random() * 18),
              y:Math.floor(Math.random() * 18) };
  } else snake.pop();
  gameDraw();
}

function gameDraw(){
  const canvas = document.getElementById("gameCanvas");
  if(!canvas) return;
  const ctx = canvas.getContext("2d");
  const size = 20;
  for(let x = 0; x < 18; x++)
    for(let y = 0; y < 18; y++){
      ctx.fillStyle = (x + y) % 2 ? "#15803d" : "#16a34a";
      ctx.fillRect(x * size, y * size, size, size);
    }
  ctx.font = "19px Arial";
  ctx.fillText("🍎", khana.x * size, khana.y * size + 17);
  snake.forEach((s, i) => {
    ctx.fillStyle = i === 0 ? "#a3e635" : "#22c55e";
    ctx.beginPath();
    ctx.roundRect(s.x * size + 2, s.y * size + 2, 16, 16, 6);
    ctx.fill();
    if(i === 0){
      ctx.fillStyle = "#111";
      ctx.fillRect(s.x * size + 6, s.y * size + 6, 3, 3);
      ctx.fillRect(s.x * size + 12, s.y * size + 6, 3, 3);
    }
  });
  const scoreBox = document.getElementById("scoreBox");
  if(scoreBox) scoreBox.innerText = score;
  const lambaiBox = document.getElementById("lambaiBox");
  if(lambaiBox) lambaiBox.innerText =
    "Lambai: " + snake.length + " · Speed: " +
    (raftaar < 130 ? "Tez" : raftaar > 200 ? "Dheere" : "Saamaanya");
}

window.gameBanao = () => {
  const idea = document.getElementById("gameIdea").value.trim();
  if(!idea) return alert("Idea likho brother");
  games.unshift({
    naam:idea.slice(0,34), type:chuna.type,
    icon:chuna.type === "Snake" ? "🐍🍎"
      : chuna.type === "Quiz" ? "❓🏆" : "🐼🏃",
    rang:chuna.rang, best:0, chhapa:false,
    baat:idea + " · " + chuna.mushkil
  });
  abhiGame = 0;
  saveGames();
  alert("Game ban gaya brother, ab khelo.");
  gameFooter("Khelo");
  gameShuru();
};
window.rozInaam = () => alert("Roz ka inaam mila brother: 100 coin 🪙");

window.communityGameDaalo = i => {
  const g = games[i];
  if(g.chhapa){
    communityKism = "Sab"; khulaComment = 0;
    return gameFooter("Community");
  }
  g.chhapa = true;
  communityGames.unshift({
    naam:g.naam, bananeWala:"Tum", type:g.type, icon:g.icon, rang:g.rang,
    pasand:0, pasandKiya:false, samay:"Abhi abhi", best:g.best,
    baat:g.baat, comment:[]
  });
  saveGames(); saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Game Community me chala gaya brother.");
  gameFooter("Community");
};
window.gamePasand = i => {
  const x = communityGames[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  gameFooter("Community");
};
function gameCommentHtml(x){
  const i = communityGames.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#312e81">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="gamecommentIn-${i}" placeholder="Comment likho..."
          style="flex:1">
        <button onclick="gameCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.gameCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  gameFooter("Community");
};
window.gameCommentBhejo = i => {
  const input = document.getElementById("gamecommentIn-" + i);
  if(!input.value.trim()) return;
  communityGames[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  gameFooter("Community");
};
window.gameBaanto = async () => {
  const baat = "Mera game khelo: " + games[abhiGame].naam +
    ", best score " + games[abhiGame].best;
  if(navigator.share) navigator.share({ title:"Game AI", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
window.stopGame = () => gameRoko();
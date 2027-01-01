import { askAI } from "./brain-link.js";

let gaane = JSON.parse(localStorage.getItem("mereGaane") || "null") || [
  { naam:"Mera Panda Dost", style:"Pop", awaaz:"Ladka", mood:"Khushi",
    bol:"Mera panda dost, bada hi pyaara,\nKhelta rehta din bhar saara,\nBamboo ke jungle me hum mast hai,\nDosti hamari sabse best hai.",
    pasand:true },
  { naam:"Gaon Ki Shaam", style:"Lullaby", awaaz:"Ladki", mood:"Shant",
    bol:"Gaon ki shaam, thandi hawa,\nPed ke neeche baithi dua,\nChand nikla aasmaan me,\nNeend aayi meri aankhon me.",
    pasand:false },
  { naam:"Dance Party", style:"Pop", awaaz:"Baccha", mood:"Dance",
    bol:"Nacho nacho, taal bajao,\nHaath uthao, muskuraho,\nDost saare saath me aao,\nDance party shuru karao.",
    pasand:false }
];
let abhi = 0, bajRaha = false, audioCtx = null, dhunTimer = null;
let chuna = { awaaz:"Ladka", style:"Pop", mood:"Khushi" };
let awaazMatra = 70;

const saveGaane = () => localStorage.setItem("mereGaane", JSON.stringify(gaane));
const chip = (group, naam) => `
  <button onclick="songChuno('${group}','${naam}')"
    style="padding:11px 17px;border-radius:999px;color:#fff;font-weight:bold;
      border:1px solid #4c3a8a;
      background:${chuna[group] === naam
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
    ${naam}</button>`;
const pankti = (naam, group, list) => `
  <div style="display:flex;align-items:center;gap:8px;margin:12px 0;flex-wrap:wrap">
    <b style="width:52px">${naam}</b>
    ${list.map(x => chip(group, x)).join("")}
  </div>`;

window.openSong = () => {
  kholoPanel("Gaana", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#14b8a6,#6d28d9)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3b5.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:24px;display:block">Gaana</b>
          <span style="opacity:.92;font-size:14px">Apna gaana banao suno</span>
        </div>
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3a7.png"
             style="width:52px;height:52px;margin-left:auto">
      </div>
      <div id="songBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Home","⌂"],["Banao","✦"],["Mere","♥"],["Playlist","♫"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="sfoot-${n}" onclick="sFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:12px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  sFooter("Home");
};

window.songChuno = (group, naam) => { chuna[group] = naam; sFooter("Banao"); };

window.sFooter = n => {
  ["Home","Banao","Mere","Playlist","Menu"].forEach(x => {
    const b = document.getElementById("sfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("songBeech");
  const g = gaane[abhi];

  if(n === "Home") box.innerHTML = `
    <div style="border-radius:24px;padding:28px 16px;text-align:center;
         background:radial-gradient(circle at 50% 35%,#312e81,#11112b 72%)">
      <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f43c.png"
           style="width:150px;height:150px;filter:drop-shadow(0 16px 18px rgba(0,0,0,.6))">
      <div style="font-size:30px">🎧 🎤</div>
    </div>
    <h2 style="text-align:center;margin:16px 0 2px">${g.naam}</h2>
    <p style="text-align:center;color:#c084fc;margin:0">
      ✦ Hamara AI · ${g.style} · ${g.mood}</p>
    <div style="display:flex;align-items:flex-end;gap:4px;height:58px;
         justify-content:center;margin:18px 0">
      ${Array.from({length:34},(_,i) => `
        <div style="width:6px;border-radius:99px;
          height:${14 + Math.abs(Math.sin(i * 1.7)) * 42}px;
          background:linear-gradient(#2dd4bf,#a855f7);
          opacity:${bajRaha ? 1 : .45}"></div>`).join("")}
    </div>
    <div style="display:flex;justify-content:center;align-items:center;gap:24px">
      <button onclick="gaanaBadlo(-1)" style="background:none;border:none;
        color:#fff;font-size:30px">⏮</button>
      <button onclick="bajaoRoko()" style="width:82px;height:82px;border-radius:50%;
        border:3px solid #2dd4bf;color:#fff;font-size:32px;
        background:linear-gradient(145deg,#14b8a6,#7c3aed)">
        ${bajRaha ? "❚❚" : "▶"}</button>
      <button onclick="gaanaBadlo(1)" style="background:none;border:none;
        color:#fff;font-size:30px">⏭</button>
    </div>
    <b style="display:block;margin:20px 0 8px">Mood Chuno</b>
    <div style="display:flex;gap:9px;flex-wrap:wrap">
      ${["Khushi","Shant","Dance","Bachpan"].map(m => `
        <button onclick="moodSeBajao('${m}')"
          style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;
            background:${g.mood === m
              ? "linear-gradient(145deg,#a855f7,#14b8a6)" : "#17172b"}">
          ${m}</button>`).join("")}
    </div>
    <pre style="white-space:pre-wrap;font-family:inherit;line-height:1.7;
      background:#12122a;padding:15px;border-radius:18px">${g.bol}</pre>`;

  if(n === "Banao") box.innerHTML = `
    <b style="font-size:19px">Kis par gaana banau?</b>
    <input id="gaanaVishay" placeholder="Jaise Meri maa, mera dost, gaon ki baarish"
      style="margin:11px 0">
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      ${["Panda dost","Meri maa","Gaon ki shaam"].map(m => `
        <button onclick="document.getElementById('gaanaVishay').value='${m}'"
          style="padding:10px 15px;border-radius:999px;background:#17172b;
                 border:1px solid #33335c;color:#fff">${m}</button>`).join("")}
    </div>
    ${pankti("Awaaz","awaaz",["Ladka","Ladki","Baccha"])}
    ${pankti("Style","style",["Pop","Bhajan","Rap","Lullaby"])}
    ${pankti("Mood","mood",["Khushi","Shant","Dance"])}
    <button class="bigBtn gold" onclick="gaanaBanao()">Gaana Banao →</button>
    <p style="text-align:center;color:#9a9ac2;font-size:13px">
      AI tumhare liye naye bol aur dhun banayega</p>
    <div id="nayaGaana"></div>`;

  if(n === "Mere") box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:19px">Mere Gaane ${gaane.length}</b>
      <button class="bigBtn" style="width:auto;padding:10px 16px"
        onclick="abhi=0;bajao()">▶ Play All</button>
    </div>
    ${gaane.map((g,i) => `
      <div style="display:flex;align-items:center;gap:12px;padding:12px;margin:10px 0;
           border-radius:19px;background:#12122a;
           border:${i === abhi ? "2px solid #a855f7" : "1px solid #33335c"}">
        <div style="width:56px;height:56px;border-radius:15px;display:grid;
             place-items:center;font-size:30px;
             background:linear-gradient(145deg,#14b8a6,#7c3aed)">
          ${["🐼","🦊","⭐","🌙","🌸"][i % 5]}</div>
        <div style="flex:1">
          <b>${g.naam}</b><br>
          <span style="color:#9a9ac2;font-size:13px">
            ${g.style} · ${g.awaaz} · ${g.mood}</span>
        </div>
        <button onclick="pasandBadlo(${i})" style="background:none;border:none;
          font-size:22px;color:${g.pasand ? "#ec4899" : "#777"}">♥</button>
        <button onclick="abhi=${i};bajao()" style="width:46px;height:46px;
          border-radius:50%;border:none;color:#fff;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">▶</button>
      </div>`).join("")}`;

  if(n === "Playlist") box.innerHTML = `
    <b style="font-size:19px">Playlist</b>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:13px">
      ${[["Subah Wali","Khushi","☀️","#f59e0b"],
         ["Dance Party","Dance","🪩","#ec4899"],
         ["Sone Ke Liye","Shant","🌙","#6366f1"],
         ["Dost Ke Saath","Bachpan","🐼","#14b8a6"]].map(([naam,mood,icon,rang]) => `
        <div style="padding:18px;border-radius:21px;background:#12122a;
             border:1px solid #33335c">
          <div style="font-size:42px">${icon}</div>
          <b style="display:block;margin:9px 0 2px">${naam}</b>
          <span style="color:#9a9ac2;font-size:13px">
            ${gaane.filter(g => g.mood === mood).length} gaane</span>
          <button class="bigBtn" style="margin-top:12px;background:${rang}"
            onclick="moodSeBajao('${mood}')">▶ Bajao</button>
        </div>`).join("")}
    </div>
    <button class="bigBtn gold" style="margin-top:14px"
      onclick="alert('Nayi playlist ban gayi bhai')">+ Playlist Banao</button>`;

  if(n === "Menu") box.innerHTML = `
    <b style="font-size:19px">Khiladi · Level 4</b>
    <p style="color:#9a9ac2">${gaane.length} gaane banaye</p>
    <label>Awaaz ${awaazMatra}%</label>
    <input type="range" min="0" max="100" value="${awaazMatra}"
      oninput="awaazMatra=this.value">
    ${[["Lyrics Dekho","sFooter('Home')"],
       ["Pasandeeda Gaane","sFooter('Mere')"],
       ["Bol Download Karo","bolDownload()"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:6px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

window.gaanaBanao = async () => {
  const vishay = document.getElementById("gaanaVishay").value.trim();
  if(!vishay) return alert("Kuch likho bhai, kis par gaana banau");
  const box = document.getElementById("nayaGaana");
  box.innerHTML = "<p>Gaana ban raha hai bhai, ruk...</p>";
  let bol;
  try{
    bol = await askAI(
      "Is vishay par " + chuna.style + " style me, " + chuna.mood +
      " mood me, 8 line ka asaan Hindi gaana likh. Sirf bol de, " +
      "pehli line gaane ka naam ho: " + vishay);
  }catch(e){
    bol = vishay + "\n" + vishay + ", bada hi pyaara,\n" +
      "Dil me basa hai naam tumhara,\nSaath chale hum har raaste par,\n" +
      "Khushi mile har subah savera.";
  }
  const line = bol.split("\n").filter(Boolean);
  const naya = {
    naam: line[0].replace(/[*#]/g,"").slice(0, 34),
    style: chuna.style, awaaz: chuna.awaaz, mood: chuna.mood,
    bol: line.slice(1).join("\n") || bol, pasand: false
  };
  gaane.unshift(naya);
  abhi = 0;
  saveGaane();
  box.innerHTML = `
    <div style="padding:16px;border-radius:20px;background:#12122a;
         border:1px solid #a855f7">
      <b style="font-size:19px">${naya.naam}</b>
      <p style="color:#c084fc">${naya.style} · ${naya.awaaz} · ${naya.mood}</p>
      <pre style="white-space:pre-wrap;font-family:inherit;line-height:1.7">${naya.bol}</pre>
      <button class="bigBtn" onclick="bajao()">▶ Suno</button>
    </div>`;
};

function dhunBajao(){
  rokoDhun();
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const g = gaane[abhi];
  const sur = {
    "Khushi":[523,587,659,784,659,587,523,587],
    "Shant":[392,440,494,440,392,330,392,440],
    "Dance":[523,523,659,784,880,784,659,587],
    "Bachpan":[659,587,523,587,659,659,659,587]
  }[g.mood] || [523,587,659,784];
  const raftaar = g.style === "Rap" ? 240 : g.mood === "Shant" ? 520 : 380;
  let i = 0;
  const bajaoSur = () => {
    const o = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    o.type = g.style === "Bhajan" ? "sine" : "triangle";
    o.frequency.value = sur[i % sur.length];
    gain.gain.setValueAtTime(awaazMatra / 100 * .16, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + .42);
    o.connect(gain).connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + .45);
    i++;
  };
  bajaoSur();
  dhunTimer = setInterval(bajaoSur, raftaar);
}
function rokoDhun(){
  clearInterval(dhunTimer);
  speechSynthesis.cancel();
}

window.bajao = () => {
  bajRaha = true;
  dhunBajao();
  const g = gaane[abhi];
  const bol = new SpeechSynthesisUtterance(g.bol);
  bol.lang = "hi-IN";
  bol.rate = g.style === "Rap" ? 1.12 : .82;
  bol.pitch = g.awaaz === "Baccha" ? 1.7 : g.awaaz === "Ladki" ? 1.35 : .9;
  bol.onend = () => { bajRaha = false; rokoDhun(); sFooter("Home"); };
  speechSynthesis.speak(bol);
  sFooter("Home");
};
window.bajaoRoko = () => {
  if(bajRaha){ bajRaha = false; rokoDhun(); sFooter("Home"); }
  else bajao();
};
window.gaanaBadlo = d => {
  abhi = (abhi + d + gaane.length) % gaane.length;
  bajao();
};
window.moodSeBajao = mood => {
  const i = gaane.findIndex(g => g.mood === mood);
  if(i < 0) return alert("Is mood ka gaana nahi hai bhai, Banao me banao");
  abhi = i;
  bajao();
};
window.pasandBadlo = i => {
  gaane[i].pasand = !gaane[i].pasand;
  saveGaane();
  sFooter("Mere");
};
window.bolDownload = () => {
  const g = gaane[abhi];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([g.naam + "\n\n" + g.bol],
    { type:"text/plain" }));
  a.download = g.naam + ".txt";
  a.click();
};
window.stopSong = () => { bajRaha = false; rokoDhun(); };
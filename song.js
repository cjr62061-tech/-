import { askAI } from "./brain-link.js";

let gaanaChalu = false, gaanaTimer = null;
let recordChalu = null, tukde = [];
let chunaAwaaz = "asli";

const DHUN = {
  khushi:{ sur:[262,330,392,523,392,330], tez:330, awaaz:"sine" },
  udaas:{ sur:[220,262,311,262,220,196], tez:520, awaaz:"sine" },
  party:{ sur:[330,392,494,587,494,392], tez:210, awaaz:"square" },
  bhajan:{ sur:[262,294,330,392,330,294], tez:560, awaaz:"sine" },
  rap:{ sur:[196,196,262,196,220,262], tez:190, awaaz:"sawtooth" }
};

window.openSong = () => {
  kholoPanel("Gaana Banao", `
    <textarea id="songVishay"
      placeholder="Gaana kis par ho? Jaise: mere dost ke birthday par, ya mera panda"></textarea>
    <select id="songMood">
      <option value="khushi">Khushi wala</option>
      <option value="party">Party wala</option>
      <option value="udaas">Udaas wala</option>
      <option value="bhajan">Bhajan wala</option>
      <option value="rap">Rap wala</option>
    </select>
    <button class="bigBtn" onclick="bolLikho()">
      Bol Likho, AI Se
    </button>
    <textarea id="songBol"
      placeholder="Ya apne bol khud likho, har line alag"></textarea>
    <button class="bigBtn good" onclick="gaanaGao()">Gaana Gao</button>
    <button class="bigBtn danger" onclick="gaanaRoko()">Roko</button>
    <div id="songLine" style="text-align:center;font-size:20px;
      min-height:64px;padding:16px;background:#0d0d1d;
      border:1px solid #2b2b55;border-radius:18px;margin-top:10px"></div>`);
};

window.bolLikho = async () => {
  const vishay = document.getElementById("songVishay").value.trim();
  if(!vishay) return alert("Gaana kis par ho, ye toh likh bhai");
  const mood = document.getElementById("songMood").value;
  document.getElementById("songBol").value = "Likha raha hai...";
  try{
    const bol = await askAI(
      "Is par " + mood + " wala chhota gaana likh Roman Hindi me: " +
      vishay +
      "\nSirf 8 line. Har line chhoti, 5-7 shabd. Tukbandi ho." +
      "\nSirf gaana likh, kuch aur mat bol.");
    document.getElementById("songBol").value =
      bol.replace(/[*#]/g, "").trim();
  }catch(e){
    document.getElementById("songBol").value =
      "Mera panda pyara hai\n" +
      "Sabka wo dulara hai\n" +
      "Naache gaaye din bhar\n" +
      "Khushi ka wo tara hai";
  }
};

window.gaanaGao = () => {
  const bol = document.getElementById("songBol").value
    .split("\n").map(l => l.trim()).filter(Boolean);
  if(!bol.length) return alert("Pehle bol likho bhai");

  gaanaRoko();
  window.stopMusic?.();
  window.gaanaBand?.();
  gaanaChalu = true;

  const mood = document.getElementById("songMood").value;
  const dhun = DHUN[mood];
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  let line = 0;

  const ekLine = () => {
    const box = document.getElementById("songLine");
    if(!box || !gaanaChalu) return;
    if(line >= bol.length){
      box.innerText = "Gaana khatam";
      gaanaChalu = false;
      return;
    }

    const text = bol[line];
    box.innerText = text;
    const shabd = text.split(" ").length;

    for(let i = 0; i < shabd; i++){
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = dhun.awaaz;
      osc.frequency.value =
        dhun.sur[(line * 2 + i) % dhun.sur.length];
      const time = ctx.currentTime + i * (dhun.tez / 1000);
      gain.gain.setValueAtTime(.0001, time);
      gain.gain.exponentialRampToValueAtTime(.055, time + .04);
      gain.gain.exponentialRampToValueAtTime(.0001, time + .32);
      osc.connect(gain).connect(ctx.destination);
      osc.start(time);
      osc.stop(time + .36);
    }

    const awaaz = new SpeechSynthesisUtterance(text);
    awaaz.lang = "hi-IN";
    awaaz.pitch =
      mood === "udaas" ? .7 :
      mood === "party" ? 1.5 : 1.2;
    awaaz.rate =
      mood === "rap" ? 1.35 :
      mood === "bhajan" ? .75 : 1;
    speechSynthesis.speak(awaaz);

    line++;
    gaanaTimer = setTimeout(
      ekLine, Math.max(1600, shabd * dhun.tez));
  };

  ekLine();
  window.saveFile?.("Gaana", bol.join("\n"));
};

window.gaanaRoko = () => {
  gaanaChalu = false;
  clearTimeout(gaanaTimer);
  speechSynthesis.cancel();
};

window.openVoiceChange = () => {
  kholoPanel("Awaaz Badlo", `
    <div style="text-align:center;padding:8px 0">
      <div style="width:92px;height:92px;border-radius:28px;margin:auto;
        display:grid;place-items:center;
        background:linear-gradient(135deg,#ff5ca8,#6d5cff);
        box-shadow:0 18px 42px rgba(255,92,168,.4)">
        <i data-lucide="drama" style="width:46px;height:46px"></i>
      </div>
    </div>
    <p style="text-align:center;color:#9a9ac2">
      Pehle apni awaaz record karo, phir badal ke suno
    </p>
    <button class="bigBtn" id="recBtn" onclick="recordKaro()">
      Record Karo
    </button>
    <audio id="meriAwaaz" controls
      style="width:100%;margin:10px 0"></audio>

    <div style="display:flex;gap:7px;flex-wrap:wrap">
      <button class="bigBtn ghost" style="flex:1"
        onclick="awaazBadlo('robot')">Robot</button>
      <button class="bigBtn ghost" style="flex:1"
        onclick="awaazBadlo('baccha')">Baccha</button>
      <button class="bigBtn ghost" style="flex:1"
        onclick="awaazBadlo('bhoot')">Bhoot</button>
    </div>
    <div style="display:flex;gap:7px;flex-wrap:wrap">
      <button class="bigBtn ghost" style="flex:1"
        onclick="awaazBadlo('tez')">Tez</button>
      <button class="bigBtn ghost" style="flex:1"
        onclick="awaazBadlo('bhaari')">Bhaari</button>
      <button class="bigBtn ghost" style="flex:1"
        onclick="awaazBadlo('asli')">Asli</button>
    </div>

    <input id="bolText"
      placeholder="Ya ye likho, badli awaaz me bolega">
    <button class="bigBtn" onclick="likhaBolo()">
      Bol Ke Sunao
    </button>`);
  window.iconBanao?.();
};

window.recordKaro = async () => {
  const btn = document.getElementById("recBtn");
  if(recordChalu){
    recordChalu.stop();
    recordChalu = null;
    btn.innerText = "Record Karo";
    return;
  }

  try{
    const stream = await navigator.mediaDevices
      .getUserMedia({ audio:true });
    recordChalu = new MediaRecorder(stream);
    tukde = [];
    recordChalu.ondataavailable = e => tukde.push(e.data);
    recordChalu.onstop = () => {
      const blob = new Blob(tukde, { type:"audio/webm" });
      document.getElementById("meriAwaaz").src =
        URL.createObjectURL(blob);
      stream.getTracks().forEach(t => t.stop());
    };
    recordChalu.start();
    btn.innerText = "Roko, record ho raha hai";
  }catch(e){
    alert("Mic ki ijazat de bhai");
  }
};

window.awaazBadlo = kaisa => {
  chunaAwaaz = kaisa;
  const audio = document.getElementById("meriAwaaz");
  if(!audio.src) return alert("Pehle record karo bhai");
  const tez = {
    asli:1, robot:.85, baccha:1.7,
    bhoot:.6, tez:2, bhaari:.7
  };
  audio.playbackRate = tez[kaisa];
  audio.preservesPitch = false;
  audio.play();
};

window.likhaBolo = () => {
  const text = document.getElementById("bolText").value.trim();
  if(!text) return alert("Kuch likh toh sahi");
  const awaaz = new SpeechSynthesisUtterance(text);
  awaaz.lang = "hi-IN";
  const setting = {
    asli:[1,1], robot:[.4,.85], baccha:[2,1.3],
    bhoot:[.2,.55], tez:[1.6,1.7], bhaari:[.3,.7]
  }[chunaAwaaz];
  awaaz.pitch = setting[0];
  awaaz.rate = setting[1];
  speechSynthesis.cancel();
  speechSynthesis.speak(awaaz);
};
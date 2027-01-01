let audioCtx = null;
let bajRaha = null;
let abWala = "";
let userNeDabaya = false;
let meraGaana = null;

document.addEventListener("pointerdown", () => {
  userNeDabaya = true;
  if(abWala) playAppMusic(abWala);
}, { once:true });

const DHUN = {
  homePage:    { tez:420, sur:[262,330,392,330] },
  appsPage:    { tez:300, sur:[330,392,494,587] },
  profilePage: { tez:460, sur:[294,370,440,370] },
  character:   { tez:380, sur:[392,494,587,494] },
  game:        { tez:190, sur:[196,262,330,392,330,262] },
  animation:   { tez:260, sur:[349,440,523,440] },
  video:       { tez:320, sur:[220,277,330,277] },
  lofi:        { tez:460, sur:[262,311,392,311] },
  edm:         { tez:150, sur:[131,196,262,392,262,196] },
  devotional:  { tez:560, sur:[262,294,330,392,330,294] },
  fight:       { tez:140, sur:[165,165,220,165,247,220] }
};

function surBajao(freq, time){
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(.0001, time);
  gain.gain.exponentialRampToValueAtTime(.065, time + .05);
  gain.gain.exponentialRampToValueAtTime(.0001, time + .55);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start(time);
  osc.stop(time + .6);
}

window.playAppMusic = jagah => {
  abWala = jagah;
  if(localStorage.getItem("musicOn") === "off") return;
  if(!userNeDabaya) return;
  if(meraGaana) return;

  const dhun = DHUN[jagah] || DHUN.homePage;
  stopMusic();

  audioCtx = audioCtx ||
    new (window.AudioContext || window.webkitAudioContext)();
  if(audioCtx.state === "suspended") audioCtx.resume();

  let i = 0;
  const bajao = () => {
    surBajao(dhun.sur[i % dhun.sur.length], audioCtx.currentTime);
    if(i % 4 === 0)
      surBajao(dhun.sur[0] / 2, audioCtx.currentTime);
    i++;
  };
  bajao();
  bajRaha = setInterval(bajao, dhun.tez);
};

window.stopMusic = () => {
  if(bajRaha) clearInterval(bajRaha);
  bajRaha = null;
};

window.openMusic = () => {
  kholoPanel("Music", `
    <button class="bigBtn" onclick="playAppMusic('lofi')">
      Lo-fi, shaant
    </button>
    <button class="bigBtn ghost" onclick="playAppMusic('edm')">
      EDM, tez
    </button>
    <button class="bigBtn ghost" onclick="playAppMusic('devotional')">
      Devotional
    </button>
    <button class="bigBtn ghost" onclick="playAppMusic('game')">
      Game wala
    </button>
    <button class="bigBtn ghost" onclick="playAppMusic('fight')">
      Fight wala
    </button>
    <button class="bigBtn danger" onclick="stopMusic();gaanaBand()">
      Band Karo
    </button>

    <h3>Mera Gaana</h3>
    <input type="file" id="gaanaFile" accept="audio/*">
    <button class="bigBtn" onclick="gaanaBajao()">
      Mera Gaana Bajao
    </button>
    <button class="bigBtn ghost" onclick="gaanaBand()">
      Gaana Band
    </button>

    <p style="font-size:12px;color:#9a9ac2">
      Upar wali dhun app ke andar banti hai, isliye koi bill nahi,
      koi copyright nahi. Apna gaana hai toh file chun ke bajao.
      App badalte hi dhun apne aap badal jayegi.
    </p>`);
};

window.gaanaBajao = () => {
  const f = document.getElementById("gaanaFile").files[0];
  if(!f) return alert("Pehle gaane ki file chun bhai");
  stopMusic();
  gaanaBand();
  meraGaana = new Audio(URL.createObjectURL(f));
  meraGaana.loop = true;
  meraGaana.play();
};

window.gaanaBand = () => {
  meraGaana?.pause();
  meraGaana = null;
};
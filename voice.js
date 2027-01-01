import { askAI } from "./brain-link.js";

let sunRaha = false, pehchan = null;

window.openVoice = () => {
  kholoPanel("Voice AI", `
    <div id="voiceGol" style="width:136px;height:136px;border-radius:50%;
      margin:18px auto;display:grid;place-items:center;
      background:linear-gradient(135deg,#6d5cff,#00c2ff);
      box-shadow:0 18px 45px rgba(109,92,255,.55);
      transition:.25s">
      <i data-lucide="mic" style="width:58px;height:58px"></i>
    </div>
    <p id="voiceText" style="text-align:center;color:#9a9ac2">
      Neeche wala button daba ke bolo
    </p>
    <div id="voiceJawab" class="bubble ai" style="display:none"></div>
    <button class="bigBtn" id="bolBtn" onclick="bolnaShuru()">Bolo</button>
    <button class="bigBtn ghost" onclick="awaazBand()">Awaaz Band</button>
    <select id="voiceLang">
      <option value="hi-IN">Hindi</option>
      <option value="en-IN">English, India</option>
      <option value="en-US">English, US</option>
    </select>`);
  window.iconBanao?.();
};

window.bolnaShuru = () => {
  const Pehchan =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if(!Pehchan){
    alert("Is browser me bolna nahi chalega bhai, Chrome me khol");
    return;
  }
  if(sunRaha){
    pehchan.stop();
    return;
  }

  pehchan = new Pehchan();
  pehchan.lang = document.getElementById("voiceLang").value;
  pehchan.interimResults = true;

  pehchan.onstart = () => {
    sunRaha = true;
    document.getElementById("bolBtn").innerText = "Roko";
    document.getElementById("voiceGol").style.transform = "scale(1.13)";
    document.getElementById("voiceText").innerText =
      "Sun raha hu, bolo...";
  };

  pehchan.onresult = e => {
    const bola = [...e.results]
      .map(r => r[0].transcript).join("");
    document.getElementById("voiceText").innerText = bola;
    if(e.results[e.results.length - 1].isFinal){
      pehchan.stop();
      jawabDo(bola);
    }
  };

  pehchan.onerror = () => {
    document.getElementById("voiceText").innerText =
      "Suna nahi bhai, mic ki ijazat di hai kya?";
  };

  pehchan.onend = () => {
    sunRaha = false;
    const btn = document.getElementById("bolBtn");
    if(btn) btn.innerText = "Bolo";
    const gol = document.getElementById("voiceGol");
    if(gol) gol.style.transform = "scale(1)";
  };

  pehchan.start();
};

async function jawabDo(sawal){
  const box = document.getElementById("voiceJawab");
  box.style.display = "block";
  box.innerText = "Soch raha hu...";
  try{
    const jawab = await askAI(
      sawal + "\n(Chhota jawab de, 3-4 line me, bol ke sunana hai)",
      window.currentUser?.email || "");
    box.innerText = jawab;
    bolo(jawab);
    window.saveChat?.(sawal, jawab);
  }catch(e){
    box.innerText = "Brain se baat nahi hui bhai";
  }
}

function bolo(text){
  awaazBand();
  const saaf = text.replace(/[*#`_>]/g, "").slice(0, 500);
  const awaaz = new SpeechSynthesisUtterance(saaf);
  awaaz.lang =
    document.getElementById("voiceLang")?.value || "hi-IN";
  awaaz.rate = 1;

  const awaazein = speechSynthesis.getVoices();
  const hindi = awaazein.find(v => v.lang.startsWith("hi"));
  if(hindi && awaaz.lang.startsWith("hi")) awaaz.voice = hindi;

  speechSynthesis.speak(awaaz);
}

window.awaazBand = () => speechSynthesis.cancel();
window.aiBole = bolo;
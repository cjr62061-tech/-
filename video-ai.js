import { makeVideo, makeImage } from "./brain-link.js";

window.openVideoAI = () => {
  kholoPanel("Video AI", `
    <textarea id="videoIn"
      placeholder="Video kaisa ho? English me likhna, accha banega. Jaise: a cute panda dancing in a green forest"></textarea>

    <select id="videoTime">
      <option value="5">5 second</option>
      <option value="10">10 second</option>
      <option value="15">15 second</option>
    </select>

    <select id="videoStyle">
      <option value="realistic, cinematic">Realistic</option>
      <option value="anime style">Anime</option>
      <option value="3d animation, cute">3D Cartoon</option>
      <option value="game style">Game jaisa</option>
    </select>

    <div id="videoOut"></div>

    <button class="bigBtn" onclick="videoBanao()">Video Banao</button>

    <p style="font-size:12px;color:#9a9ac2">
      Video banne me 1-3 minute lagta hai bhai, line lagti hai.
      Der ho toh photo wala video bana dunga, wo turant hoga.
    </p>`);
  window.playAppMusic?.("video");
};

window.videoBanao = async () => {
  const likha = document.getElementById("videoIn").value.trim();
  if(!likha) return alert("Kuch likh toh sahi bhai");

  const out = document.getElementById("videoOut");
  const prompt = likha + ", " +
    document.getElementById("videoStyle").value;

  out.innerHTML = `
    <div class="bubble ai">
      Ban raha hai... <b id="videoTimer">0</b> second
      <div style="height:11px;background:#101024;border-radius:8px;margin-top:10px">
        <div id="videoBar" style="height:11px;width:5%;border-radius:8px;
          background:linear-gradient(90deg,#6d5cff,#00c2ff);
          transition:1s"></div>
      </div>
    </div>`;

  let second = 0;
  const timer = setInterval(() => {
    second++;
    const t = document.getElementById("videoTimer");
    const bar = document.getElementById("videoBar");
    if(t) t.innerText = second;
    if(bar) bar.style.width = Math.min(92, 5 + second) + "%";
  }, 1000);

  try{
    const video = await makeVideo(prompt);
    clearInterval(timer);
    out.innerHTML = `
      <video src="${video}" controls autoplay loop playsinline
        style="width:100%;border-radius:22px;background:#000"></video>
      <a href="${video}" download="hamara-ai-video.mp4">
        <button class="bigBtn">Download Karo</button>
      </a>`;
    window.saveFile?.("Video AI", likha);
  }catch(e){
    clearInterval(timer);
    out.innerHTML =
      `<div class="bubble ai">
         Video wala brain line me hai, photo wala bana raha hu...
       </div>`;
    photoVideo(prompt, out);
  }
};

async function photoVideo(prompt, out){
  try{
    const photo = await makeImage(prompt);
    out.innerHTML = `
      <canvas id="photoVideoCanvas" width="640" height="420"
        style="width:100%;border-radius:22px;background:#000"></canvas>
      <button class="bigBtn" onclick="photoVideoDownload()">
        Video Download
      </button>`;

    const c = document.getElementById("photoVideoCanvas");
    const x = c.getContext("2d");
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      let bada = 1, disha = 1;
      (function hilao(){
        if(!document.getElementById("photoVideoCanvas")) return;
        requestAnimationFrame(hilao);
        bada += .0016 * disha;
        if(bada > 1.18 || bada < 1) disha *= -1;
        const w = c.width * bada;
        const h = c.height * bada;
        x.fillStyle = "#000";
        x.fillRect(0, 0, c.width, c.height);
        x.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
      })();
    };
    img.src = photo;
    window.saveFile?.("Video AI", prompt);
  }catch(e){
    out.innerHTML =
      `<div class="bubble ai">
         Abhi nahi bana bhai, ek minute baad phir try kar
       </div>`;
  }
}

window.photoVideoDownload = () => {
  const c = document.getElementById("photoVideoCanvas");
  if(!c?.captureStream)
    return alert("Is browser me video download nahi hoga bhai");

  const rec = new MediaRecorder(
    c.captureStream(30), { mimeType:"video/webm" });
  const tukde = [];
  rec.ondataavailable = e => tukde.push(e.data);
  rec.onstop = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(tukde, { type:"video/webm" }));
    a.download = "hamara-ai-video.webm";
    a.click();
  };
  rec.start();
  setTimeout(() => rec.stop(), 5000);
  alert("5 second ka video ban raha hai...");
};
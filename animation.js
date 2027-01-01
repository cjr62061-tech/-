let frames = [], frameNo = 0, drawing = false;
let rang = "#ffffff", brush = 5;
let chalRaha = false, playTimer = null;

window.openAnimation = () => {
  kholoPanel("Animation", `
    <canvas id="drawCanvas" width="640" height="420"
      style="width:100%;border-radius:22px;background:#0d0d1d;
      touch-action:none;pointer-events:auto;border:1px solid #2b2b55"></canvas>

    <div style="display:flex;gap:8px;align-items:center;margin:9px 0">
      <input type="color" id="drawColor" value="#ffffff"
        style="width:64px;height:48px;padding:3px;margin:0">
      <input type="range" id="brushSize" min="2" max="26" value="5"
        style="flex:1;margin:0">
      <button class="bigBtn ghost" style="width:auto;margin:0"
        onclick="mitao()">Mitao</button>
    </div>

    <div id="frameLine" style="display:flex;gap:7px;overflow:auto;
      padding:7px 0"></div>

    <button class="bigBtn" onclick="nayaFrame()">Naya Frame</button>
    <button class="bigBtn ghost" onclick="frameCopy()">Yahi Frame Copy</button>
    <button class="bigBtn ghost" onclick="frameDelete()">Frame Delete</button>
    <button class="bigBtn" onclick="animationChalao()">Chalao / Roko</button>
    <button class="bigBtn ghost" onclick="animationDownload()">
      Video Download
    </button>
    <p style="font-size:12px;color:#9a9ac2">
      Halki wali drawing pichhla frame hai.
      Uske upar thoda badal ke banao, cartoon banega.
    </p>`);
  setTimeout(canvasShuru, 70);
  window.playAppMusic?.("animation");
};

function canvas(){ return document.getElementById("drawCanvas"); }
function ctx(){ return canvas().getContext("2d"); }

function canvasShuru(){
  const c = canvas();
  if(!c) return;
  if(!frames.length) frames = [null];
  frameDikhao();

  document.getElementById("drawColor").oninput =
    e => rang = e.target.value;
  document.getElementById("brushSize").oninput =
    e => brush = +e.target.value;

  const jagah = e => {
    const r = c.getBoundingClientRect();
    return {
      x:(e.clientX - r.left) * c.width / r.width,
      y:(e.clientY - r.top) * c.height / r.height
    };
  };

  c.onpointerdown = e => {
    drawing = true;
    c.setPointerCapture?.(e.pointerId);
    const p = jagah(e);
    const x = ctx();
    x.beginPath();
    x.moveTo(p.x, p.y);
    x.lineTo(p.x + .1, p.y + .1);
    x.strokeStyle = rang;
    x.lineWidth = brush;
    x.lineCap = "round";
    x.stroke();
  };

  c.onpointermove = e => {
    if(!drawing) return;
    const p = jagah(e);
    const x = ctx();
    x.strokeStyle = rang;
    x.lineWidth = brush;
    x.lineCap = "round";
    x.lineJoin = "round";
    x.lineTo(p.x, p.y);
    x.stroke();
  };

  c.onpointerup = () => {
    drawing = false;
    frameSave();
  };
  c.onpointercancel = () => {
    drawing = false;
    frameSave();
  };
}

function frameSave(){
  if(!canvas()) return;
  frames[frameNo] = canvas().toDataURL();
  frameLineDikhao();
}

function frameDikhao(){
  const c = canvas();
  if(!c) return;
  const x = ctx();
  x.fillStyle = "#0d0d1d";
  x.fillRect(0, 0, c.width, c.height);

  const abWala = () => {
    if(!frames[frameNo]) return;
    const img = new Image();
    img.onload = () => x.drawImage(img, 0, 0);
    img.src = frames[frameNo];
  };

  if(frames[frameNo - 1] && !chalRaha){
    const img = new Image();
    img.onload = () => {
      x.globalAlpha = .28;
      x.drawImage(img, 0, 0);
      x.globalAlpha = 1;
      abWala();
    };
    img.src = frames[frameNo - 1];
  }else{
    abWala();
  }
  frameLineDikhao();
}

function frameLineDikhao(){
  const box = document.getElementById("frameLine");
  if(!box) return;
  box.innerHTML = frames.map((f, i) => `
    <button onclick="frameChuno(${i})"
      style="flex:none;width:54px;height:42px;border-radius:12px;
      border:2px solid ${i === frameNo ? "#8b7cff" : "#33335c"};
      background:${i === frameNo ? "#2a2a66" : "#17172b"};
      color:#fff;font-weight:700">${i + 1}</button>`).join("");
}

window.frameChuno = i => {
  frameNo = i;
  frameDikhao();
};

window.nayaFrame = () => {
  frameSave();
  frames.splice(frameNo + 1, 0, null);
  frameNo++;
  frameDikhao();
};

window.frameCopy = () => {
  frameSave();
  frames.splice(frameNo + 1, 0, frames[frameNo]);
  frameNo++;
  frameDikhao();
};

window.frameDelete = () => {
  if(frames.length === 1)
    return alert("Ek frame toh rehne de bhai");
  frames.splice(frameNo, 1);
  frameNo = Math.max(0, frameNo - 1);
  frameDikhao();
};

window.mitao = () => {
  rang = "#0d0d1d";
  document.getElementById("drawColor").value = "#0d0d1d";
};

window.animationChalao = () => {
  if(chalRaha){
    chalRaha = false;
    clearInterval(playTimer);
    frameDikhao();
    return;
  }
  frameSave();
  chalRaha = true;
  let i = 0;
  playTimer = setInterval(() => {
    if(!canvas()){
      clearInterval(playTimer);
      chalRaha = false;
      return;
    }
    frameNo = i;
    frameDikhao();
    i = (i + 1) % frames.length;
  }, 160);
};

window.animationDownload = () => {
  frameSave();
  const c = canvas();
  if(!c.captureStream)
    return alert("Is browser me video download nahi hoga bhai");

  const stream = c.captureStream(30);
  const rec = new MediaRecorder(stream, { mimeType:"video/webm" });
  const tukde = [];
  rec.ondataavailable = e => tukde.push(e.data);
  rec.onstop = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(tukde, { type:"video/webm" }));
    a.download = "my-animation.webm";
    a.click();
  };

  rec.start();
  chalRaha = true;
  let i = 0;
  const timer = setInterval(() => {
    frameNo = i % frames.length;
    frameDikhao();
    i++;
    if(i >= frames.length * 3){
      clearInterval(timer);
      chalRaha = false;
      rec.stop();
    }
  }, 160);

  alert("Video ban raha hai bhai, ruk...");
};
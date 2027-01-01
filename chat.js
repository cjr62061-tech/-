import { BRAIN_URL } from "./brain-link.js";
const socket = io(BRAIN_URL, { transports: ["websocket", "polling"] });
window.socket = socket;
let meraNaam = "", pc = null, meraStream = null, dusraNaam = "";

function judJao(){
  if(window.myProfile?.banned) return alert("Bhai tu ban hai, chat nahi hogi");
  meraNaam = window.myProfile?.username ||
    document.getElementById("username").innerText.replace("@", "");
  if(!meraNaam || meraNaam === "Guest")
    meraNaam = "Guest_" + Math.floor(Math.random() * 9000 + 1000);
  socket.emit("join", {
    username: meraNaam,
    uid: window.currentUser?.uid || "",
    email: window.currentUser?.email || "",
    dp: window.myProfile?.dp || localStorage.getItem("myDP") || ""
  });
}
window.chatJudJao = judJao;

window.openTextChat = () => {
  judJao();
  kholoPanel("International Chat", `
    <div style="display:flex;align-items:center;gap:10px;padding:13px 15px;
      border-radius:19px;background:#14142a;border:1px solid #2b2b55">
      <span style="width:11px;height:11px;border-radius:50%;background:#35d07f;
        box-shadow:0 0 14px #35d07f;flex:none"></span>
      <b id="onlineGinti">Online 0</b>
      <span id="onlineBox" style="color:#9a9ac2;font-size:13px;
        overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></span>
    </div>
    <div id="chatBox" style="height:330px;overflow:auto;padding:8px 0"></div>
    <div style="display:flex;gap:8px;align-items:center">
      <input id="chatInput" placeholder="Sabko likho..." style="flex:1">
      <button class="bigBtn" style="width:auto;margin:6px 0;padding:14px 18px"
        onclick="chatBhejo()">Bhejo</button>
    </div>
    <p style="font-size:12px;color:#9a9ac2">
      Sirf username aur photo dikhegi. Email aur number nahi.
      150 message bas rahenge, har 16 minute me chat saaf.
    </p>`);
  document.getElementById("chatInput").onkeydown =
    e => { if(e.key === "Enter") chatBhejo(); };
  socket.emit("puraniChatDo");
  socket.emit("onlineDo");
};

window.chatBhejo = () => {
  if(window.myProfile?.muted) return alert("Bhai tu mute hai");
  const box = document.getElementById("chatInput");
  if(box.value.trim()) socket.emit("chatMsg", box.value);
  box.value = "";
};

function samay(time){
  const d = new Date(time || Date.now());
  let ghanta = d.getHours();
  const aadha = ghanta >= 12 ? "PM" : "AM";
  ghanta = ghanta % 12 || 12;
  return ghanta + ":" + String(d.getMinutes()).padStart(2, "0") + " " + aadha;
}

function messageDikhao(m){
  const box = document.getElementById("chatBox");
  if(!box) return;
  const mera = m.username === meraNaam;
  const line = document.createElement("div");
  line.style.cssText = "display:flex;gap:10px;margin:13px 0;" +
    (mera ? "flex-direction:row-reverse" : "");

  const photoDabba = document.createElement("div");
  photoDabba.style.cssText =
    "width:44px;height:44px;flex:none;border-radius:50%;padding:2px;" +
    "background:linear-gradient(135deg,#6d5cff,#00c2ff,#ff5ca8);" +
    "box-shadow:0 0 18px rgba(109,92,255,.65);cursor:pointer";
  photoDabba.onclick = () => window.profileKholo?.(m.username);
  if(m.dp){
    const photo = document.createElement("img");
    photo.src = m.dp;
    photo.draggable = false;
    photo.style.cssText = "width:100%;height:100%;border-radius:50%;" +
      "object-fit:cover;display:block;pointer-events:none";
    photoDabba.appendChild(photo);
  }else{
    photoDabba.innerHTML =
      `<div style="width:100%;height:100%;border-radius:50%;
        display:grid;place-items:center;background:#222233;
        font-weight:800">${(m.username || "?")[0].toUpperCase()}</div>`;
  }

  const dabba = document.createElement("div");
  dabba.style.cssText = "max-width:76%;padding:12px 15px;border-radius:20px;" +
    "line-height:1.55;word-break:break-word;" +
    (mera
      ? "background:linear-gradient(135deg,#6d5cff,#00a8ff);border-bottom-right-radius:7px"
      : "background:#14142a;border:1px solid #262652;border-bottom-left-radius:7px");

  const upar = document.createElement("div");
  upar.style.cssText =
    "display:flex;gap:10px;align-items:center;justify-content:space-between";
  const naam = document.createElement("b");
  naam.innerText = "@" + m.username;
  naam.style.cssText = "color:#b7adff;cursor:pointer;font-size:14px";
  naam.onclick = () => window.profileKholo?.(m.username);
  const time = document.createElement("small");
  time.innerText = samay(m.time);
  time.style.cssText = "color:#9a9ac2;font-size:11px;flex:none";
  upar.append(naam, time);

  const text = document.createElement("div");
  text.innerText = m.text;
  dabba.append(upar, text);
  line.append(photoDabba, dabba);
  box.appendChild(line);
  while(box.children.length > 150) box.firstChild.remove();
  box.scrollTop = box.scrollHeight;
}

socket.on("chatMsg", messageDikhao);
socket.on("puraniChat", list => {
  const box = document.getElementById("chatBox");
  if(box) box.innerHTML = "";
  list.slice(-150).forEach(messageDikhao);
});
socket.on("chatSaaf", () => {
  const box = document.getElementById("chatBox");
  if(box) box.innerHTML =
    `<p style="text-align:center;color:#9a9ac2">Chat saaf ho gayi, nayi baat shuru karo</p>`;
});
socket.on("systemMsg", t => {
  const box = document.getElementById("chatBox");
  if(!box) return;
  const p = document.createElement("p");
  p.style.cssText = "text-align:center;color:#9a9ac2;font-size:12px";
  p.innerText = t;
  box.appendChild(p);
});
socket.on("banHoGaya", () => alert("Bhai admin ne tujhe ban kar diya"));
socket.on("onlineList", list => {
  window.onlineUsers = list;
  const ginti = document.getElementById("onlineGinti");
  const box = document.getElementById("onlineBox");
  if(ginti) ginti.innerText = "Online " + list.length;
  if(box) box.innerText = list.map(u => "@" + u.username).join(", ");
  const vbox = document.getElementById("callList");
  if(vbox) vbox.innerHTML =
    list.filter(u => u.username !== meraNaam).map(u =>
      `<button class="bigBtn ghost" onclick="callKaro('${u.username}')">
         @${u.username} ko video call</button>`).join("") ||
    "<p>Abhi koi online nahi bhai, dusre phone se khol ke dekh</p>";
  window.adminListBadlo?.(list);
});

window.openVideoChat = () => {
  judJao();
  kholoPanel("Video Chat", `
    <video id="dusraVideo" autoplay playsinline
      style="width:100%;border-radius:22px;background:#000;min-height:240px"></video>
    <video id="meraVideo" autoplay muted playsinline
      style="width:116px;border-radius:16px;margin-top:8px;background:#000"></video>
    <div id="callList"></div>
    <button class="bigBtn danger" onclick="callBand()">Call Band Karo</button>`);
  socket.emit("onlineDo");
};
async function cameraChalu(){
  meraStream = await navigator.mediaDevices.getUserMedia({ video:true, audio:true });
  document.getElementById("meraVideo").srcObject = meraStream;
  pc = new RTCPeerConnection({ iceServers:[{ urls:"stun:stun.l.google.com:19302" }] });
  meraStream.getTracks().forEach(t => pc.addTrack(t, meraStream));
  pc.ontrack = e => document.getElementById("dusraVideo").srcObject = e.streams[0];
  pc.onicecandidate = e => {
    if(e.candidate) socket.emit("ice", { to:dusraNaam, candidate:e.candidate });
  };
}
window.callKaro = async naam => {
  try{
    dusraNaam = naam;
    await cameraChalu();
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    socket.emit("callUser", { to:naam, offer });
  }catch(e){ alert("Camera nahi khula bhai, permission de"); }
};
socket.on("incomingCall", async ({ from, offer }) => {
  if(!confirm("@" + from + " video call kar raha hai, uthau?")) return;
  dusraNaam = from;
  openVideoChat();
  await new Promise(r => setTimeout(r, 250));
  await cameraChalu();
  await pc.setRemoteDescription(offer);
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  socket.emit("answerCall", { to:from, answer });
});
socket.on("callAnswered", async ({ answer }) => {
  try{ await pc?.setRemoteDescription(answer); }catch(e){}
});
socket.on("ice", async ({ candidate }) => {
  try{ await pc?.addIceCandidate(candidate); }catch(e){}
});
window.callBand = () => {
  pc?.close(); pc = null;
  meraStream?.getTracks().forEach(t => t.stop());
  meraStream = null;
};
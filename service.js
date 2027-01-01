const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const app = express(); 
app.use(cors());
app.use(express.json({ limit:"10mb" }));
const server = http.createServer(app);
const io = new Server(server, { cors:{ origin:"*" } });
const HF_TOKEN = process.env.HF_TOKEN;
const ADMIN_EMAIL = "cjr62061@gmail.com";
const MODELS = [
  "meta-llama/Llama-3.1-8B-Instruct",
  "mistralai/Mistral-7B-Instruct-v0.3",
  "Qwen/Qwen2.5-7B-Instruct"
];
const SYSTEM =
  "Tu Hamara AI hai, dost jaisa. User jis bhasha me bole usi me jawab de. " +
  "Hindi bole toh asaan Roman Hindi. Chhota aur saaf jawab de. Emoji mat use kar.";

app.get("/", (req, res) => res.send("Hamara AI Brain chalu hai"));

async function huggingFace(message, chunaModel){
  if(!HF_TOKEN) throw new Error("HF_TOKEN nahi hai");
  const list = chunaModel && chunaModel !== "auto"
    ? [chunaModel, ...MODELS.filter(m => m !== chunaModel)] : MODELS;
  for(const model of list){
    try{
      const r = await fetch("https://router.huggingface.co/v1/chat/completions", {
        method:"POST",
        headers:{ "Authorization":"Bearer " + HF_TOKEN,
          "Content-Type":"application/json" },
        body:JSON.stringify({ model, max_tokens:700, messages:[
          { role:"system", content:SYSTEM },
          { role:"user", content:message }
        ]})
      });
      if(!r.ok) continue;
      const data = await r.json();
      const jawab = data.choices?.[0]?.message?.content;
      if(jawab) return jawab;
    }catch(e){}
  }
  throw new Error("Hugging Face band hai");
}

async function dusraBrain(message){
  const puchho = encodeURIComponent(SYSTEM + "\n\nUser: " + message);
  const r = await fetch("https://text.pollinations.ai/" + puchho);
  if(!r.ok) throw new Error("Dusra brain bhi band hai");
  const jawab = (await r.text()).trim();
  if(!jawab) throw new Error("Dusra brain khaali hai");
  return jawab;
}

async function brainSePuchho(message, chunaModel){
  try{ return await huggingFace(message, chunaModel); }
  catch(e){ return await dusraBrain(message); }
}

app.post("/api/chat", async (req, res) => {
  try{
    res.json({ reply: await brainSePuchho(req.body.message || "", req.body.model) });
  }catch(e){
    res.status(503).json({ reply:"Brain thaka hai bhai, ek minute ruk" });
  }
});
app.post("/api/image", (req, res) => {
  const prompt = encodeURIComponent(req.body.prompt || "cute panda");
  res.json({ image:"https://image.pollinations.ai/prompt/" + prompt +
    "?width=1024&height=1024&nologo=true&seed=" + Date.now() });
});
app.post("/api/video", (req, res) =>
  res.status(503).json({ error:"Video brain line me hai" }));

let messages = [], online = new Map();
let banList = new Set(), muteList = new Set();
let safaiTime = Date.now() + 16 * 60 * 1000;
let fightLine = null;
const onlineList = () => [...online.values()];
const adminHai = email => String(email || "").toLowerCase() === ADMIN_EMAIL;
function countBhejo(){
  io.emit("chatCount", { count:messages.length,
    bachaSecond:Math.max(0, Math.floor((safaiTime - Date.now()) / 1000)) });
}
setInterval(() => {
  messages = [];
  safaiTime = Date.now() + 16 * 60 * 1000;
  io.emit("chatSaaf");
  countBhejo();
}, 16 * 60 * 1000);

io.on("connection", socket => {
  const dhundho = username => {
    for(const [id, u] of online) if(u.username === username) return id;
    return null;
  };
  socket.on("join", ({ username, uid, email, dp }) => {
    if(banList.has(uid) || banList.has(username)){
      socket.emit("banHoGaya"); return;
    }
    socket.username = username;
    socket.uid = uid;
    socket.email = String(email || "").toLowerCase();
    online.set(socket.id, { username, uid, dp: dp || "" });
    io.emit("onlineList", onlineList());
    socket.broadcast.emit("systemMsg", "@" + username + " aa gaya");
    countBhejo();
  });
  socket.on("puraniChatDo", () => socket.emit("puraniChat", messages.slice(-150)));
  socket.on("onlineDo", () => socket.emit("onlineList", onlineList()));
  socket.on("adminChatCount", countBhejo);

  socket.on("chatMsg", text => {
    if(!socket.username) return;
    if(banList.has(socket.uid) || banList.has(socket.username)) return;
    if(muteList.has(socket.uid) || muteList.has(socket.username)) return;
    const saaf = String(text).slice(0, 500).trim();
    if(!saaf) return;
    const msg = {
      username: socket.username,
      dp: online.get(socket.id)?.dp || "",
      text: saaf,
      time: Date.now()
    };
    messages.push(msg);
    while(messages.length > 150) messages.shift();
    io.emit("chatMsg", msg);
    countBhejo();
  });

  socket.on("adminChatSaaf", ({ email } = {}) => {
    if(!adminHai(email) && !adminHai(socket.email)) return;
    messages = [];
    safaiTime = Date.now() + 16 * 60 * 1000;
    io.emit("chatSaaf");
    countBhejo();
  });
  socket.on("adminBan", ({ uid, username, ban, email } = {}) => {
    if(!adminHai(email) && !adminHai(socket.email)) return;
    if(ban){ banList.add(uid); banList.add(username); }
    else{ banList.delete(uid); banList.delete(username); }
    for(const [id, u] of online){
      if(ban && (u.uid === uid || u.username === username)){
        io.to(id).emit("banHoGaya");
        io.sockets.sockets.get(id)?.disconnect(true);
      }
    }
  });
  socket.on("adminMute", ({ uid, username, mute, email } = {}) => {
    if(!adminHai(email) && !adminHai(socket.email)) return;
    if(mute){ muteList.add(uid); muteList.add(username); }
    else{ muteList.delete(uid); muteList.delete(username); }
  });
  socket.on("adminGhoshna", ({ text, email } = {}) => {
    if(!adminHai(email) && !adminHai(socket.email)) return;
    io.emit("ghoshna", String(text).slice(0, 300));
  });

  socket.on("privateMsg", ({ to, text }) => {
    if(!socket.username || muteList.has(socket.uid)) return;
    const saaf = String(text).slice(0, 500).trim();
    if(!saaf) return;
    let mila = false;
    for(const [id, u] of online){
      if(u.username === to){
        io.to(id).emit("privateMsg",
          { from:socket.username, text:saaf, time:Date.now() });
        mila = true;
      }
    }
    socket.emit("privateGaya", { to, text:saaf, mila });
  });

  socket.on("callUser", ({ to, offer }) => {
    const id = dhundho(to);
    if(id) io.to(id).emit("incomingCall", { from:socket.username, offer });
  });
  socket.on("answerCall", ({ to, answer }) => {
    const id = dhundho(to);
    if(id) io.to(id).emit("callAnswered", { answer });
  });
  socket.on("ice", ({ to, candidate }) => {
    const id = dhundho(to);
    if(id) io.to(id).emit("ice", { candidate });
  });

  socket.on("fightDhundo", mera => {
    socket.meraJaanwar = mera;
    if(fightLine && fightLine.id !== socket.id && fightLine.connected){
      const dusra = fightLine;
      fightLine = null;
      socket.dushman = dusra.id;
      dusra.dushman = socket.id;
      socket.emit("fightMila", { naam:dusra.username, jaanwar:dusra.meraJaanwar });
      dusra.emit("fightMila", { naam:socket.username, jaanwar:mera });
    }else fightLine = socket;
  });
  socket.on("fightVaar", vaar => {
    if(socket.dushman) io.to(socket.dushman).emit("dushmanVaar", vaar);
  });
  socket.on("fightChodo", () => {
    if(fightLine?.id === socket.id) fightLine = null;
    if(socket.dushman) io.to(socket.dushman).emit("dushmanBhaga");
    socket.dushman = null;
  });

  socket.on("bossBulao", ({ dost }) => {
    const id = dhundho(dost);
    if(!id) return;
    socket.bossSaathi = id;
    const dusra = io.sockets.sockets.get(id);
    if(dusra) dusra.bossSaathi = socket.id;
    io.to(id).emit("bossBulawa", { naam:socket.username });
  });
  socket.on("bossHaan", () => {
    const boss = { naam:"Mega Dragon", jaan:400, power:28 };
    socket.emit("bossShuru", boss);
    if(socket.bossSaathi) io.to(socket.bossSaathi).emit("bossShuru", boss);
  });
  socket.on("bossVaar", vaar => {
    if(socket.bossSaathi)
      io.to(socket.bossSaathi).emit("saathiVaar", { naam:socket.username, vaar });
  });
  socket.on("bossMara", () => {
    if(socket.bossSaathi) io.to(socket.bossSaathi).emit("bossJeet");
  });

  socket.on("cozyJoin", ({ ghar }) => {
    socket.cozyGhar = ghar;
    socket.join("cozy-" + ghar);
    socket.to("cozy-" + ghar).emit("cozyAaya", { naam:socket.username, x:2, z:1 });
    socket.emit("cozyChat", { naam:"System", text:ghar + " ke ghar me aa gaya" });
  });
  socket.on("cozyMove", ({ x, z, ghumav, haal }) => {
    if(!socket.cozyGhar) return;
    socket.to("cozy-" + socket.cozyGhar)
      .emit("cozyMove", { naam:socket.username, x, z, ghumav, haal });
  });
  socket.on("cozyChat", text => {
    if(!socket.cozyGhar || !socket.username || muteList.has(socket.uid)) return;
    io.to("cozy-" + socket.cozyGhar).emit("cozyChat",
      { naam:socket.username, text:String(text).slice(0, 200) });
  });
  socket.on("cozyChodo", () => {
    if(!socket.cozyGhar) return;
    socket.to("cozy-" + socket.cozyGhar).emit("cozyGaya", socket.username);
    socket.leave("cozy-" + socket.cozyGhar);
    socket.cozyGhar = null;
  });

  socket.on("disconnect", () => {
    if(fightLine?.id === socket.id) fightLine = null;
    if(socket.dushman) io.to(socket.dushman).emit("dushmanBhaga");
    if(socket.cozyGhar)
      socket.to("cozy-" + socket.cozyGhar).emit("cozyGaya", socket.username);
    online.delete(socket.id);
    io.emit("onlineList", onlineList());
  });
});
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("Brain chalu, port " + PORT));
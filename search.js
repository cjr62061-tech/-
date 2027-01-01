import { askAI } from "./brain-link.js";
let history=JSON.parse(localStorage.getItem("searchHistory")||"null")||[
 {sawal:"Aaj ka mausam Delhi me",kism:"Mausam",samay:"Aaj"},
 {sawal:"UPI se paise kaise bhejen",kism:"Jaankari",samay:"Kal"},
 {sawal:"Best smartphone under 15000",kism:"Tech",samay:"Kal"}];
let community=JSON.parse(localStorage.getItem("searchCommunity")||"null")||[
 {naam:"Rahul Sharma",kism:"Padhai",pasand:248,pasandKiya:false,samay:"2 ghante pehle",
  sawal:"Bharat ki rajdhani pehle kahan thi?",jawab:"1911 se pehle Kolkata thi, phir Delhi bani.",
  comment:[["Priya","Ye toh naya pata chala"]]},
 {naam:"Priya Verma",kism:"Tech",pasand:156,pasandKiya:false,samay:"5 ghante pehle",
  sawal:"Phone ki battery jaldi kyun khatm hoti hai?",jawab:"Zyada brightness aur background app sabse badi wajah hai.",comment:[]}];
let sawal="Bharat ki rajdhani kahan hai?";
let jawab="Bharat ki rajdhani New Delhi hai.\nYaha Sansad Bhavan hai.\n1911 me Kolkata se rajdhani Delhi aayi thi.";
let kism="Sab",khula=0,safe=true;
const save=()=>{localStorage.setItem("searchHistory",JSON.stringify(history));
localStorage.setItem("searchCommunity",JSON.stringify(community))};
function historyCard(x,i){return `<div style="display:flex;gap:13px;align-items:center;padding:15px;margin:10px 0;border-radius:18px;background:#12122a;border:1px solid #155e75">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:25px;background:#0c4a6e">🕐</span>
<div style="flex:1" onclick="khojo('${x.sawal.replaceAll("'","")}')"><b>${x.sawal}</b><br>
<span style="padding:4px 10px;border-radius:8px;background:#0c4a6e;font-size:12px">${x.kism}</span>
<span style="color:#9a9ac2;font-size:13px"> ${x.samay}</span></div>
<button onclick="history.splice(${i},1);save();searchFooter('Meri')" style="background:none;border:none;color:#fff;font-size:20px">✕</button></div>`}
window.openSearch=()=>{kholoPanel("Search AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#0f766e,#155e75)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">🔍</span>
<div><b style="font-size:27px">Search AI Panda</b><span style="display:block;font-size:14px">Socho, puchho, jaano</span></div>
<span style="font-size:46px;margin-left:auto">🐼🔍</span></div>
<div id="searchBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Khojo","🔍"],["Jawab","💬"],["Meri","👤"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="sefoot-${n}" onclick="searchFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);searchFooter("Home")};
window.searchFooter=n=>{
["Home","Khojo","Jawab","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("sefoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#0d9488,#155e75)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("searchBeech");
if(n==="Home")box.innerHTML=`<div style="display:flex;gap:9px">
<input id="homeKhoj" placeholder="Kuch bhi khojo..." style="flex:1"
onkeydown="if(event.key==='Enter')khojo(this.value)">
<button onclick="awaazKhoj()" style="width:54px;height:54px;border-radius:50%;border:none;background:#312e81;font-size:24px">🎤</button>
<button onclick="khojo(document.getElementById('homeKhoj').value)" style="width:58px;height:58px;border-radius:50%;border:none;background:#14b8a6;font-size:25px">🔍</button></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:13px">
${[["📷","Tasveer"],["🎤","Awaaz"],["✦","AI Se"],["🌐","Web"]].map(([i,t])=>`
<button onclick="searchFooter('Khojo')" style="padding:14px 4px;border-radius:16px;color:#fff;background:#12122a;border:1px solid #155e75">${i} ${t}</button>`).join("")}</div>
<b style="display:block;font-size:22px;margin:19px 0 11px">🔥 Trending Khoj</b>
<div style="display:flex;gap:8px;flex-wrap:wrap">
${["IPL Live Score","Sone ka bhav","Weather Today","UPSC Result","Petrol Price"].map(t=>`
<button onclick="khojo('${t}')" style="padding:13px 17px;border-radius:15px;background:#17172b;border:1px solid #155e75;color:#fff">${t} ↗</button>`).join("")}</div>
<b style="display:block;font-size:21px;margin:19px 0 6px">🕐 Haal Ki Khoj</b>
${history.slice(0,4).map(historyCard).join("")}
<div style="padding:19px;border-radius:21px;background:linear-gradient(145deg,#312e81,#0c4a6e)">
<b style="font-size:24px">AI se turant jawab pao</b>
<p>Koi bhi sawal puchho, Panda jawab dega</p>
<button onclick="searchFooter('Khojo')" style="padding:12px 19px;border-radius:999px;border:none;background:#14b8a6;font-weight:bold">Abhi Puchho →</button></div>`;
if(n==="Khojo")box.innerHTML=`<b style="font-size:25px">🔍 Khojo</b>
<div style="display:flex;gap:9px;margin-top:14px">
<input id="khojIn" placeholder="Kuch bhi khojo..." style="flex:1"
onkeydown="if(event.key==='Enter')khojo(this.value)">
<button onclick="awaazKhoj()" style="width:54px;height:54px;border-radius:50%;border:none;background:#312e81;font-size:24px">🎤</button>
<button onclick="khojo(document.getElementById('khojIn').value)" style="width:58px;height:58px;border-radius:50%;border:none;background:#14b8a6;font-size:25px">🔍</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Photo","Video","Khabar"].map(t=>`<button style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #155e75;background:${t==="Sab"?"#0d9488":"#17172b"};white-space:nowrap">${t}</button>`).join("")}</div>
<b style="display:block;margin-bottom:6px">Sujhaav</b>
${["Aaj ka mausam","Sone ka bhav aaj","English kaise seekhen","UPI se paise kaise bhejen"].map(t=>`
<div onclick="khojo('${t}')" style="display:flex;gap:12px;align-items:center;padding:15px;margin:9px 0;border-radius:17px;background:#12122a;border:1px solid #155e75;cursor:pointer">
<span>🔍</span><b style="flex:1">${t}</b><span>↗</span></div>`).join("")}`;
if(n==="Jawab")box.innerHTML=`<div style="padding:19px;border-radius:21px;background:#12122a;border:1px solid #155e75">
<span style="color:#5eead4">Sawal</span><h2 style="line-height:1.5">${sawal}</h2></div>
<div style="padding:19px;border-radius:21px;background:linear-gradient(160deg,#134e4a,#11112b);border:1px solid #0d9488;margin-top:13px">
<b style="color:#5eead4">✦ AI Jawab</b>
<p style="font-size:19px;line-height:1.85;white-space:pre-wrap">${jawab}</p></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:13px">
<button class="bigBtn" onclick="jawabSuno()">🔊 Suno</button>
<button class="bigBtn ghost" onclick="jawabCopy()">Copy</button>
<button class="bigBtn ghost" onclick="aurBatao()">Aur Batao</button>
<button class="bigBtn ghost" onclick="communityDaalo()">Community</button></div>
<button class="bigBtn ghost" style="margin-top:11px"
onclick="window.open('https://www.google.com/search?q='+encodeURIComponent(sawal),'_blank')">
🌐 Web Par Dekho</button>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:24px">Meri Khoj</b>
<div style="display:flex;justify-content:space-between;align-items:center;margin-top:13px">
<b>🕐 Khoj Itihaas</b>
<button onclick="history=[];save();searchFooter('Meri')" style="background:none;border:none;color:#f87171">Sab Saaf Karo</button></div>
${history.map(historyCard).join("")||"<p>Koi khoj nahi hai</p>"}
<div style="padding:17px;border-radius:20px;background:#312e81;margin-top:14px">
🛡️ <b>Aapki khoj surakshit hai</b>
<p style="color:#c7d2fe;margin:5px 0">Itihaas sirf aapke phone me rehta hai</p></div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Sawal puchho, jawab pao</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="sawalDaalo()">+ Apna Sawal Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Padhai","Tech"].map(t=>`<button onclick="kism='${t}';searchFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #155e75;white-space:nowrap;background:${kism===t?"#d97706":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:16px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #155e75">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Mera Sawal</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#0c4a6e">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam}</b><br><span style="color:#9a9ac2;font-size:13px">${x.kism} · ${x.samay}</span></div></div>
<h3 style="line-height:1.5">${x.sawal}</h3>
<div style="padding:15px;border-radius:16px;background:#134e4a"><b style="color:#5eead4">✦ Jawab</b>
<p style="line-height:1.65">${x.jawab}</p></div>
<div style="display:flex;gap:17px;align-items:center;margin-top:13px">
<button onclick="searchPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};searchFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="searchBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #155e75">
<span style="font-size:58px">🐼🔍</span><div><b style="font-size:22px">Panda</b><br>
<span style="color:#9a9ac2">Free Plan · ${history.length} khoj</span></div></div>
<button onclick="safe=!safe;searchFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:12px 0;border-radius:20px;background:#12122a;border:1px solid #155e75;color:#fff;font-size:18px">
<b>🛡️ Safe Search</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${safe?"#0d9488":"#334155"}">${safe?"●—":"—●"}</span></button>
${[["🌐 Bhasha: Hindi","alert('Bhasha baad me')"],["⚙️ Setting","alert('Setting baad me')"],
["🔥 Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}`};
window.khojo=async baat=>{baat=(baat||"").trim();if(!baat)return alert("Kuch likho brother");
sawal=baat;jawab="Jawab aa raha hai brother...";
history.unshift({sawal:baat,kism:"Jaankari",samay:"Abhi"});save();
searchFooter("Jawab");
try{jawab=await askAI("Is sawal ka jawab asaan Hindi me point me do: "+baat)}
catch(e){jawab="Brain se baat nahi hui brother, Web Par Dekho dabao."}
searchFooter("Jawab")};
window.aurBatao=async()=>{try{jawab+="\n\n"+await askAI("Is par aur batao: "+sawal)}
catch(e){}searchFooter("Jawab")};
window.awaazKhoj=()=>{const P=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!P)return alert("Awaaz pehchan nahi hai");
const s=new P();s.lang="hi-IN";
s.onresult=e=>khojo(e.results[0][0].transcript);s.start();alert("Bolo brother")};
window.jawabSuno=()=>{speechSynthesis.cancel();
const b=new SpeechSynthesisUtterance(jawab);b.lang="hi-IN";speechSynthesis.speak(b)};
window.jawabCopy=async()=>{await navigator.clipboard?.writeText(jawab);alert("Copy ho gaya")};
window.communityDaalo=()=>{community.unshift({naam:"Tum",kism:"Padhai",pasand:0,pasandKiya:false,
samay:"Abhi abhi",sawal,jawab,comment:[]});save();kism="Sab";khula=0;searchFooter("Community")};
window.sawalDaalo=()=>{const s=prompt("Apna sawal likho brother");if(!s)return;khojo(s)};
window.searchPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;
x.pasand+=x.pasandKiya?1:-1;save();searchFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="sec-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="searchComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#0d9488">➤</button></div></div>`}
window.searchComment=i=>{const v=document.getElementById("sec-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;searchFooter("Community")};
window.searchBaanto=async()=>{if(navigator.share)navigator.share({title:"Search AI",text:sawal});
else{await navigator.clipboard?.writeText(sawal);alert("Copy ho gaya")}};
window.stopSearch=()=>speechSynthesis.cancel();
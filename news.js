import { askAI } from "./brain-link.js";
let khabrein=JSON.parse(localStorage.getItem("khabrein")||"null")||[
 {kism:"Desh",icon:"🇮🇳🏛️",rang:"#1e3a8a",samay:"12 min pehle",save:false,
  headline:"Delhi me jhamaajham barish, jagah jagah jalbharaav",
  baat:"Mausam vibhag ne 3 din ka barish alert jaari kiya. Logo se savdhani baratne ki apeel."},
 {kism:"Khel",icon:"🏏🏆",rang:"#14532d",samay:"1 ghanta pehle",save:true,
  headline:"Bharat ne England ko 6 wicket se haraya",
  baat:"Shandaar shatak ke saath Bharat ne match apne naam kiya."},
 {kism:"Film",icon:"🎬🍿",rang:"#831843",samay:"2 ghante pehle",save:false,
  headline:"Nayi film ka trailer release, crore views paar",
  baat:"Trailer ko logo ne khoob pasand kiya, film jald aayegi."},
 {kism:"Tech",icon:"📱🤖",rang:"#155e75",samay:"3 ghante pehle",save:false,
  headline:"AI se badlega smartphone ka bhavishya",
  baat:"Naye phone me AI feature sabse badi baat hogi."}];
let community=JSON.parse(localStorage.getItem("khabarCommunity")||"null")||[
 {naam:"Rahul Sharma",sheher:"Jabalpur",kism:"Desh",icon:"🌧️",rang:"#1e3a8a",pasand:248,pasandKiya:false,samay:"2 ghante pehle",
  headline:"Jabalpur me tez barish, nadi ka paani badha",baat:"Kal raat se barish ho rahi hai, logo ko savdhani baratni chahiye.",comment:[["Priya","Idhar bhi baadal hai"]]},
 {naam:"Priya Verma",sheher:"Indore",kism:"Khel",icon:"🏏",rang:"#14532d",pasand:156,pasandKiya:false,samay:"5 ghante pehle",
  headline:"Hamare school ne cricket match jeeta",baat:"Aakhri over me chhakka lagakar jeet mili.",comment:[]}];
let kism="Sab",khula=0,alertOn=true;
const saveK=()=>localStorage.setItem("khabrein",JSON.stringify(khabrein));
const saveC=()=>localStorage.setItem("khabarCommunity",JSON.stringify(community));
function card(x,i){return `<div style="display:flex;gap:13px;padding:13px;margin:11px 0;border-radius:20px;background:#12122a;border:1px solid #33335c">
<div style="width:34%;height:115px;border-radius:15px;display:grid;place-items:center;font-size:54px;background:radial-gradient(circle,#7c3aed,${x.rang})">${x.icon}</div>
<div style="flex:1"><span style="padding:5px 11px;border-radius:9px;background:#312e81;font-size:12px">${x.kism}</span>
<b style="display:block;margin-top:8px;line-height:1.45">${x.headline}</b>
<span style="color:#9a9ac2;font-size:13px">🕐 ${x.samay}</span>
<div style="display:flex;gap:8px;margin-top:9px">
<button class="bigBtn" style="padding:10px" onclick="khabarPadho(${i})">Padho</button>
<button class="bigBtn ghost" style="padding:10px" onclick="khabarSave(${i})">${x.save?"🔖 Saved":"Save"}</button>
</div></div></div>`}
window.openNews=()=>{kholoPanel("Khabar AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#991b1b,#7f1d1d)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:32px;background:#dc2626;font-weight:bold">K</span>
<div><b style="font-size:27px">Khabar <span style="color:#f87171">AI</span></b>
<span style="display:block;font-size:14px">Sahi khabar, sabse tez</span></div>
<span style="font-size:46px;margin-left:auto">🐼🎤</span></div>
<div id="khabarBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Taaza","📰"],["Khel","🏆"],["Meri","🔖"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="nfoot-${n}" onclick="newsFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);newsFooter("Home")};
window.newsFooter=n=>{
["Home","Taaza","Khel","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("nfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#dc2626,#991b1b)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("khabarBeech");
if(n==="Home")box.innerHTML=`<div style="padding:19px;border-radius:22px;background:linear-gradient(145deg,#dc2626,#7f1d1d)">
<b>⚡ BREAKING NEWS</b><p style="line-height:1.6">${khabrein[0].headline} · ${khabrein[1].headline}</p></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Desh","Khel","Film","Tech"].map(t=>`<button onclick="kism='${t}';newsFooter('Taaza')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7f1d1d;white-space:nowrap;background:${kism===t?"#dc2626":"#17172b"}">${t}</button>`).join("")}</div>
<div style="position:relative;height:255px;border-radius:22px;display:grid;place-items:center;font-size:104px;background:radial-gradient(circle,#7c3aed,${khabrein[0].rang})">
${khabrein[0].icon}<span style="position:absolute;top:13px;left:13px;padding:8px 14px;border-radius:999px;background:#dc2626;font-size:14px;font-weight:bold">⚡ Badi Khabar</span>
<b style="position:absolute;left:16px;right:16px;bottom:16px;font-size:25px;line-height:1.4;text-shadow:0 3px 10px #000">${khabrein[0].headline}</b></div>
<b style="display:block;font-size:21px;margin:18px 0 6px">Taaza Khabrein</b>
${khabrein.map(card).join("")}
<div style="display:flex;gap:9px;margin-top:13px"><input id="khabarSawal" placeholder="Khabar AI se puchho..." style="flex:1">
<button onclick="khabarPuchho()" style="width:56px;height:56px;border-radius:50%;border:none;color:#fff;font-size:22px;background:#dc2626">➤</button></div>
<div id="khabarJawab"></div>`;
if(n==="Taaza"){const list=khabrein.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<b style="font-size:23px">Taaza Khabrein</b>
<div style="display:flex;gap:8px;overflow:auto;margin:14px 0">
${["Sab","Desh","Khel","Film","Tech"].map(t=>`<button onclick="kism='${t}';newsFooter('Taaza')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7f1d1d;white-space:nowrap;background:${kism===t?"#dc2626":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>card(x,x.asli)).join("")}
<button class="bigBtn gold" onclick="nayiKhabar()">✦ AI Se Taaza Khabar Lao</button>`}
if(n==="Khel")box.innerHTML=`<div style="padding:20px;border-radius:23px;background:linear-gradient(145deg,#14532d,#1e3a8a)">
<span style="padding:7px 13px;border-radius:999px;background:#dc2626;font-weight:bold">● LIVE</span>
<div style="display:flex;justify-content:space-between;align-items:center;margin-top:15px">
<div><b style="font-size:25px">🇮🇳 IND</b><b style="display:block;font-size:44px">287/4</b><span>42.3 Over</span></div>
<b>VS</b>
<div style="text-align:right"><b style="font-size:25px">AUS 🇦🇺</b><b style="display:block;font-size:44px">286/8</b><span>50 Over</span></div></div>
<p style="color:#86efac">IND ko 12 run chahiye 45 ball me</p></div>
<b style="display:block;font-size:21px;margin:18px 0 6px">Khel Khabrein</b>
${khabrein.filter(x=>x.kism==="Khel").map(x=>card(x,khabrein.indexOf(x))).join("")}
<button class="bigBtn" onclick="scorePuchho()">🏆 Score Puchho</button><div id="scoreBox"></div>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:23px">Meri Khabar</b>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:14px">
<div style="padding:18px;border-radius:20px;background:#1e3a8a">🔖<b style="display:block;margin-top:9px">Save Ki Khabar</b>${khabrein.filter(x=>x.save).length} khabar</div>
<div style="padding:18px;border-radius:20px;background:#312e81">🕐<b style="display:block;margin-top:9px">Padhne Ka Itihaas</b>Aaj ${khabrein.length} khabar</div></div>
<b style="display:block;font-size:20px;margin:18px 0 6px">Save Ki Gayi</b>
${khabrein.map((x,i)=>({x,i})).filter(({x})=>x.save).map(({x,i})=>card(x,i)).join("")||"<p>Koi khabar save nahi</p>"}`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Apne ilaake ki khabar batao</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="khabarDaalo()">+ Apni Khabar Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Desh","Khel"].map(t=>`<button onclick="kism='${t}';newsFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7f1d1d;white-space:nowrap;background:${kism===t?"#dc2626":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #33335c">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Meri Khabar</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#7f1d1d">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam}</b><br><span style="color:#9a9ac2;font-size:13px">📍 ${x.sheher} · ${x.samay}</span></div></div>
<div style="height:210px;border-radius:18px;display:grid;place-items:center;font-size:92px;margin-top:12px;background:radial-gradient(circle,#7c3aed,${x.rang})">${x.icon}</div>
<h3>${x.headline}</h3><p style="color:#b9b9d6;line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="khabarPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};newsFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="khabarBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">🐼🎤</span><div><b style="font-size:21px">Khiladi</b><br>
<span style="color:#9a9ac2">${khabrein.filter(x=>x.save).length} khabar save ki</span></div></div>
<button onclick="alertOn=!alertOn;newsFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:12px 0;border-radius:20px;background:#12122a;border:1px solid #33335c;color:#fff;font-size:18px">
<b>🔔 Breaking Alert</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${alertOn?"#dc2626":"#334155"}">${alertOn?"●—":"—●"}</span></button>
${[["Mera Sheher: Jabalpur","alert('Sheher Mausam app me badlo')"],["Khabar Suno","khabarSuno()"],
["Community Dekho","newsFooter('Community')"],["Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}`};
window.khabarPadho=i=>alert(khabrein[i].headline+"\n\n"+khabrein[i].baat);
window.khabarSave=i=>{khabrein[i].save=!khabrein[i].save;saveK();newsFooter("Taaza")};
window.nayiKhabar=async()=>{let j;try{j=await askAI("Aaj ki 1 badi khabar Hindi me do, pehli line headline dusri line baat. Dhyaan rahe ye andaaz hai, pakki khabar mat bano")}
catch(e){j="Aaj ki badi khabar\nDesh me aaj kai bade faisle hue."}
const l=j.split("\n").filter(Boolean);
khabrein.unshift({kism:"Desh",icon:"📰",rang:"#1e3a8a",samay:"Abhi",save:false,headline:l[0],baat:l.slice(1).join(" ")});
saveK();newsFooter("Taaza")};
window.khabarPuchho=async()=>{const s=document.getElementById("khabarSawal").value.trim();if(!s)return;
const box=document.getElementById("khabarJawab");box.innerHTML="<p>Jawab aa raha hai...</p>";
try{const j=await askAI("Is khabar sawal ka jawab Hindi me do: "+s);
box.innerHTML=`<p style="line-height:1.75">${j}</p>`}catch(e){box.innerHTML="<p>Brain se baat nahi hui</p>"}};
window.scorePuchho=async()=>{const box=document.getElementById("scoreBox");
box.innerHTML="<p>Score aa raha hai...</p>";
try{const j=await askAI("Cricket ka haal Hindi me batao");box.innerHTML=`<p style="line-height:1.75">${j}</p>`}
catch(e){box.innerHTML="<p>Score nahi aaya brother</p>"}};
window.khabarSuno=()=>{speechSynthesis.cancel();
khabrein.slice(0,3).forEach(x=>{const b=new SpeechSynthesisUtterance(x.headline+". "+x.baat);
b.lang="hi-IN";speechSynthesis.speak(b)})};
window.khabarDaalo=()=>{const h=prompt("Apni khabar ki headline likho brother");if(!h)return;
community.unshift({naam:"Tum",sheher:"Jabalpur",kism:"Desh",icon:"📰",rang:"#1e3a8a",pasand:0,pasandKiya:false,
samay:"Abhi abhi",headline:h,baat:"Meri bheji khabar",comment:[]});
saveC();kism="Sab";khula=0;newsFooter("Community")};
window.khabarPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;saveC();newsFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="nc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="khabarComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#dc2626">➤</button></div></div>`}
window.khabarComment=i=>{const v=document.getElementById("nc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);saveC();khula=i;newsFooter("Community")};
window.khabarBaanto=async()=>{if(navigator.share)navigator.share({title:"Khabar AI",text:khabrein[0].headline});
else{await navigator.clipboard?.writeText(khabrein[0].headline);alert("Copy ho gaya")}};
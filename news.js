import { askAI } from "./brain-link.js";
const QUERY={
 Home:'(India OR world) (breaking OR major OR discovery)',
 Science:'(space OR "black hole" OR planet OR NASA OR ISRO OR discovery OR scientist)',
 Tech:'(artificial intelligence OR smartphone OR robot OR technology OR chip)',
 Itihaas:'(archaeology OR ancient OR excavation OR "lost city" OR fossil OR history discovery)',
 Crime:'India (police OR crime OR arrested OR fraud OR cyber crime)',
 Desh:'India (government OR Delhi OR election OR court)'};
let cache={},abhiKism="Home",alertOn=true;
let saveKhabar=JSON.parse(localStorage.getItem("saveKhabar")||"[]");
let community=JSON.parse(localStorage.getItem("khabarCommunity2")||"null")||[
 {naam:"Rahul Sharma",jagah:"Jabalpur",pasand:248,pasandKiya:false,samay:"2 ghante pehle",
  sir:"Jabalpur me tez barish, nadi ka paani badha",baat:"Kal raat se barish ho rahi hai.",comment:[["Priya","Idhar bhi baadal hai"]]}];
let khula=0;
const save=()=>{localStorage.setItem("saveKhabar",JSON.stringify(saveKhabar));
localStorage.setItem("khabarCommunity2",JSON.stringify(community))};
const saaf=t=>(t||"").replace(/[<>&"]/g,"");
async function khabarLao(kism){
 if(cache[kism])return cache[kism];
 const url="https://api.gdeltproject.org/api/v2/doc/doc?query="+
  encodeURIComponent(QUERY[kism])+
  "&mode=ArtList&maxrecords=25&format=json&sort=DateDesc&timespan=3d";
 try{
  const r=await fetch(url);const data=await r.json();
  const list=(data.articles||[]).filter(a=>a.title&&a.url)
   .filter((a,i,arr)=>arr.findIndex(b=>b.title===a.title)===i)
   .map(a=>({sir:a.title,link:a.url,photo:a.socialimage||"",
     source:a.domain||"News",samay:a.seendate||""}));
  cache[kism]=list;return list;
 }catch(e){return[]}}
function samayText(s){
 if(!s||s.length<14)return "Taaza";
 const d=new Date(Date.UTC(+s.slice(0,4),+s.slice(4,6)-1,+s.slice(6,8),
  +s.slice(9,11),+s.slice(11,13)));
 const ghante=Math.max(0,Math.round((Date.now()-d)/36e5));
 return ghante<1?"Abhi abhi":ghante<24?ghante+" ghante pehle":
  Math.round(ghante/24)+" din pehle"}
function card(x,i,bada=false){
 const saved=saveKhabar.some(s=>s.link===x.link);
 return `<div style="margin:13px 0;border-radius:20px;overflow:hidden;background:#12122a;border:1px solid #33335c">
 ${x.photo?`<img src="${x.photo}" onerror="this.style.display='none'"
   style="width:100%;height:${bada?255:185}px;object-fit:cover">`
  :`<div style="height:${bada?255:150}px;display:grid;place-items:center;font-size:84px;background:radial-gradient(circle,#dc2626,#312e81)">📰</div>`}
 <div style="padding:15px">
 <span style="padding:6px 12px;border-radius:999px;background:#dc2626;font-size:12px;font-weight:bold">${abhiKism}</span>
 <span style="color:#9a9ac2;font-size:13px"> ${saaf(x.source)} · ${samayText(x.samay)}</span>
 <b style="display:block;font-size:${bada?25:19}px;line-height:1.5;margin-top:10px">${saaf(x.sir)}</b>
 <div style="display:flex;gap:8px;margin-top:12px">
 <button class="bigBtn" style="padding:12px" onclick="khabarKholo('${abhiKism}',${i})">Poori Khabar Padho</button>
 <button class="bigBtn ghost" style="padding:12px" onclick="hindiSamjhao('${abhiKism}',${i})">✦ Hindi Me Samjhao</button>
 <button class="bigBtn ghost" style="padding:12px" onclick="khabarSaveKaro('${abhiKism}',${i})">${saved?"🔖":"Save"}</button>
 </div><div id="samjhao-${abhiKism}-${i}"></div></div></div>`}
window.openNews=()=>{kholoPanel("Khabar AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#991b1b,#7f1d1d)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#dc2626">📰</span>
<div><b style="font-size:27px">Khabar <span style="color:#f87171">AI</span></b>
<span style="display:block;font-size:14px">Asli khabar, photo ke saath</span></div>
<span style="margin-left:auto;padding:8px 13px;border-radius:999px;background:#fff;color:#dc2626;font-weight:bold">● LIVE</span></div>
<div id="newsBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Science","🔬"],["Tech","💻"],["Crime","🛡️"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="nfoot2-${n}" onclick="newsFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);newsFooter("Home")};
window.newsFooter=async n=>{
["Home","Science","Tech","Crime","Community","Menu"].forEach(x=>{
 const b=document.getElementById("nfoot2-"+x);
 if(b){b.style.background=x===n?"linear-gradient(145deg,#dc2626,#991b1b)":"none";
 b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("newsBeech");
if(QUERY[n]){
 abhiKism=n;
 box.innerHTML=`
 <div style="display:flex;gap:8px;overflow:auto;margin-bottom:6px">
 ${Object.keys(QUERY).map(t=>`<button onclick="newsFooter('${t==="Itihaas"||t==="Desh"?"Home":t}');${t==="Itihaas"||t==="Desh"?`kismKhabar('${t}')`:""}"
  style="padding:12px 17px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7f1d1d;white-space:nowrap;background:${abhiKism===t?"#dc2626":"#17172b"}">
  ${t==="Science"?"🔬":t==="Tech"?"💻":t==="Itihaas"?"🏛️":t==="Crime"?"🛡️":"📰"} ${t}</button>`).join("")}
 </div>
 <p id="khabarHalat">🌍 Asli khabar aa rahi hai brother...</p>
 <div id="khabarList"></div>`;
 const list=await khabarLao(n);
 const halat=document.getElementById("khabarHalat");
 const listBox=document.getElementById("khabarList");
 if(!listBox)return;
 if(halat)halat.innerHTML=list.length?
  "🔴 <b>LIVE</b> · "+list.length+" taaza khabar":"Khabar nahi aayi, internet check karo";
 listBox.innerHTML=list.map((x,i)=>card(x,i,i===0)).join("");
 return}
if(n==="Community")box.innerHTML=`
<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b>
<p style="color:#9a9ac2;margin:3px 0">Apne ilaake ki khabar batao</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="khabarDaalo()">+ Apni Khabar Daalo</button></div>
${community.map((x,i)=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #33335c">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Meri Khabar</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#7f1d1d">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam}</b><br><span style="color:#9a9ac2;font-size:13px">📍 ${x.jagah} · ${x.samay}</span></div></div>
<h3 style="line-height:1.5">${x.sir}</h3><p style="color:#b9b9d6">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="khabarPasand(${i})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${i}?-1:${i};newsFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="khabarBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===i?commentHtml(x):""}</div></div>`).join("")}`;
if(n==="Menu")box.innerHTML=`
<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">🐼🎤</span><div><b style="font-size:22px">Panda Reporter</b><br>
<span style="color:#9a9ac2">${saveKhabar.length} khabar save ki</span></div></div>
<button onclick="alertOn=!alertOn;newsFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:12px 0;border-radius:20px;background:#12122a;border:1px solid #33335c;color:#fff;font-size:18px">
<b>🔔 Breaking Alert</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${alertOn?"#dc2626":"#334155"}">${alertOn?"●—":"—●"}</span></button>
<button class="bigBtn ghost" onclick="saveDekho()">🔖 Save Ki Khabar (${saveKhabar.length})</button>
<button class="bigBtn ghost" onclick="khabarSuno()">🎧 Awaaz Me Suno</button>
<button class="bigBtn ghost" onclick="cache={};newsFooter('Home')">↻ Taaza Khabar Lao</button>
<button class="bigBtn ghost" onclick="alert('Firebase last me lagega bhai')">🔥 Firebase Save</button>
<div id="newsMenuAndar"></div>`};
window.kismKhabar=async kism=>{
 abhiKism=kism;
 const box=document.getElementById("newsBeech");
 box.innerHTML=`<b style="font-size:25px">${kism==="Itihaas"?"🏛️ Itihaas":"🇮🇳 Desh"}</b>
 <p>🌍 Asli khabar aa rahi hai...</p><div id="khabarList"></div>`;
 const list=await khabarLao(kism);
 const listBox=document.getElementById("khabarList");
 if(listBox)listBox.innerHTML=list.map((x,i)=>card(x,i,i===0)).join("")||
  "<p>Khabar nahi aayi brother</p>"};
window.khabarKholo=(kism,i)=>window.open(cache[kism][i].link,"_blank");
window.hindiSamjhao=async(kism,i)=>{
 const x=cache[kism][i];
 const box=document.getElementById("samjhao-"+kism+"-"+i);
 box.innerHTML="<p>✦ Hindi me samjhaya ja raha hai...</p>";
 try{
  const j=await askAI("Is khabar headline ko asaan Hindi me 3 line me samjhao. "+
   "Jo headline me nahi hai wo mat bano. Headline: "+x.sir);
  box.innerHTML=`<div style="padding:14px;border-radius:15px;background:#134e4a;line-height:1.75">
  <b style="color:#5eead4">✦ Hindi Me</b><p>${saaf(j)}</p></div>`;
 }catch(e){box.innerHTML="<p>Brain se baat nahi hui brother</p>"}};
window.khabarSaveKaro=(kism,i)=>{
 const x=cache[kism][i];
 if(saveKhabar.some(s=>s.link===x.link))
  saveKhabar=saveKhabar.filter(s=>s.link!==x.link);
 else saveKhabar.unshift(x);
 save();alert("Khabar save ho gayi 🔖")};
window.saveDekho=()=>{
 document.getElementById("newsMenuAndar").innerHTML=
 saveKhabar.map(x=>`<div onclick="window.open('${x.link}','_blank')"
  style="padding:14px;margin:10px 0;border-radius:17px;background:#12122a;border:1px solid #33335c;cursor:pointer">
  <b>${saaf(x.sir)}</b><br><span style="color:#9a9ac2;font-size:13px">${saaf(x.source)}</span></div>`
 ).join("")||"<p>Koi khabar save nahi hai</p>"};
window.khabarSuno=()=>{
 const list=cache[abhiKism]||[];
 speechSynthesis.cancel();
 list.slice(0,5).forEach(x=>{
  const b=new SpeechSynthesisUtterance(x.sir);b.lang="hi-IN";
  speechSynthesis.speak(b)})};
window.khabarDaalo=()=>{
 const sir=prompt("Apni khabar ki headline likho brother");if(!sir)return;
 const baat=prompt("Khabar ki baat likho")||"";
 community.unshift({naam:"Tum",jagah:"Jabalpur",pasand:0,pasandKiya:false,
  samay:"Abhi abhi",sir,baat,comment:[]});
 save();khula=0;newsFooter("Community")};
window.khabarPasand=i=>{const x=community[i];
 x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;
 save();newsFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);
 return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
 ${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
 <div style="display:flex;gap:9px"><input id="nc3-${i}" placeholder="Comment likho..." style="flex:1">
 <button onclick="khabarComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#dc2626">➤</button></div></div>`}
window.khabarComment=i=>{
 const v=document.getElementById("nc3-"+i).value.trim();if(!v)return;
 community[i].comment.push(["Tum",v]);save();khula=i;newsFooter("Community")};
window.khabarBaanto=async()=>{
 if(navigator.share)navigator.share({title:"Khabar AI",text:"Ye khabar padho"});
 else{await navigator.clipboard?.writeText("Ye khabar padho - Khabar AI");
 alert("Copy ho gaya")}};
window.stopNews=()=>speechSynthesis.cancel();
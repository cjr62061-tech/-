let events=JSON.parse(localStorage.getItem("mereEvents")||"null")||[
 {naam:"Maa Ka Janamdin",icon:"🎂",kism:"Parivaar",tareekh:new Date().toISOString().slice(0,10),samay:"19:00",dohrao:"Saal",on:true,hoGaya:false},
 {naam:"Dawai Len",icon:"💊",kism:"Sehat",tareekh:new Date().toISOString().slice(0,10),samay:"21:00",dohrao:"Roz",on:true,hoGaya:false},
 {naam:"Team Meeting",icon:"💼",kism:"Kaam",tareekh:new Date(Date.now()+864e5).toISOString().slice(0,10),samay:"11:00",dohrao:"Ek Baar",on:true,hoGaya:false}];
let community=JSON.parse(localStorage.getItem("eventCommunity")||"null")||[
 {naam:"Rahul Sharma",jagah:"Jaipur",kism:"Tyohar",icon:"🪔",pasand:245,pasandKiya:false,samay:"2 ghante pehle",title:"Diwali Mela - Ram Leela Maidan",baat:"Diyo ki roshni, khane ke stall aur jhule!",comment:[["Priya","Hum bhi aayenge"]]},
 {naam:"Priya Verma",jagah:"Delhi",kism:"Mela",icon:"🎡",pasand:189,pasandKiya:false,samay:"5 ghante pehle",title:"Dilli Haat Mela",baat:"Hastshilp aur khana, parivaar ke saath aao.",comment:[]}];
let kism="Sab",khula=0,dohrao="Ek Baar",awaazOn=true;
let mahina=new Date();mahina.setDate(1);
const save=()=>{localStorage.setItem("mereEvents",JSON.stringify(events));
localStorage.setItem("eventCommunity",JSON.stringify(community))};
const DIN=["Ravivaar","Somvaar","Mangalvaar","Budhvaar","Guruvaar","Shukravaar","Shanivaar"];
const MAHINA=["Janvari","Farvari","March","April","Mayi","June","July","August","September","October","November","December"];
function eventCard(x,i){return `<div style="display:flex;gap:13px;align-items:center;padding:15px;margin:11px 0;border-radius:19px;background:#12122a;border:1px solid #312e81">
<span style="width:58px;height:58px;border-radius:16px;display:grid;place-items:center;font-size:32px;background:#312e81">${x.icon}</span>
<div style="flex:1"><b style="font-size:18px">${x.naam}</b><br>
<span style="color:#9a9ac2;font-size:13px">${x.kism} · ${x.tareekh} · ${x.samay} · ${x.dohrao}</span></div>
<button onclick="eventOn(${i})" style="width:62px;height:36px;border-radius:999px;border:none;color:#fff;background:${x.on?"#2563eb":"#334155"}">${x.on?"●—":"—●"}</button>
<button onclick="events.splice(${i},1);save();calendarFooter('Meri')" style="background:none;border:none;color:#fff">✕</button></div>`}
window.openCalendar=()=>{kholoPanel("Calendar AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#1e1b4b,#312e81)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#2563eb">📅</span>
<div><b style="font-size:27px">Calendar AI</b><span style="display:block;font-size:14px">Aapka smart reminder saathi</span></div>
<span style="font-size:46px;margin-left:auto">🐼</span></div>
<div id="calBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Calendar","📅"],["Reminder","🔔"],["Meri","♡"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="cfoot-${n}" onclick="calendarFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);calendarFooter("Home");reminderCheck()};
window.calendarFooter=n=>{
["Home","Calendar","Reminder","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("cfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#2563eb,#4f46e5)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("calBeech");const aaj=new Date();
if(n==="Home")box.innerHTML=`<div style="padding:21px;border-radius:23px;background:linear-gradient(145deg,#1e1b4b,#11112b);border:1px solid #312e81">
<span style="color:#93c5fd">📅 AAJ</span><span style="font-size:72px;float:right">🐼📅</span>
<b style="display:block;font-size:36px;margin-top:10px">${DIN[aaj.getDay()]}, ${aaj.getDate()} ${MAHINA[aaj.getMonth()]}</b>
<p>${aaj.getFullYear()} · ${events.filter(e=>e.on).length} reminder chalu</p>
<div style="height:10px;background:#333;border-radius:99px"><div style="height:10px;width:60%;border-radius:99px;background:#818cf8"></div></div></div>
<b style="display:block;font-size:21px;margin:18px 0 6px">Aane Wale Reminder</b>
${events.map(eventCard).join("")}
<button class="bigBtn" onclick="calendarFooter('Reminder')">+ Naya Reminder Jodo ✦</button>`;
if(n==="Calendar"){const saal=mahina.getFullYear(),m=mahina.getMonth();
const pehla=new Date(saal,m,1).getDay(),kul=new Date(saal,m+1,0).getDate();
let cells="";for(let i=0;i<pehla;i++)cells+="<span></span>";
for(let d=1;d<=kul;d++){const tareekh=`${saal}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
const hai=events.some(e=>e.tareekh===tareekh);
cells+=`<button onclick="dinDekho('${tareekh}')" style="padding:13px 2px;border-radius:50%;border:none;color:#fff;font-size:17px;background:${d===aaj.getDate()&&m===aaj.getMonth()?"#2563eb":"none"}">${d}${hai?'<br><span style="color:#f59e0b;font-size:10px">●</span>':""}</button>`}
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<b style="font-size:29px">${MAHINA[m]} ${saal}</b>
<div><button class="bigBtn ghost" style="width:auto;padding:11px 16px" onclick="mahinaBadlo(-1)">‹</button>
<button class="bigBtn ghost" style="width:auto;padding:11px 16px" onclick="mahinaBadlo(1)">›</button>
<button class="bigBtn" style="width:auto;padding:11px 16px" onclick="mahina=new Date();mahina.setDate(1);calendarFooter('Calendar')">Aaj</button></div></div>
<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:16px;text-align:center">
${["Ravi","Som","Mangal","Budh","Guru","Shukra","Shani"].map(d=>`<b style="color:#93c5fd">${d}</b>`).join("")}${cells}</div>
<div id="dinBox"><b style="display:block;font-size:20px;margin:18px 0 6px">Aaj Ke Events</b>
${events.filter(e=>e.tareekh===aaj.toISOString().slice(0,10)).map(x=>eventCard(x,events.indexOf(x))).join("")||"<p>Aaj koi event nahi</p>"}</div>`}
if(n==="Reminder")box.innerHTML=`<b style="font-size:25px">🔔 Naya Reminder</b>
<label style="display:block;margin-top:15px"><b>Kaam ka naam</b>
<input id="remNaam" placeholder="Jaise Maa ka janamdin" style="margin-top:8px"></label>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:13px">
<label><b>Tareekh</b><input id="remTareekh" type="date" value="${aaj.toISOString().slice(0,10)}" style="margin-top:8px"></label>
<label><b>Samay</b><input id="remSamay" type="time" value="19:00" style="margin-top:8px"></label></div>
<b style="display:block;margin:17px 0 10px">Dohrao</b>
<div style="display:flex;gap:9px">${["Ek Baar","Roz","Hafta","Saal"].map(d=>`
<button onclick="dohrao='${d}';calendarFooter('Reminder')" style="flex:1;padding:14px 4px;border-radius:16px;color:#fff;font-weight:bold;border:1px solid #312e81;background:${dohrao===d?"#2563eb":"#17172b"}">${d}</button>`).join("")}</div>
<button class="bigBtn gold" style="margin-top:18px" onclick="reminderLagao()">🔔 Reminder Lagao</button>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:23px">Mere Events · ${events.length}</b>
<input placeholder="Event khojo..." style="margin:13px 0" oninput="eventKhojo(this.value)">
<div id="eventList">${events.map(eventCard).join("")}</div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<b style="font-size:29px">Community</b>
<p style="color:#9a9ac2">Tyoharo aur melo ka apna saath</p>
<button class="bigBtn gold" onclick="eventDaalo()">⊕ Apna Event Daalo</button>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Tyohar","Mela"].map(t=>`<button onclick="kism='${t}';calendarFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #312e81;white-space:nowrap;background:${kism===t?"#d97706":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #312e81">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Mera Event</span>`:""}
<div style="height:200px;border-radius:18px;display:grid;place-items:center;font-size:92px;margin-top:11px;background:radial-gradient(circle,#f59e0b,#312e81)">${x.icon}</div>
<div style="display:flex;gap:11px;align-items:center;margin-top:12px">
<span style="width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:27px;background:#312e81">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam} ✓</b><br><span style="color:#9a9ac2;font-size:13px">${x.samay} · ${x.jagah}</span></div></div>
<h3>${x.title}</h3><p style="color:#b9b9d6;line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="eventPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};calendarFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="eventBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #312e81">
<span style="font-size:58px">🐼📅</span><div><b style="font-size:22px">Khiladi</b><br>
<span style="color:#9a9ac2">${events.length} event · ${events.filter(e=>e.on).length} reminder chalu</span></div></div>
<button onclick="awaazOn=!awaazOn;calendarFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:12px 0;border-radius:20px;background:#12122a;border:1px solid #312e81;color:#fff;font-size:18px">
<b>🔊 Awaaz Reminder</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${awaazOn?"#2563eb":"#334155"}">${awaazOn?"●—":"—●"}</span></button>
${[["🪔 Tyohar List","tyoharList()"],["⚙️ Setting","alert('Setting baad me')"],
["🔥 Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}
<div id="calMenuAndar"></div>`};
window.mahinaBadlo=d=>{mahina.setMonth(mahina.getMonth()+d);calendarFooter("Calendar")};
window.dinDekho=t=>{document.getElementById("dinBox").innerHTML=
`<b style="display:block;font-size:20px;margin:18px 0 6px">${t} Ke Events</b>`+
(events.filter(e=>e.tareekh===t).map(x=>eventCard(x,events.indexOf(x))).join("")||"<p>Is din koi event nahi</p>")};
window.eventOn=i=>{events[i].on=!events[i].on;save();calendarFooter("Meri")};
window.eventKhojo=v=>{document.getElementById("eventList").innerHTML=
events.filter(x=>x.naam.toLowerCase().includes(v.toLowerCase()))
.map(x=>eventCard(x,events.indexOf(x))).join("")};
window.reminderLagao=()=>{const naam=document.getElementById("remNaam").value.trim();
if(!naam)return alert("Kaam ka naam likho brother");
events.unshift({naam,icon:"🔔",kism:"Mera",tareekh:document.getElementById("remTareekh").value,
samay:document.getElementById("remSamay").value,dohrao,on:true,hoGaya:false});
save();alert("Reminder lag gaya brother 🔔");calendarFooter("Home")};
function reminderCheck(){const abhi=new Date();
const tareekh=abhi.toISOString().slice(0,10);
const samay=String(abhi.getHours()).padStart(2,"0")+":"+String(abhi.getMinutes()).padStart(2,"0");
events.forEach(e=>{if(e.on&&!e.hoGaya&&e.tareekh===tareekh&&e.samay===samay){
e.hoGaya=true;save();alert("🔔 Reminder: "+e.naam);
if(awaazOn){const b=new SpeechSynthesisUtterance("Reminder, "+e.naam);b.lang="hi-IN";speechSynthesis.speak(b)}}});
setTimeout(reminderCheck,30000)}
window.tyoharList=()=>{document.getElementById("calMenuAndar").innerHTML=
`<div style="padding:17px;border-radius:20px;background:#12122a;line-height:2">
🪔 Diwali<br>🎨 Holi<br>🪁 Makar Sankranti<br>🌙 Eid<br>🎄 Christmas</div>`};
window.eventDaalo=()=>{const title=prompt("Event ka naam likho brother");if(!title)return;
community.unshift({naam:"Tum",jagah:"Jabalpur",kism:"Mela",icon:"🎡",pasand:0,pasandKiya:false,
samay:"Abhi abhi",title,baat:"Mera event, sab aao!",comment:[]});
save();kism="Sab";khula=0;calendarFooter("Community")};
window.eventPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;save();calendarFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="cc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="eventComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#2563eb">➤</button></div></div>`}
window.eventComment=i=>{const v=document.getElementById("cc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;calendarFooter("Community")};
window.eventBaanto=async()=>{if(navigator.share)navigator.share({title:"Calendar AI",text:"Is event me aao"});
else{await navigator.clipboard?.writeText("Is event me aao - Calendar AI");alert("Copy ho gaya")}};
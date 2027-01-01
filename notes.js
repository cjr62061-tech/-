import { askAI } from "./brain-link.js";
let notes=JSON.parse(localStorage.getItem("mereNotes")||"null")||[
 {title:"Exam Ki Taiyaari",kism:"Padhai",rang:"#6d28d9",pin:true,pasand:true,samay:"Aaj",text:"Maths ke sutra aur mahatvapurn sawal, revision plan ke saath."},
 {title:"Project Idea",kism:"Kaam",rang:"#065f46",pin:true,pasand:false,samay:"Aaj",text:"Naya app concept, chhatro ke liye AI notes assistant."},
 {title:"Ghoomne Ki Jagah",kism:"Idea",rang:"#d97706",pin:false,pasand:true,samay:"Kal",text:"Jaipur, Udaipur, Jaisalmer, 3 din ka plan banana hai."},
 {title:"Ek Chhoti Kavita",kism:"Personal",rang:"#db2777",pin:false,pasand:true,samay:"12 Mayi",text:"Shaam ki hawa, chai ka pyaala, aur dher saari soch."}];
let list=JSON.parse(localStorage.getItem("meriList")||"null")||[
 ["Doodh",true],["Aalu 2 kg",true],["Pyaaz 1 kg",false],["Tamatar",false],["Chawal 5 kg",false]];
let community=JSON.parse(localStorage.getItem("notesCommunity")||"null")||[
 {naam:"Priya Sharma",kism:"Padhai",icon:"❤️📖",pasand:248,pasandKiya:false,samay:"2 ghante pehle",title:"Human Heart Diagram, Ekdum Easy Trick",baat:"Diagram ko labels ke saath yaad karne ki meri trick.",comment:[["Rahul","Bahut kaam ki hai"]]},
 {naam:"Rahul Verma",kism:"Padhai",icon:"⏰📚",pasand:186,pasandKiya:false,samay:"5 ghante pehle",title:"5 AM Study Routine",baat:"21 din ye follow kiya, result amazing hai.",comment:[]}];
let kism="Sab",khula=0,rang="#6d28d9",pin=false,editIndex=-1;
const save=()=>{localStorage.setItem("mereNotes",JSON.stringify(notes));
localStorage.setItem("meriList",JSON.stringify(list));
localStorage.setItem("notesCommunity",JSON.stringify(community))};
function card(x,i){return `<div style="padding:16px;border-radius:20px;background:linear-gradient(150deg,${x.rang},#12122a);border:1px solid #ffffff33">
<span style="padding:6px 12px;border-radius:999px;background:#ffffff2b;font-size:13px">${x.kism}</span>
<span style="float:right">${x.pin?"📌":""} ${x.pasand?"❤️":""}</span>
<b style="display:block;font-size:20px;margin:12px 0 7px">${x.title}</b>
<p style="color:#e0e7ff;line-height:1.6">${x.text.slice(0,90)}...</p>
<span style="color:#c7d2fe;font-size:13px">${x.samay}</span>
<div style="display:flex;gap:7px;margin-top:11px">
<button class="bigBtn" style="padding:11px" onclick="noteKholo(${i})">Kholo</button>
<button class="bigBtn ghost" style="padding:11px" onclick="notePin(${i})">📌</button>
<button class="bigBtn ghost" style="padding:11px" onclick="notePasand(${i})">${x.pasand?"❤️":"♡"}</button>
<button class="bigBtn ghost" style="padding:11px" onclick="notes.splice(${i},1);save();notesFooter('Meri')">✕</button>
</div></div>`}
window.openNotes=()=>{kholoPanel("Notes AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#d97706,#b45309)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">📝</span>
<div><b style="font-size:27px">Notes AI</b><span style="display:block;font-size:14px">Apne vichaar, hamesha saath</span></div>
<span style="font-size:46px;margin-left:auto">🐼✏️</span></div>
<div id="notesBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Likho","✎"],["List","☰"],["Meri","🔖"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="ntfoot-${n}" onclick="notesFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);notesFooter("Home")};
window.notesFooter=n=>{
["Home","Likho","List","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("ntfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#f59e0b,#d97706)":"none";b.style.color=x===n?"#111":"#cfcfe8"}});
const box=document.getElementById("notesBeech");
if(n==="Home")box.innerHTML=`<div style="padding:21px;border-radius:23px;background:linear-gradient(145deg,#f59e0b,#ea580c);color:#1e293b">
<b style="font-size:32px">Notes AI Panda</b><p>Likho, socho, banao, AI ke saath aur aasaan!</p>
<span style="font-size:78px;float:right">🐼✏️</span>
<button onclick="nayaNote()" style="padding:13px 19px;border-radius:999px;border:none;background:#11112b;color:#fff;font-weight:bold">✦ Abhi Try Karo →</button></div>
<input placeholder="Notes khojo..." style="margin:14px 0" oninput="noteKhojo(this.value)">
<div style="display:flex;gap:8px;overflow:auto;margin-bottom:13px">
${["Sab","Kaam","Padhai","Personal","Idea"].map(t=>`<button onclick="kism='${t}';notesFooter('Meri')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7c2d12;background:#17172b;white-space:nowrap">${t}</button>`).join("")}</div>
<div id="noteGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${notes.map(card).join("")}</div>`;
if(n==="Likho"){const x=editIndex>=0?notes[editIndex]:{title:"",text:""};
box.innerHTML=`<b style="font-size:24px">✎ Note Likho</b>
<input id="noteTitle" placeholder="Note ka title" value="${x.title}" style="margin-top:14px;font-size:19px">
<textarea id="noteText" placeholder="Yaha likho..." style="min-height:220px;margin-top:12px">${x.text}</textarea>
<div style="display:flex;gap:11px;align-items:center;margin-top:14px">
${["#6d28d9","#065f46","#d97706","#db2777","#2563eb"].map(r=>`
<button onclick="rang='${r}';notesFooter('Likho')" style="width:46px;height:46px;border-radius:50%;background:${r};color:#fff;border:${rang===r?"4px solid #fff":"2px solid #ffffff44"}">${rang===r?"✓":""}</button>`).join("")}
<button onclick="pin=!pin;notesFooter('Likho')" style="margin-left:auto;padding:13px 17px;border-radius:999px;border:1px solid #7c2d12;color:#fff;background:${pin?"#d97706":"#17172b"}">📌 Pin</button></div>
<button class="bigBtn ghost" style="margin-top:13px" onclick="aiSamjhao()">✦ AI Se Samjhao</button>
<button class="bigBtn gold" onclick="noteSave()">Save Karo</button>`}
if(n==="List"){const ho=list.filter(x=>x[1]).length;
box.innerHTML=`<b style="font-size:24px">☰ Meri List</b>
<p style="color:#9a9ac2">${ho} / ${list.length} poore</p>
<div style="height:11px;background:#333;border-radius:99px"><div style="height:11px;width:${list.length?ho/list.length*100:0}%;border-radius:99px;background:#f59e0b"></div></div>
${list.map(([t,hoGaya],i)=>`<div style="display:flex;gap:12px;align-items:center;padding:15px;margin:10px 0;border-radius:18px;background:#12122a;border:1px solid #33335c">
<button onclick="list[${i}][1]=!list[${i}][1];save();notesFooter('List')" style="width:42px;height:42px;border-radius:12px;border:2px solid #f59e0b;background:${hoGaya?"#16a34a":"none"};color:#fff;font-size:21px">${hoGaya?"✓":""}</button>
<span style="flex:1;font-size:18px;${hoGaya?"text-decoration:line-through;color:#9a9ac2":""}">${t}</span>
<button onclick="list.splice(${i},1);save();notesFooter('List')" style="background:none;border:none;color:#fff">✕</button></div>`).join("")}
<div style="display:flex;gap:9px;margin-top:13px"><input id="listIn" placeholder="Naya kaam jodo..." style="flex:1">
<button onclick="listJodo()" style="width:56px;height:56px;border-radius:17px;border:none;background:#f59e0b;font-size:27px">+</button></div>`}
if(n==="Meri"){const dikhe=notes.map((x,i)=>({x,i})).filter(({x})=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<b style="font-size:27px">मेरी</b><p style="color:#9a9ac2">Saved Notes · ${notes.length} notes · ${notes.filter(x=>x.pin).length} pin kiye</p>
<input placeholder="Notes khojo..." oninput="noteKhojo(this.value)">
<div style="display:flex;gap:8px;overflow:auto;margin:14px 0">
${["Sab","Kaam","Padhai","Personal","Idea"].map(t=>`<button onclick="kism='${t}';notesFooter('Meri')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7c2d12;white-space:nowrap;background:${kism===t?"#d97706":"#17172b"}">${t}</button>`).join("")}</div>
<b style="display:block;font-size:20px;margin-bottom:11px">📌 Pin Kiye Gaye</b>
<div id="noteGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${dikhe.map(({x,i})=>card(x,i)).join("")}</div>
<button class="bigBtn gold" style="margin-top:14px" onclick="communityNoteDaalo()">Community Me Daalo</button>`}
if(n==="Community")box.innerHTML=`<b style="font-size:30px">Community</b>
<p style="color:#9a9ac2">Padho · Share Karo · Samjho Saath Mein</p>
<button class="bigBtn gold" onclick="notesFooter('Meri')">⊕ Apna Note Daalo</button>
${community.map((x,i)=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #33335c">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Mera Note</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#7c2d12">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam} ✓</b><br><span style="color:#9a9ac2;font-size:13px">${x.kism} · ${x.samay}</span></div></div>
<h3>${x.title}</h3><p style="color:#b9b9d6;line-height:1.65">${x.baat}</p>
<div style="height:170px;border-radius:17px;display:grid;place-items:center;font-size:84px;background:radial-gradient(circle,#f59e0b,#312e81)">${x.icon}</div>
<div style="display:flex;gap:17px;align-items:center;margin-top:13px">
<button onclick="noteCommPasand(${i})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${i}?-1:${i};notesFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="noteBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===i?commentHtml(x):""}</div></div>`).join("")}`;
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">🐼✏️</span><div><b style="font-size:22px">Khiladi</b><br>
<span style="color:#9a9ac2">${notes.length} note · ${list.length} list item</span></div></div>
${[["✦ AI Samjhao","notesFooter('Likho')"],["🎤 Awaaz Note","awaazNote()"],
["⚙️ Setting","alert('Setting baad me')"],["🔥 Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}`};
window.nayaNote=()=>{editIndex=-1;pin=false;notesFooter("Likho")};
window.noteKholo=i=>{editIndex=i;rang=notes[i].rang;pin=notes[i].pin;notesFooter("Likho")};
window.noteSave=()=>{const title=document.getElementById("noteTitle").value.trim();
const text=document.getElementById("noteText").value.trim();
if(!title&&!text)return alert("Kuch likho brother");
const data={title:title||"Bina Naam",kism:"Personal",rang,pin,pasand:false,samay:"Abhi",text};
if(editIndex>=0)notes[editIndex]={...notes[editIndex],...data};else notes.unshift(data);
editIndex=-1;save();alert("Note save ho gaya");notesFooter("Meri")};
window.aiSamjhao=async()=>{const area=document.getElementById("noteText");
if(!area.value.trim())return alert("Pehle kuch likho");
const purana=area.value;area.value="AI samjha raha hai...";
try{area.value=purana+"\n\nAI: "+await askAI("Is note ko asaan shabdon me samjhao:\n"+purana)}
catch(e){area.value=purana+"\n\nAI: Brain se baat nahi hui"}};
window.noteKhojo=v=>{document.getElementById("noteGrid").innerHTML=
notes.filter(x=>(x.title+x.text).toLowerCase().includes(v.toLowerCase()))
.map(x=>card(x,notes.indexOf(x))).join("")};
window.notePin=i=>{notes[i].pin=!notes[i].pin;save();notesFooter("Meri")};
window.notePasand=i=>{notes[i].pasand=!notes[i].pasand;save();notesFooter("Meri")};
window.listJodo=()=>{const v=document.getElementById("listIn").value.trim();if(!v)return;
list.push([v,false]);save();notesFooter("List")};
window.awaazNote=()=>{const P=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!P)return alert("Awaaz pehchan nahi hai");
const s=new P();s.lang="hi-IN";
s.onresult=e=>{editIndex=-1;notesFooter("Likho");
document.getElementById("noteText").value=e.results[0][0].transcript};
s.start();alert("Bolo brother")};
window.communityNoteDaalo=()=>{if(!notes.length)return;
const x=notes[0];community.unshift({naam:"Tum",kism:x.kism,icon:"🐼📝",pasand:0,pasandKiya:false,
samay:"Abhi abhi",title:x.title,baat:x.text,comment:[]});
save();khula=0;alert("Note Community me chala gaya");notesFooter("Community")};
window.noteCommPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;save();notesFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="nc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="noteComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#d97706">➤</button></div></div>`}
window.noteComment=i=>{const v=document.getElementById("nc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;notesFooter("Community")};
window.noteBaanto=async()=>{if(navigator.share)navigator.share({title:"Notes AI",text:"Mera note padho"});
else{await navigator.clipboard?.writeText("Mera note padho - Notes AI");alert("Copy ho gaya")}};
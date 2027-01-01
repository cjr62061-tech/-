import { askAI } from "./brain-link.js";
let notes=JSON.parse(localStorage.getItem("mereNotes")||"null")||[
 {sir:"Exam Revision Plan",kism:"Padhai",rang:"#f59e0b",pin:true,samay:"Aaj",chhapa:false,
  text:"Maths Ch 4,5\nPhysics formulas\nHistory dates\nDaily 2 ghante revision"},
 {sir:"Grocery List",kism:"Ghar",rang:"#ec4899",pin:true,samay:"Kal",chhapa:false,
  text:"✓ Doodh\n✓ Paneer\n☐ Ande\n☐ Bread\n☐ Coffee"},
 {sir:"Startup Ideas",kism:"Kaam",rang:"#14b8a6",pin:false,samay:"Kal",chhapa:false,
  text:"Notes app students ke liye\nHindi AI summarizer\nPanda mascot branding"}];
let community=JSON.parse(localStorage.getItem("noteCommunity")||"null")||[
 {naam:"Aarav Rajput",kism:"Padhai",pasand:248,pasandKiya:false,samay:"2h pehle",
  sir:"Physics Formula Sheet",baat:"Saare formula ek page par, exam se pehle revise karo.",
  text:"Torque = I x alpha\nL = I x omega",comment:[["Priya","Bahut kaam ka hai"]]},
 {naam:"Priya Sharma",kism:"Exam Tips",pasand:186,pasandKiya:false,samay:"5h pehle",
  sir:"7 Din Revision Plan",baat:"Roz 3-4 ghante padho, poora syllabus hoga.",
  text:"Day 1 Maths\nDay 2 Science\nDay 3 SST",comment:[]}];
let abhi=0,rang="#f59e0b",kism="Sab",khula=0;
const save=()=>{localStorage.setItem("mereNotes",JSON.stringify(notes));
localStorage.setItem("noteCommunity",JSON.stringify(community))};
function card(x,i){return `<div style="padding:17px;border-radius:20px;background:linear-gradient(160deg,${x.rang},#12122a);border:1px solid #ffffff33">
<span style="padding:6px 12px;border-radius:9px;background:rgba(0,0,0,.35);font-size:13px">${x.kism}</span>
${x.pin?'<span style="float:right">📌</span>':""}
<b style="display:block;font-size:20px;margin-top:11px">${x.sir}</b>
<p style="white-space:pre-wrap;line-height:1.65">${x.text.slice(0,110)}</p>
<span style="color:#e2e8f0;font-size:13px">${x.samay}</span>
<div style="display:flex;gap:8px;margin-top:11px">
<button class="bigBtn" style="padding:11px" onclick="notePadho(${i})">Padho</button>
<button class="bigBtn ghost" style="padding:11px" onclick="notes[${i}].pin=!notes[${i}].pin;save();notesFooter('Meri')">📌</button>
<button class="bigBtn ghost" style="padding:11px" onclick="communityDaalo(${i})">${x.chhapa?"✓":"Community"}</button>
</div></div>`}
window.openNotes=()=>{kholoPanel("Notes AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#f59e0b,#d97706)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">📝</span>
<div><b style="font-size:27px">Notes AI</b><span style="display:block;font-size:14px">Panda Notebook</span></div>
<span style="font-size:46px;margin-left:auto">🐼✏️</span></div>
<div id="notesBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Likho","✎"],["Padho","📖"],["Meri","📄"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="notefoot-${n}" onclick="notesFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);notesFooter("Home")};
window.notesFooter=n=>{
["Home","Likho","Padho","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("notefoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#d97706,#92400e)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("notesBeech");const x=notes[abhi];
if(n==="Home")box.innerHTML=`<input placeholder="Notes khojo..." oninput="noteKhojo(this.value)">
<b style="display:block;font-size:21px;margin:18px 0 11px">📌 Pin Kiye Gaye</b>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${notes.filter(y=>y.pin).map(y=>card(y,notes.indexOf(y))).join("")}</div>
<b style="display:block;font-size:21px;margin:19px 0 6px">Haal Ke Notes</b>
<div id="noteList">${notes.map(card).join("")}</div>
<button class="bigBtn gold" onclick="notesFooter('Likho')">✎ Naya Note Likho</button>`;
if(n==="Likho")box.innerHTML=`<b style="font-size:24px">✎ Naya Note</b>
<input id="noteSir" placeholder="Note ka naam" style="margin-top:14px">
<textarea id="noteText" placeholder="Yaha likho..." style="min-height:190px;margin-top:12px"></textarea>
<b style="display:block;margin:16px 0 10px">Rang Chuno</b>
<div style="display:flex;gap:12px">${["#f59e0b","#ec4899","#14b8a6","#7c3aed","#2563eb"].map(r=>`
<button onclick="rang='${r}';notesFooter('Likho')" style="width:52px;height:52px;border-radius:50%;background:${r};color:#fff;border:${rang===r?"4px solid #fff":"2px solid #ffffff44"}">${rang===r?"✓":""}</button>`).join("")}</div>
<div style="display:flex;gap:9px;margin-top:15px">
<button class="bigBtn ghost" onclick="noteBolo()">🎤 Bolo</button>
<button class="bigBtn ghost" onclick="aiNote()">✦ AI Likho</button></div>
<button class="bigBtn gold" style="margin-top:12px" onclick="noteSave()">Save Karo →</button>
<div id="noteHalat"></div>`;
if(n==="Padho")box.innerHTML=`<div style="padding:23px;border-radius:23px;background:#fff7e8;color:#1e293b">
<span style="padding:8px 14px;border-radius:999px;background:${x.rang};color:#fff;font-weight:bold">${x.kism}</span>
<h1 style="line-height:1.4">${x.sir}</h1>
<p style="font-size:19px;line-height:1.9;white-space:pre-wrap">${x.text}</p>
<span style="color:#64748b">${x.samay}</span></div>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:13px">
<button class="bigBtn" onclick="noteSuno()">🔊 Suno</button>
<button class="bigBtn ghost" onclick="noteCopy()">Copy</button>
<button class="bigBtn ghost" onclick="noteBaanto()">Share</button>
<button class="bigBtn ghost" onclick="noteHatao()">Hatao</button></div>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:23px">Mere Notes · ${notes.length}</b>
<div style="display:flex;gap:8px;overflow:auto;margin:14px 0">
${["Sab","Padhai","Kaam","Ghar"].map(t=>`<button onclick="kism='${t}';notesFooter('Meri')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #92400e;white-space:nowrap;background:${kism===t?"#d97706":"#17172b"}">${t}</button>`).join("")}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${notes.map((y,i)=>({y,i})).filter(({y})=>kism==="Sab"||y.kism===kism).map(({y,i})=>card(y,i)).join("")}</div>`;
if(n==="Community"){const list=community.map((y,i)=>({...y,asli:i})).filter(y=>kism==="Sab"||y.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:29px">Community</b><p style="color:#9a9ac2;margin:3px 0">Notes share karo, sabse seekho</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="notesFooter('Meri')">✎ Apna Note Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Padhai","Exam Tips"].map(t=>`<button onclick="kism='${t}';notesFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #92400e;white-space:nowrap;background:${kism===t?"#d97706":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(y=>`<div style="padding:16px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #33335c">
${y.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Mera Note</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#92400e">${y.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${y.naam} ✓</b><br><span style="color:#9a9ac2;font-size:13px">${y.kism} · ${y.samay}</span></div></div>
<h3>${y.sir}</h3><p style="color:#b9b9d6;line-height:1.65">${y.baat}</p>
<div style="padding:16px;border-radius:16px;background:#fff7e8;color:#1e293b;white-space:pre-wrap;line-height:1.8">${y.text}</div>
<div style="display:flex;gap:17px;align-items:center;margin-top:13px">
<button onclick="notePasand(${y.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${y.pasandKiya?"♥":"♡"}</span> ${y.pasand}</button>
<button onclick="khula=khula===${y.asli}?-1:${y.asli};notesFooter('Community')" style="background:none;border:none;color:#fff">💬 ${y.comment.length}</button>
<button onclick="noteBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===y.asli?commentHtml(y):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">🐼📝</span><div><b style="font-size:22px">Panda ✓</b><br>
<span style="color:#9a9ac2">${notes.length} Notes · Free Plan</span></div></div>
${[["✦ AI Summary","aiSummary()"],["📄 PDF Banao","notePdf()"],
["⚙️ Setting","alert('Setting baad me')"],["🔥 Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}
<div id="noteMenuAndar"></div>`};
window.noteKhojo=v=>{document.getElementById("noteList").innerHTML=
notes.filter(x=>(x.sir+x.text).toLowerCase().includes(v.toLowerCase()))
.map(x=>card(x,notes.indexOf(x))).join("")};
window.notePadho=i=>{abhi=i;notesFooter("Padho")};
window.noteSave=()=>{const sir=document.getElementById("noteSir").value.trim();
const text=document.getElementById("noteText").value.trim();
if(!sir||!text)return alert("Naam aur baat dono likho brother");
notes.unshift({sir,kism:"Padhai",rang,pin:false,samay:"Abhi",chhapa:false,text});
abhi=0;save();notesFooter("Padho")};
window.noteBolo=()=>{const P=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!P)return alert("Awaaz pehchan nahi hai");
const s=new P();s.lang="hi-IN";
s.onresult=e=>{document.getElementById("noteText").value+=e.results[0][0].transcript};
s.start();alert("Bolo brother")};
window.aiNote=async()=>{const sir=document.getElementById("noteSir").value.trim()||"Mera Note";
document.getElementById("noteHalat").innerHTML="<p>AI likh raha hai...</p>";
try{document.getElementById("noteText").value=
await askAI(sir+" par chhota note Hindi me likho, point me")}
catch(e){document.getElementById("noteText").value="Pehla point\nDusra point\nTeesra point"}};
window.noteSuno=()=>{speechSynthesis.cancel();
const b=new SpeechSynthesisUtterance(notes[abhi].sir+". "+notes[abhi].text);
b.lang="hi-IN";speechSynthesis.speak(b)};
window.noteCopy=async()=>{await navigator.clipboard?.writeText(notes[abhi].text);alert("Copy ho gaya")};
window.noteHatao=()=>{notes.splice(abhi,1);abhi=0;save();notesFooter("Meri")};
window.notePdf=()=>{const x=notes[abhi];const w=window.open("","_blank");
w.document.write(`<div style="font-family:Arial;padding:30px"><h1>${x.sir}</h1>
<p style="white-space:pre-wrap;line-height:1.9">${x.text}</p></div>`);
w.document.close();w.print()};
window.aiSummary=async()=>{const box=document.getElementById("noteMenuAndar");
box.innerHTML="<p>Summary ban rahi hai...</p>";
try{const j=await askAI("Is note ki 3 line summary Hindi me do:\n"+notes[abhi].text);
box.innerHTML=`<p style="line-height:1.75">${j}</p>`}
catch(e){box.innerHTML="<p>Brain se baat nahi hui</p>"}};
window.communityDaalo=i=>{const x=notes[i];
if(x.chhapa){kism="Sab";khula=0;return notesFooter("Community")}
x.chhapa=true;community.unshift({naam:"Tum",kism:x.kism,pasand:0,pasandKiya:false,
samay:"Abhi abhi",sir:x.sir,baat:"Mera note",text:x.text,comment:[]});
save();kism="Sab";khula=0;alert("Note Community me gaya");notesFooter("Community")};
window.notePasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;
x.pasand+=x.pasandKiya?1:-1;save();notesFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="nc2-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="noteComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#d97706">➤</button></div></div>`}
window.noteComment=i=>{const v=document.getElementById("nc2-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;notesFooter("Community")};
window.noteBaanto=async()=>{const x=notes[abhi];
if(navigator.share)navigator.share({title:x.sir,text:x.text});
else{await navigator.clipboard?.writeText(x.text);alert("Copy ho gaya")}};
window.stopNotes=()=>speechSynthesis.cancel();
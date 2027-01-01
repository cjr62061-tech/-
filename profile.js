let user=JSON.parse(localStorage.getItem("profile")||"null")||
 {naam:"Khiladi",sheher:"Jabalpur",phone:"",avatar:"🐼",frame:"👑",coin:1250,level:7};
let khareeda=JSON.parse(localStorage.getItem("dukaan")||"[]");
let community=JSON.parse(localStorage.getItem("profileCommunity")||"null")||[
 {naam:"Priya Sharma",kism:"Kahani",icon:"📖🐼",pasand:248,pasandKiya:false,samay:"2 ghante pehle",title:"Chintu Aur Jaadu Ped",baat:"Meri nayi kahani padho, panda dost ke saath.",comment:[["Rahul","Bahut pyaari hai"]]},
 {naam:"Rahul Verma",kism:"Game",icon:"🎮🐍",pasand:512,pasandKiya:false,samay:"5 ghante pehle",title:"Snake me 860 score",baat:"Aaj apna record toda!",comment:[]}];
let kism="Sab",khula=0,dark=true,notif=true;
const DUKAAN=[["Royal Gold Frame","🖼️👑",499],["Purple Frame","🖼️💜",399],
["King Crown","👑",799],["Diamond Crown","👑💎",599],["VIP Sticker","🏆",149],["Aag Sticker","🔥",79]];
const save=()=>{localStorage.setItem("profile",JSON.stringify(user));
localStorage.setItem("dukaan",JSON.stringify(khareeda));
localStorage.setItem("profileCommunity",JSON.stringify(community))};
const ginti=k=>{try{return JSON.parse(localStorage.getItem(k)||"[]").length}catch(e){return 0}};
window.openProfile=()=>{kholoPanel("Profile AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#312e81,#1e1b4b)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:36px;background:#2563eb">🐼</span>
<div><b style="font-size:27px">Profile AI</b><span style="display:block;font-size:14px">Khelo · Banao · Jeeto</span></div>
<span style="margin-left:auto;padding:9px 14px;border-radius:999px;background:#713f12;color:#fde047;font-weight:bold">🪙 ${user.coin}</span></div>
<div id="profileBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Profile","👤"],["Dukaan","🏪"],["Meri","♡"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="pfoot-${n}" onclick="profileFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);profileFooter("Home")};
function sirCard(){return `<div style="padding:20px;border-radius:23px;background:linear-gradient(145deg,#1e1b4b,#11112b);border:1px solid #312e81;text-align:center">
<div style="width:118px;height:118px;margin:auto;border-radius:50%;display:grid;place-items:center;font-size:76px;background:radial-gradient(circle,#60a5fa,#1e3a8a);border:4px solid #f59e0b;position:relative">${user.avatar}
<span style="position:absolute;top:-22px;font-size:44px">${user.frame}</span></div>
<b style="display:block;font-size:32px;margin-top:13px">${user.naam} ✓</b>
<span style="color:#93c5fd">@${user.naam.toLowerCase()} · 📍 ${user.sheher}</span><br>
<span style="display:inline-block;padding:9px 17px;border-radius:999px;border:1px solid #f59e0b;color:#fde047;margin-top:11px">👑 Gold Member</span>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:16px">
${[["Level",user.level],["Coin","🪙 "+user.coin],["Badge","🏆 5"]].map(([t,v])=>`
<div style="padding:14px;border-radius:17px;background:#12122a"><b style="font-size:23px">${v}</b><br><span style="color:#9a9ac2;font-size:13px">${t}</span></div>`).join("")}</div>
<div style="height:11px;background:#333;border-radius:99px;margin-top:15px">
<div style="height:11px;width:62%;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#a855f7)"></div></div>
<p style="color:#9a9ac2">Level ${user.level+1} ke liye 750 XP aur</p></div>`}
window.profileFooter=n=>{
["Home","Profile","Dukaan","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("pfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#2563eb,#4f46e5)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("profileBeech");
if(n==="Home")box.innerHTML=`${sirCard()}
<b style="display:block;font-size:21px;margin:19px 0 11px">Mere App</b>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
${[["📖","Kahani","openStory"],["🎵","Gaana","openMusic"],["🎮","Game","openGame"],["🖼️","Photo","openPhoto"],
["🧠","Brain","openChat"],["📚","Padhai","openHomework"],["🛍️","Shopping","openShopping"],["📝","Notes","openNotes"]]
.map(([i,t,f])=>`<button onclick="window.${f}&&${f}()" style="padding:18px 4px;border-radius:19px;color:#fff;background:#12122a;border:1px solid #312e81">
<span style="font-size:40px;display:block">${i}</span>${t}</button>`).join("")}</div>
<button class="bigBtn gold" style="margin-top:15px" onclick="rozInaam()">🎁 Roz Ka Inaam Lo</button>`;
if(n==="Profile")box.innerHTML=`${sirCard()}
<b style="display:block;font-size:22px;margin:19px 0 11px">Avatar Chuno</b>
<div style="display:flex;gap:10px">${["🐼","🦁","🐯","🐱","🤖"].map(a=>`
<button onclick="user.avatar='${a}';save();profileFooter('Profile')" style="flex:1;padding:16px 4px;border-radius:18px;font-size:42px;background:#12122a;border:${user.avatar===a?"3px solid #f59e0b":"1px solid #312e81"}">${a}</button>`).join("")}</div>
<label style="display:block;margin-top:16px"><b>Naam</b>
<input id="pNaam" value="${user.naam}" style="margin-top:8px"></label>
<label style="display:block;margin-top:13px"><b>Sheher</b>
<input id="pSheher" value="${user.sheher}" style="margin-top:8px"></label>
<label style="display:block;margin-top:13px"><b>Phone</b>
<input id="pPhone" value="${user.phone}" placeholder="Phone number" style="margin-top:8px"></label>
<button class="bigBtn" style="margin-top:16px" onclick="profileSave()">✓ Update Profile</button>
<b style="display:block;font-size:21px;margin:19px 0 11px">Mere Badge</b>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;text-align:center">
${[["🏆","Champion"],["🔥","Streak"],["💎","Pro"],["⭐","Star"]].map(([i,t])=>`
<div style="padding:16px 4px;border-radius:18px;background:#12122a;border:1px solid #312e81">
<span style="font-size:44px">${i}</span><b style="display:block;margin-top:8px">${t}</b></div>`).join("")}</div>`;
if(n==="Dukaan")box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<b style="font-size:26px">👑 Dukaan</b>
<span style="padding:10px 16px;border-radius:999px;background:#713f12;color:#fde047;font-weight:bold">🪙 ${user.coin}</span></div>
<div style="padding:20px;border-radius:22px;margin-top:14px;background:linear-gradient(145deg,#312e81,#11112b);border:1px solid #7c3aed">
<b style="color:#fde047">Aaj Ka Offer</b><b style="display:block;font-size:30px;margin:7px 0">Royal Collection</b>
<span>Premium frame par 30% OFF</span><span style="font-size:74px;float:right">👑🖼️</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:15px">
${DUKAAN.map(([naam,icon,daam],i)=>`<div style="padding:16px;border-radius:20px;background:#12122a;border:1px solid #312e81;text-align:center">
<div style="font-size:68px">${icon}</div><b style="display:block;margin:10px 0">${naam}</b>
<b style="color:#fde047">🪙 ${daam}</b>
<button class="bigBtn" style="margin-top:11px;padding:12px" onclick="dukaanKharido(${i})">
${khareeda.includes(i)?"✓ Lagao":"Kharido"}</button></div>`).join("")}</div>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:24px">Meri Rachna</b>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:14px">
${[["📖","Kahani",ginti("meriKahani"),"openStory"],["🎵","Gaana",ginti("mereGaane"),"openMusic"],
["🎮","Game",ginti("mereGames"),"openGame"],["🖼️","Photo",ginti("photoMeri"),"openPhoto"],
["📝","Notes",ginti("mereNotes"),"openNotes"],["📄","Resume",ginti("meraResume"),"openResume"]]
.map(([i,t,c,f])=>`<div style="padding:19px;border-radius:20px;background:#12122a;border:1px solid #312e81">
<span style="font-size:52px">${i}</span><b style="display:block;font-size:20px;margin-top:10px">${t}</b>
<span style="color:#9a9ac2">${c} banaye</span>
<button class="bigBtn" style="margin-top:11px;padding:12px" onclick="window.${f}&&${f}()">Kholo</button></div>`).join("")}</div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Sabki rachna yaha hai</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="postDaalo()">+ Post Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Kahani","Game"].map(t=>`<button onclick="kism='${t}';profileFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #312e81;white-space:nowrap;background:${kism===t?"#d97706":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #312e81">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Meri Post</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#312e81">${x.naam==="Tum"?user.avatar:"🧑"}</span>
<div><b>${x.naam} ✓</b><br><span style="color:#9a9ac2;font-size:13px">${x.kism} · ${x.samay}</span></div></div>
<div style="height:200px;border-radius:18px;display:grid;place-items:center;font-size:92px;margin-top:12px;background:radial-gradient(circle,#7c3aed,#11112b)">${x.icon}</div>
<h3>${x.title}</h3><p style="color:#b9b9d6;line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="postPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};profileFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="postBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`${sirCard()}
${[["🌙 Dark Mode","dark",dark],["🔔 Notification","notif",notif]]
.map(([t,v,on])=>`<button onclick="${v}=!${v};profileFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:12px 0;border-radius:20px;background:#12122a;border:1px solid #312e81;color:#fff;font-size:18px">
<b>${t}</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${on?"#2563eb":"#334155"}">${on?"ON ●":"● OFF"}</span></button>`).join("")}
${[["🌐 Bhasha: Hindi","alert('Bhasha baad me')"],["🔥 Firebase Save","alert('Firebase ab agla step hai bhai')"],
["🚪 Logout","alert('Logout Firebase ke baad hoga')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}
<p style="text-align:center;color:#9a9ac2">Hamara AI · Version 1.0</p>`};
window.profileSave=()=>{user.naam=document.getElementById("pNaam").value.trim()||user.naam;
user.sheher=document.getElementById("pSheher").value.trim()||user.sheher;
user.phone=document.getElementById("pPhone").value.trim();save();
alert("Profile save ho gayi brother");profileFooter("Profile")};
window.rozInaam=()=>{const aaj=new Date().toDateString();
if(localStorage.getItem("inaamDin")===aaj)return alert("Aaj ka inaam mil chuka hai brother");
localStorage.setItem("inaamDin",aaj);user.coin+=100;save();
alert("100 coin mile brother 🪙");profileFooter("Home")};
window.dukaanKharido=i=>{const[naam,icon,daam]=DUKAAN[i];
if(khareeda.includes(i)){user.frame=icon.includes("👑")?"👑":"⭐";save();
alert(naam+" lag gaya");return profileFooter("Profile")}
if(user.coin<daam)return alert("Coin kam hai brother, roz inaam lo");
user.coin-=daam;khareeda.push(i);save();alert(naam+" khareed liya 🎉");profileFooter("Dukaan")};
window.postDaalo=()=>{const title=prompt("Post ka naam likho brother");if(!title)return;
community.unshift({naam:"Tum",kism:"Kahani",icon:"🐼✨",pasand:0,pasandKiya:false,
samay:"Abhi abhi",title,baat:"Meri rachna dekho!",comment:[]});
save();kism="Sab";khula=0;profileFooter("Community")};
window.postPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;
x.pasand+=x.pasandKiya?1:-1;save();profileFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="pc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="postComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#2563eb">➤</button></div></div>`}
window.postComment=i=>{const v=document.getElementById("pc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;profileFooter("Community")};
window.postBaanto=async()=>{if(navigator.share)navigator.share({title:"Hamara AI",text:"Meri post dekho"});
else{await navigator.clipboard?.writeText("Meri post dekho - Hamara AI");alert("Copy ho gaya")}};
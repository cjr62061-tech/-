let halat=JSON.parse(localStorage.getItem("fitness")||"null")||
 {kadam:8432,paani:5,workout:28,streak:12,kcal:642};
let community=JSON.parse(localStorage.getItem("fitCommunity")||"null")||[
 {naam:"Rahul_Pro",kism:"Kadam",icon:"👟",pasand:248,pasandKiya:false,samay:"2 ghante pehle",baat:"Aaj 12,000 kadam poore kiye, subah ki sair best hai!",comment:[["Priya","Kal main bhi chalungi"]]},
 {naam:"PriyaFit",kism:"Workout",icon:"🧘",pasand:512,pasandKiya:false,samay:"5 ghante pehle",baat:"15 minute yoga se din shuru, mann shant rehta hai.",comment:[]}];
let kism="Sab",khula=0,timer=null,second=0,reminder=true;
const save=()=>{localStorage.setItem("fitness",JSON.stringify(halat));
localStorage.setItem("fitCommunity",JSON.stringify(community))};
const EX=[["Push-up","💪","3 x 12"],["Squat","🦵","3 x 15"],["Plank","🧘","3 x 30 sec"],
["Daud","🏃","10 minute"],["Yoga","🧘‍♂️","15 minute"],["Rassi Kood","🪢","5 minute"]];
window.openFitness=()=>{kholoPanel("Fitness AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#16a34a,#065f46)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">💪</span>
<div><b style="font-size:27px">Fitness AI</b><span style="display:block;font-size:14px">Roz thoda, sehat zyada</span></div>
<span style="font-size:46px;margin-left:auto">🐼🏋️</span></div>
<div id="fitBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Workout","🏋️"],["Khana","🍽️"],["Meri","♡"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="ffoot-${n}" onclick="fitnessFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);fitnessFooter("Home")};
window.fitnessFooter=n=>{
["Home","Workout","Khana","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("ffoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#16a34a,#065f46)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("fitBeech");
if(n==="Home")box.innerHTML=`<div style="padding:22px;border-radius:24px;background:linear-gradient(145deg,#16a34a,#065f46)">
<b style="font-size:32px">Aaj fit rehne<br>ka din hai</b><p>AI Panda ke saath workout karo</p>
<span style="font-size:80px;float:right">🐼💪</span>
<button onclick="fitnessFooter('Workout')" style="padding:13px 20px;border-radius:999px;border:none;background:#fff;font-weight:bold">Aaj Shuru Karo →</button></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:13px">
${[["👟 Kadam",halat.kadam.toLocaleString(),"10,000 lakshya"],["🔥 Calorie",halat.kcal+" kcal","800 lakshya"],["💧 Paani",(halat.paani*.25).toFixed(2)+" L",halat.paani+"/8 gilaas"]]
.map(([t,v,b])=>`<div style="padding:16px;border-radius:19px;background:#12122a;border:1px solid #14532d">${t}
<b style="display:block;font-size:24px;margin:8px 0">${v}</b><span style="color:#9a9ac2;font-size:13px">${b}</span></div>`).join("")}</div>
<button class="bigBtn" style="margin-top:12px" onclick="halat.paani=Math.min(8,halat.paani+1);save();fitnessFooter('Home')">💧 + 1 Gilaas Paani</button>
<b style="display:block;font-size:21px;margin:18px 0 11px">Aaj Ke Workout</b>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${EX.slice(0,4).map(([t,i,s])=>`<div style="padding:17px;border-radius:20px;background:#12122a;border:1px solid #14532d">
<span style="font-size:48px">${i}</span><b style="display:block;margin-top:9px">${t}</b>
<span style="color:#9a9ac2">${s}</span></div>`).join("")}</div>`;
if(n==="Workout")box.innerHTML=`<b style="font-size:24px">🏋️ Workout</b>
<div style="padding:20px;border-radius:22px;background:#12122a;border:1px solid #14532d;text-align:center;margin-top:13px">
<b id="timerBox" style="font-size:56px">${Math.floor(second/60)}:${String(second%60).padStart(2,"0")}</b>
<p style="color:#9a9ac2">Timer</p>
<div style="display:flex;gap:9px"><button class="bigBtn" onclick="timerShuru()">▶ Shuru</button>
<button class="bigBtn ghost" onclick="timerRoko()">❚❚ Roko</button>
<button class="bigBtn ghost" onclick="second=0;fitnessFooter('Workout')">↻</button></div></div>
${EX.map(([t,i,s],idx)=>`<div style="display:flex;gap:13px;align-items:center;padding:15px;margin:11px 0;border-radius:19px;background:#12122a;border:1px solid #14532d">
<span style="font-size:46px">${i}</span><div style="flex:1"><b>${t}</b><br><span style="color:#9a9ac2">${s}</span></div>
<button class="bigBtn" style="width:auto;padding:12px 19px" onclick="exerciseHo(${idx})">Ho Gaya ✓</button></div>`).join("")}`;
if(n==="Khana")box.innerHTML=`<div style="padding:20px;border-radius:23px;background:linear-gradient(145deg,#14532d,#11112b);border:1px solid #16a34a">
<b style="font-size:30px">Healthy Thali 🍽️</b><p>Ghar ka khana, poora poshan</p>
<span style="font-size:76px;float:right">🥗</span>
<b>1,240 kcal · 82g Protein</b></div>
<div style="display:flex;justify-content:space-between;align-items:center;padding:16px;margin-top:13px;border-radius:19px;background:#12122a;border:1px solid #14532d">
<div><b>💧 Paani</b><br><span style="color:#9a9ac2">${halat.paani} / 8 gilaas</span></div>
<span style="font-size:27px">${"🥛".repeat(halat.paani)}${"○".repeat(8-halat.paani)}</span>
<button onclick="halat.paani=Math.min(8,halat.paani+1);save();fitnessFooter('Khana')"
style="width:52px;height:52px;border-radius:50%;border:none;background:#0284c7;color:#fff;font-size:25px">+</button></div>
<b style="display:block;font-size:21px;margin:18px 0 11px">Aaj Ke Meals</b>
${[["🌅 Subah","Poha + Sprouts Bowl","320 kcal · 12g Protein","🥣"],
["☀️ Dopahar","Healthy Thali","560 kcal · 28g Protein","🍽️"],
["🌙 Raat","Paneer Soup","360 kcal · 24g Protein","🍲"]].map(([t,naam,b,i])=>`
<div style="display:flex;gap:13px;align-items:center;padding:15px;margin:11px 0;border-radius:19px;background:#12122a;border:1px solid #14532d">
<span style="font-size:52px">${i}</span><div style="flex:1"><span style="color:#86efac">${t}</span>
<b style="display:block">${naam}</b><span style="color:#9a9ac2">${b}</span></div><span style="color:#4ade80;font-size:27px">✓</span></div>`).join("")}
<p style="color:#9a9ac2">Tip: Raat ka khana halka rakho, jaldi so jao.</p>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:24px">Meri Progress</b>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;text-align:center">
${[["🔥 "+halat.streak,"Din Streak"],["🏋️ "+halat.workout,"Workout"],["🏆 5","Badge"]]
.map(([v,t])=>`<div style="padding:17px;border-radius:19px;background:#12122a;border:1px solid #14532d"><b style="font-size:27px">${v}</b><br><span style="color:#9a9ac2;font-size:13px">${t}</span></div>`).join("")}</div>
<b style="display:block;font-size:20px;margin:18px 0 10px">Hafte Ke Kadam</b>
<div style="display:flex;align-items:flex-end;gap:10px;height:150px;padding:16px;border-radius:20px;background:#12122a;border:1px solid #14532d">
${[45,70,55,85,65,95,80].map((h,i)=>`<div style="flex:1;text-align:center">
<div style="height:${h}px;border-radius:9px 9px 0 0;background:linear-gradient(#4ade80,#166534)"></div>
<small>${["S","M","T","W","T","F","S"][i]}</small></div>`).join("")}</div>
<b style="display:block;font-size:20px;margin:18px 0 10px">Badge</b>
<div style="display:flex;gap:10px">${["🏅","🔥","👟","💪","🏆"].map(b=>`
<span style="width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-size:31px;background:#713f12">${b}</span>`).join("")}</div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Saath me fit bano</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="progressDaalo()">+ Apni Progress Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Kadam","Workout"].map(t=>`<button onclick="kism='${t}';fitnessFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #14532d;white-space:nowrap;background:${kism===t?"#16a34a":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #14532d">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Meri Progress</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#14532d">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam}</b><br><span style="color:#9a9ac2;font-size:13px">${x.samay}</span></div></div>
<div style="height:170px;border-radius:18px;display:grid;place-items:center;font-size:88px;margin-top:12px;background:radial-gradient(circle,#22c55e,#11112b)">${x.icon}</div>
<p style="line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="fitPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};fitnessFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="fitBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #14532d">
<span style="font-size:58px">🐼🏋️</span><div><b style="font-size:22px">Khiladi 👑 Level 7</b><br>
<span style="color:#9a9ac2">🔥 ${halat.streak} din streak · ${halat.workout} workout</span></div></div>
<button onclick="reminder=!reminder;fitnessFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:12px 0;border-radius:20px;background:#12122a;border:1px solid #14532d;color:#fff;font-size:18px">
<b>🔔 Reminder</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${reminder?"#0284c7":"#334155"}">${reminder?"●—":"—●"}</span></button>
${[["🎯 Lakshya: 10,000 Kadam","alert('Lakshya set hai')"],["💧 Paani: "+halat.paani+"/8","fitnessFooter('Khana')"],
["⚙️ Setting","alert('Setting baad me')"],["🔥 Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}`};
window.timerShuru=()=>{if(timer)return;timer=setInterval(()=>{second++;
const b=document.getElementById("timerBox");
if(b)b.innerText=Math.floor(second/60)+":"+String(second%60).padStart(2,"0")},1000)};
window.timerRoko=()=>{clearInterval(timer);timer=null};
window.exerciseHo=i=>{halat.workout++;halat.kcal+=40;halat.kadam+=300;save();
alert(EX[i][0]+" ho gaya brother 💪");fitnessFooter("Workout")};
window.progressDaalo=()=>{community.unshift({naam:"Tum",kism:"Kadam",icon:"🐼👟",pasand:0,pasandKiya:false,
samay:"Abhi abhi",baat:"Aaj "+halat.kadam.toLocaleString()+" kadam aur "+halat.workout+" workout poore!",comment:[]});
save();kism="Sab";khula=0;fitnessFooter("Community")};
window.fitPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;save();fitnessFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="fc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="fitComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#16a34a">➤</button></div></div>`}
window.fitComment=i=>{const v=document.getElementById("fc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;fitnessFooter("Community")};
window.fitBaanto=async()=>{if(navigator.share)navigator.share({title:"Fitness AI",text:"Meri progress dekho"});
else{await navigator.clipboard?.writeText("Meri progress dekho - Fitness AI");alert("Copy ho gaya")}};
window.stopFitness=()=>timerRoko();
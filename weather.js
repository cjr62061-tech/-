import { askAI } from "./brain-link.js";
const SHEHER={Jabalpur:[23.18,79.99],Delhi:[28.61,77.21],Mumbai:[19.08,72.88],
Indore:[22.72,75.86],Bhopal:[23.26,77.41],Jaipur:[26.91,75.79],Patna:[25.59,85.14],Lucknow:[26.85,80.95]};
let sheher="Jabalpur", data=null;
let community=JSON.parse(localStorage.getItem("mausamCommunity")||"null")||[
 {naam:"Rahul Sharma",sheher:"Delhi",kism:"Barish",icon:"🌧️",temp:27,pasand:248,pasandKiya:false,samay:"2 ghante pehle",baat:"Delhi me tez barish ho rahi hai, sadak par paani bhar gaya.",comment:[["Priya","Idhar bhi baadal hai"]]},
 {naam:"Priya Verma",sheher:"Mumbai",kism:"Garmi",icon:"☀️",temp:34,pasand:156,pasandKiya:false,samay:"5 ghante pehle",baat:"Mumbai me garmi tez hai, paani peete raho.",comment:[]}];
let kism="Sab",khula=0,alertOn=true,kapdeOn=true,khetiOn=false;
const saveC=()=>localStorage.setItem("mausamCommunity",JSON.stringify(community));
const haal=c=>c===0?["Saaf Dhoop","☀️"]:c<3?["Halke Baadal","⛅"]:c===3?["Baadal Chhaye","☁️"]
:c<50?["Dhundh","🌫️"]:c<70?["Barish","🌧️"]:c<80?["Barf","❄️"]:c<95?["Bochhar","🌦️"]:["Aandhi Barish","⛈️"];
async function mausamLao(){
 const [lat,lon]=SHEHER[sheher];
 try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=Asia%2FKolkata`);
 data=await r.json()}catch(e){data=null}}
window.openWeather=async()=>{kholoPanel("Mausam AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#0369a1,#155e75)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">⛅</span>
<div><b style="font-size:27px">Mausam AI</b><span style="display:block;font-size:14px">Aaj ka mausam, kal ki taiyaari</span></div>
<span style="font-size:46px;margin-left:auto">🐼☂️</span></div>
<div id="mausamBeech" style="padding:14px"><p>Mausam aa raha hai...</p></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Aaj","☀️"],["Hafta","📅"],["Sheher","📍"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="wfoot-${n}" onclick="weatherFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);
await mausamLao();weatherFooter("Home")};
window.weatherFooter=n=>{
["Home","Aaj","Hafta","Sheher","Community","Menu"].forEach(x=>{const b=document.getElementById("wfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#0284c7,#155e75)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("mausamBeech");
const cur=data?.current||{temperature_2m:32,relative_humidity_2m:55,weather_code:1,wind_speed_10m:12};
const [haalNaam,icon]=haal(cur.weather_code);
const din=["Ravivaar","Somvaar","Mangalvaar","Budhvaar","Guruvaar","Shukravaar","Shanivaar"];
if(n==="Home")box.innerHTML=`<div style="padding:22px;border-radius:24px;background:linear-gradient(145deg,#0369a1,#0c4a6e)">
<span>📍 ${sheher}, Bharat</span><span style="font-size:92px;float:right">${icon}</span>
<b style="display:block;font-size:72px">${Math.round(cur.temperature_2m)}°C</b>
<b style="font-size:21px">${haalNaam}</b>
<p>Mehsoos ${Math.round(cur.temperature_2m)+2}° · Zyada ${Math.round(data?.daily?.temperature_2m_max?.[0]||36)}° / Kam ${Math.round(data?.daily?.temperature_2m_min?.[0]||24)}°</p></div>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:13px">
${[["💧 Nami",cur.relative_humidity_2m+"%"],["💨 Hawa",Math.round(cur.wind_speed_10m)+" km/h"],["🌧️ Barish",(data?.hourly?.precipitation_probability?.[12]||20)+"%"]]
.map(([t,v])=>`<div style="padding:16px;border-radius:19px;background:#12122a;border:1px solid #155e75;text-align:center">${t}<b style="display:block;font-size:23px;margin-top:7px">${v}</b></div>`).join("")}</div>
<b style="display:block;font-size:21px;margin:18px 0 11px">Ghante ka Mausam</b>
<div style="display:flex;gap:9px;overflow:auto">${ghanteHtml()}</div>
<button class="bigBtn gold" style="margin-top:15px" onclick="kapdeSalah()">👕 Aaj Kya Pehnu?</button>
<div id="salahBox"></div>`;
if(n==="Aaj")box.innerHTML=`<b style="font-size:22px">📍 ${sheher} · Aaj</b>
<div style="display:flex;gap:9px;overflow:auto;margin-top:14px">${ghanteHtml()}</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:15px">
${[["🌅 Suraj Ugna",(data?.daily?.sunrise?.[0]||"").slice(11,16)||"5:28"],
["🌇 Suraj Doobna",(data?.daily?.sunset?.[0]||"").slice(11,16)||"7:12"],
["💨 Hawa",Math.round(cur.wind_speed_10m)+" km/h"],["💧 Nami",cur.relative_humidity_2m+"%"]]
.map(([t,v])=>`<div style="padding:18px;border-radius:20px;background:#12122a;border:1px solid #155e75">${t}<b style="display:block;font-size:27px;margin-top:8px">${v}</b></div>`).join("")}</div>`;
if(n==="Hafta"){const d=data?.daily;box.innerHTML=`<b style="font-size:22px">7 Din ka Mausam · ${sheher}</b>
${(d?.time||[]).map((t,i)=>{const[h,ic]=haal(d.weather_code[i]);const date=new Date(t);
return `<div style="display:flex;gap:12px;align-items:center;padding:15px;margin:10px 0;border-radius:19px;background:#12122a;border:1px solid #155e75">
<div style="width:92px"><b>${i===0?"Aaj":din[date.getDay()]}</b><br><span style="color:#9a9ac2;font-size:13px">${date.getDate()} taareekh</span></div>
<span style="font-size:38px">${ic}</span><span style="flex:1">${h}</span>
<b>${Math.round(d.temperature_2m_min[i])}°</b>
<div style="width:90px;height:9px;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#f59e0b)"></div>
<b>${Math.round(d.temperature_2m_max[i])}°</b></div>`}).join("")||"<p>Data nahi aaya</p>"}`}
if(n==="Sheher")box.innerHTML=`<b style="font-size:22px">Sheher Chuno</b>
<input placeholder="Sheher khojo..." style="margin:13px 0" oninput="sheherKhojo(this.value)">
<div id="sheherList">${Object.keys(SHEHER).map(sheherCard).join("")}</div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Apne sheher ka mausam batao</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="mausamDaalo()">+ Apna Mausam Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Barish","Garmi","Thand"].map(t=>`<button onclick="kism='${t}';weatherFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #155e75;white-space:nowrap;background:${kism===t?"linear-gradient(145deg,#0284c7,#155e75)":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:16px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #155e75">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Mera Mausam</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#0c4a6e">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div style="flex:1"><b>${x.naam}</b><br><span style="color:#9a9ac2;font-size:13px">📍 ${x.sheher} · ${x.samay}</span></div>
<b style="font-size:30px">${x.icon} ${x.temp}°</b></div>
<p style="line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="mausamPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};weatherFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="mausamBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #155e75">
<span style="font-size:58px">🐼☂️</span><div><b style="font-size:21px">Khiladi</b><br>
<span style="color:#9a9ac2">📍 ${sheher} · ${Math.round(cur.temperature_2m)}°C</span></div></div>
${[["🌧️ Barish Alert","alertOn",alertOn],["👕 Kapde Salah","kapdeOn",kapdeOn],["🌾 Kheti Salah","khetiOn",khetiOn]]
.map(([t,v,on])=>`<button onclick="${v}=!${v};weatherFooter('Menu')" style="display:flex;justify-content:space-between;align-items:center;width:100%;padding:17px;margin:10px 0;border-radius:20px;background:#12122a;border:1px solid #155e75;color:#fff;font-size:18px">
<b>${t}</b><span style="width:66px;height:38px;border-radius:999px;display:grid;place-items:center;background:${on?"#0284c7":"#334155"}">${on?"●—":"—●"}</span></button>`).join("")}
<button class="bigBtn ghost" onclick="khetiSalah()">🌾 Kheti Salah Lo</button>
<button class="bigBtn ghost" onclick="alert('Firebase last me lagega bhai')">Firebase Save</button>
<div id="mausamMenuAndar"></div>`};
function ghanteHtml(){const h=data?.hourly;if(!h)return "<p>Data nahi aaya</p>";
const abhi=new Date().getHours();
return h.time.slice(abhi,abhi+10).map((t,i)=>{const[_,ic]=haal(h.weather_code[abhi+i]);
return `<div style="min-width:78px;text-align:center;padding:15px 6px;border-radius:18px;background:${i===0?"#0c4a6e":"#12122a"};border:1px solid #155e75">
<span style="color:#9a9ac2">${i===0?"Abhi":t.slice(11,16)}</span>
<span style="font-size:38px;display:block;margin:8px 0">${ic}</span>
<b>${Math.round(h.temperature_2m[abhi+i])}°</b><br>
<small style="color:#38bdf8">💧${h.precipitation_probability?.[abhi+i]||0}%</small></div>`}).join("")}
function sheherCard(s){return `<div onclick="sheherBadlo('${s}')" style="display:flex;gap:13px;align-items:center;padding:16px;margin:10px 0;border-radius:19px;background:#12122a;border:1px solid ${s===sheher?"#38bdf8":"#155e75"};cursor:pointer">
<span style="font-size:42px">📍</span><div style="flex:1"><b style="font-size:19px">${s}</b><br>
<span style="color:#9a9ac2;font-size:13px">${s===sheher?"Abhi chuna hai":"Dabao mausam dekho"}</span></div><b>›</b></div>`}
window.sheherKhojo=v=>{document.getElementById("sheherList").innerHTML=
Object.keys(SHEHER).filter(s=>s.toLowerCase().includes(v.toLowerCase())).map(sheherCard).join("")};
window.sheherBadlo=async s=>{sheher=s;await mausamLao();weatherFooter("Home")};
window.kapdeSalah=async()=>{const box=document.getElementById("salahBox");
box.innerHTML="<p>Salah aa rahi hai...</p>";
const t=Math.round(data?.current?.temperature_2m||32);
box.innerHTML=`<div style="padding:16px;border-radius:19px;background:#0c4a6e;line-height:1.7">
👕 ${t>32?"Halke kapde pehno, paani saath rakho":t>24?"Aaram wale kapde thik rahenge":t>16?"Halki jacket le lo":"Garam kapde pehno"}
${(data?.hourly?.precipitation_probability?.[12]||0)>40?"<br>☂️ Chhata zaroor le jana, barish ho sakti hai":""}</div>`};
window.khetiSalah=async()=>{const box=document.getElementById("mausamMenuAndar");
box.innerHTML="<p>Salah aa rahi hai...</p>";
try{const j=await askAI(sheher+" ke mausam par kheti ki 3 salah Hindi me do");
box.innerHTML=`<p style="white-space:pre-wrap;line-height:1.75">${j}</p>`}
catch(e){box.innerHTML="<p>Barish se pehle fasal dhak lo, paani ka dhyaan rakho.</p>"}};
window.mausamDaalo=()=>{const cur=data?.current;const[h,ic]=haal(cur?.weather_code||1);
community.unshift({naam:"Tum",sheher,kism:ic==="🌧️"?"Barish":(cur?.temperature_2m||30)>32?"Garmi":"Thand",
icon:ic,temp:Math.round(cur?.temperature_2m||32),pasand:0,pasandKiya:false,samay:"Abhi abhi",
baat:sheher+" me abhi "+h+" hai, "+Math.round(cur?.temperature_2m||32)+" degree.",comment:[]});
saveC();kism="Sab";khula=0;alert("Mausam Community me chala gaya");weatherFooter("Community")};
window.mausamPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;saveC();weatherFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="mc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="mausamComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#0284c7">➤</button></div></div>`}
window.mausamComment=i=>{const v=document.getElementById("mc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);saveC();khula=i;weatherFooter("Community")};
window.mausamBaanto=async()=>{const b=sheher+" ka mausam dekho - Mausam AI";
if(navigator.share)navigator.share({title:"Mausam AI",text:b});
else{await navigator.clipboard?.writeText(b);alert("Copy ho gaya")}};
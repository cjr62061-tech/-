let photoSrc=null, roshni=110, rang=115, tez=110, ghuma=0, sticker="", likha="";
let filterNaam="Asli";
const FILTER={"Asli":"","Garam":"sepia(.45) saturate(1.4)","Thanda":"hue-rotate(25deg) saturate(1.2)",
"Kaala":"grayscale(1)","Sunehra":"sepia(.7) contrast(1.15)","Gulabi":"hue-rotate(-25deg) saturate(1.6)"};
let meriPhoto=JSON.parse(localStorage.getItem("photoMeri")||"[]");
let community=JSON.parse(localStorage.getItem("photoCommunity")||"null")||[
 {naam:"Rahul Sharma",jagah:"Jaipur",kism:"Janwar",icon:"🐯",rang:"#14532d",pasand:1200,pasandKiya:false,samay:"2 ghante pehle",baat:"Aaj subah Ranthambore mein dikha ye shandar bagh!",comment:[["Priya","Kya photo hai!"]]},
 {naam:"Priya Verma",jagah:"Udaipur",kism:"Jagah",icon:"🌅🏰",rang:"#7c2d12",pasand:986,pasandKiya:false,samay:"5 ghante pehle",baat:"Shaam ke time Pichola Lake ka nazara.",comment:[]}];
let kism="Sab",khula=0;
const saveM=()=>localStorage.setItem("photoMeri",JSON.stringify(meriPhoto.slice(0,20)));
const saveC=()=>localStorage.setItem("photoCommunity",JSON.stringify(community));
const stylePhoto=()=>`filter:brightness(${roshni}%) saturate(${rang}%) contrast(${tez}%) ${FILTER[filterNaam]};transform:rotate(${ghuma}deg)`;
function dikhao(h=300){return photoSrc?`<div style="position:relative;overflow:hidden;border-radius:20px">
<img src="${photoSrc}" style="width:100%;height:${h}px;object-fit:cover;${stylePhoto()}">
<span style="position:absolute;top:12px;right:14px;font-size:52px">${sticker}</span>
<b style="position:absolute;left:14px;bottom:14px;font-size:26px;text-shadow:0 2px 8px #000">${likha}</b></div>`
:`<div style="height:${h}px;border-radius:20px;display:grid;place-items:center;font-size:96px;background:radial-gradient(circle,#ec4899,#312e81)">🐼🏖️</div>`}
window.openPhoto=()=>{kholoPanel("Photo AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#db2777,#6d28d9)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">🖼️</span>
<div><b style="font-size:27px">Photo AI</b><span style="display:block;font-size:14px">Photo sajao, sabko dikhao</span></div>
<span style="font-size:46px;margin-left:auto">🐼</span></div>
<div id="photoBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Edit","✦"],["Filter","🎨"],["Meri","♡"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="phfoot-${n}" onclick="photoFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);photoFooter("Home")};
window.photoFooter=n=>{
["Home","Edit","Filter","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("phfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#a855f7,#6d28d9)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("photoBeech");
if(n==="Home")box.innerHTML=`<div style="padding:22px;border-radius:24px;background:linear-gradient(145deg,#db2777,#6d28d9)">
<b style="font-size:33px">Photo sajao,<br><span style="color:#fde047">star banao</span></b>
<p>Filter, sticker, text sab ek jagah</p><span style="font-size:80px;float:right">🐼📷</span>
<button onclick="photoFooter('Edit')" style="padding:13px 20px;border-radius:999px;border:none;background:#fff;font-weight:bold">Edit Shuru Karo →</button></div>
<b style="display:block;font-size:21px;margin:18px 0 11px">Tools</b>
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
${[["✂️","Crop"],["🎨","Filter"],["T","Text"],["😊","Sticker"]].map(([i,t])=>`
<button onclick="photoFooter('${t==="Filter"?"Filter":"Edit"}')" style="padding:19px 4px;border-radius:20px;color:#fff;background:#12122a;border:1px solid #4c3a8a">
<span style="font-size:38px;display:block">${i}</span>${t}</button>`).join("")}</div>
<b style="display:block;font-size:21px;margin:19px 0 11px">Meri Photo</b>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
${meriPhoto.slice(0,3).map(p=>`<img src="${p}" style="width:100%;height:110px;object-fit:cover;border-radius:15px">`).join("")||"<p style='color:#9a9ac2'>Abhi koi photo nahi</p>"}</div>`;
if(n==="Edit")box.innerHTML=`${dikhao(330)}
<input type="file" accept="image/*" onchange="photoChuni(this)" style="margin-top:13px">
${[["Roshni","roshni"],["Rang","rang"],["Tez","tez"]].map(([t,v])=>`
<p style="margin:15px 0 5px">${t} <b style="float:right">${eval(v)}</b></p>
<input type="range" min="50" max="180" value="${eval(v)}" oninput="${v}=this.value;photoFooter('Edit')">`).join("")}
<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:14px">
<button class="bigBtn ghost" onclick="alert('Crop jald aayega')">✂️ Crop</button>
<button class="bigBtn ghost" onclick="ghuma=(ghuma+90)%360;photoFooter('Edit')">↻ Ghumao</button>
<button class="bigBtn ghost" onclick="likha=prompt('Photo par kya likhu?')||'';photoFooter('Edit')">T Text</button>
<button class="bigBtn ghost" onclick="sticker=sticker?'':'⭐';photoFooter('Edit')">😊 Sticker</button></div>
<button class="bigBtn gold" style="margin-top:12px" onclick="photoSave()">⬇ Save Karo</button>`;
if(n==="Filter")box.innerHTML=`${dikhao(300)}
<b style="display:block;font-size:21px;margin:17px 0 11px">Filter Chuno</b>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px">
${Object.keys(FILTER).map(f=>`<button onclick="filterNaam='${f}';photoFooter('Filter')"
style="padding:8px;border-radius:18px;color:#fff;background:#12122a;border:${filterNaam===f?"3px solid #ec4899":"1px solid #33335c"}">
<div style="height:95px;border-radius:12px;display:grid;place-items:center;font-size:52px;background:linear-gradient(145deg,#ec4899,#312e81);filter:${FILTER[f]}">🐼</div>
<b style="display:block;margin-top:8px">${f}</b></button>`).join("")}</div>
<button class="bigBtn gold" style="margin-top:15px" onclick="photoFooter('Edit')">Edit Me Jao →</button>`;
if(n==="Meri")box.innerHTML=`<b style="font-size:21px">Meri Edits · ${meriPhoto.length}</b>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
${meriPhoto.map((p,i)=>`<div style="padding:9px;border-radius:19px;background:#12122a;border:1px solid #33335c">
<img src="${p}" style="width:100%;height:155px;object-fit:cover;border-radius:14px">
<div style="display:flex;gap:7px;margin-top:9px">
<button class="bigBtn" onclick="photoSrc='${p}';photoFooter('Edit')">Edit</button>
<button class="bigBtn ghost" onclick="communityDaalo(${i})">Community</button>
<button class="bigBtn ghost" onclick="meriPhoto.splice(${i},1);saveM();photoFooter('Meri')">✕</button>
</div></div>`).join("")||"<p>Photo edit karke save karo brother</p>"}</div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Roz ki photos, janwaron aur jagahon ki kahaniyan</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="photoFooter('Meri')">+ Apni Photo Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Janwar","Jagah"].map(t=>`<button onclick="kism='${t}';photoFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #4c3a8a;white-space:nowrap;background:${kism===t?"linear-gradient(145deg,#a855f7,#6d28d9)":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #33335c">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Meri Photo</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#831843">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam} ✓</b><br><span style="color:#9a9ac2;font-size:13px">${x.jagah} · ${x.samay}</span></div></div>
${x.src?`<img src="${x.src}" style="width:100%;height:280px;object-fit:cover;border-radius:18px;margin-top:12px">`
:`<div style="height:260px;border-radius:18px;display:grid;place-items:center;font-size:100px;margin-top:12px;background:radial-gradient(circle,#ec4899,${x.rang})">${x.icon}</div>`}
<p style="line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="photoPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};photoFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="photoBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">🐼📷</span><div><b style="font-size:21px">Khiladi</b><br>
<span style="color:#9a9ac2">${meriPhoto.length} photo edit ki</span></div></div>
${[["Background Hatao","alert('Library se hoga, baad me')"],["Wallpaper Banao","photoFooter('Edit')"],
["Community Dekho","photoFooter('Community')"],["Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}`};
window.photoChuni=input=>{const f=input.files[0];if(!f)return;
const r=new FileReader();r.onload=()=>{photoSrc=r.result;photoFooter("Edit")};r.readAsDataURL(f)};
window.photoSave=()=>{if(!photoSrc)return alert("Pehle photo chuno brother");
const img=new Image();img.onload=()=>{const c=document.createElement("canvas");
c.width=img.width;c.height=img.height;const x=c.getContext("2d");
x.filter=`brightness(${roshni}%) saturate(${rang}%) contrast(${tez}%) ${FILTER[filterNaam]}`;
x.drawImage(img,0,0);x.font="bold 48px Arial";x.fillStyle="#fff";x.fillText(likha,30,c.height-30);
x.font="70px Arial";x.fillText(sticker,c.width-100,90);
const src=c.toDataURL("image/jpeg",.9);meriPhoto.unshift(src);saveM();
const a=document.createElement("a");a.href=src;a.download="hamara-photo.jpg";a.click();
alert("Photo save ho gayi brother");photoFooter("Meri")};img.src=photoSrc};
window.communityDaalo=i=>{community.unshift({naam:"Tum",jagah:"Jabalpur",kism:"Janwar",icon:"🐼",rang:"#831843",
pasand:0,pasandKiya:false,samay:"Abhi abhi",baat:"Meri edit ki hui photo",src:meriPhoto[i],comment:[]});
saveC();kism="Sab";khula=0;alert("Photo Community me chali gayi");photoFooter("Community")};
window.photoPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;saveC();photoFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="phc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="photoComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:linear-gradient(145deg,#ec4899,#6d28d9)">➤</button></div></div>`}
window.photoComment=i=>{const v=document.getElementById("phc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);saveC();khula=i;photoFooter("Community")};
window.photoBaanto=async()=>{if(navigator.share)navigator.share({title:"Photo AI",text:"Meri photo dekho"});
else{await navigator.clipboard?.writeText("Meri photo dekho - Photo AI");alert("Copy ho gaya")}};
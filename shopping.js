let samaan=[
 {naam:"Running Shoes",kism:"Kapde",icon:"👟",daam:999,purana:1999,star:"4.5"},
 {naam:"Smart Watch",kism:"Phone",icon:"⌚",daam:1499,purana:2999,star:"4.4"},
 {naam:"Earbuds",kism:"Phone",icon:"🎧",daam:799,purana:1599,star:"4.3"},
 {naam:"T-Shirt",kism:"Kapde",icon:"👕",daam:499,purana:999,star:"4.2"},
 {naam:"School Bag",kism:"Kapde",icon:"🎒",daam:699,purana:1299,star:"4.6"},
 {naam:"Paani Bottle",kism:"Khana",icon:"🍶",daam:299,purana:599,star:"4.4"}];
let tokri=JSON.parse(localStorage.getItem("tokri")||"{}");
let orders=JSON.parse(localStorage.getItem("orders")||"null")||[
 {naam:"Earbuds",icon:"🎧",daam:799,halat:"Delivered"},
 {naam:"T-Shirt",icon:"👕",daam:499,halat:"On The Way"}];
let pasand=JSON.parse(localStorage.getItem("shopPasand")||"[0,1]");
let community=JSON.parse(localStorage.getItem("shopCommunity")||"null")||[
 {naam:"Rahul Sharma",kism:"Kapde",icon:"👟",daam:999,pasand:248,pasandKiya:false,samay:"2 ghante pehle",baat:"Shoes bahut aaramdayak hai, daudne me maza aaya.",comment:[["Priya","Size sahi aaya?"]]},
 {naam:"Priya Verma",kism:"Phone",icon:"⌚",daam:1499,pasand:156,pasandKiya:false,samay:"5 ghante pehle",baat:"Watch ki battery 7 din chalti hai.",comment:[]}];
let kism="Sab",khula=0,coupon=false;
const save=()=>{localStorage.setItem("tokri",JSON.stringify(tokri));
localStorage.setItem("orders",JSON.stringify(orders));
localStorage.setItem("shopPasand",JSON.stringify(pasand));
localStorage.setItem("shopCommunity",JSON.stringify(community))};
const kul=()=>Object.entries(tokri).reduce((j,[i,n])=>j+samaan[i].daam*n,0);
function card(x,i){return `<div style="padding:11px;border-radius:19px;background:#12122a;border:1px solid #33335c">
<div style="height:125px;border-radius:15px;display:grid;place-items:center;font-size:68px;background:radial-gradient(circle,#f59e0b,#312e81);position:relative">${x.icon}
<button onclick="pasandBadlo(${i})" style="position:absolute;top:8px;right:8px;background:none;border:none;font-size:24px;color:${pasand.includes(i)?"#ec4899":"#fff"}">${pasand.includes(i)?"♥":"♡"}</button>
<span style="position:absolute;left:8px;bottom:8px;padding:5px 9px;border-radius:8px;background:#16a34a;font-size:12px">${Math.round((1-x.daam/x.purana)*100)}% OFF</span></div>
<b style="display:block;margin-top:10px">${x.naam}</b>
<span style="color:#fbbf24">⭐ ${x.star}</span><br>
<b style="font-size:20px">₹${x.daam}</b> <s style="color:#9a9ac2">₹${x.purana}</s>
<button class="bigBtn gold" style="margin-top:9px;padding:12px" onclick="tokriDaalo(${i})">🧺 Tokri Me Daalo</button></div>`}
window.openShopping=()=>{kholoPanel("Shopping AI",`
<div style="border-radius:24px;overflow:hidden;background:#0d0d24">
<div style="display:flex;gap:13px;align-items:center;padding:17px;background:linear-gradient(145deg,#ea580c,#c2410c)">
<span style="width:56px;height:56px;border-radius:17px;display:grid;place-items:center;font-size:34px;background:#fff">🛍️</span>
<div><b style="font-size:27px">Shopping AI</b><span style="display:block;font-size:14px">Sasta samaan, ghar baithe</span></div>
<span style="font-size:46px;margin-left:auto">🐼🧺</span></div>
<div id="shopBeech" style="padding:14px"></div>
<div style="display:grid;grid-template-columns:repeat(6,1fr);background:rgba(8,8,20,.96);padding:8px 2px">
${[["Home","⌂"],["Samaan","▦"],["Tokri","🧺"],["Meri","♡"],["Community","👥"],["Menu","☰"]].map(([n,i])=>`
<button id="sfoot-${n}" onclick="shopFooter('${n}')" style="background:none;border:none;color:#cfcfe8;font-size:11px;padding:7px 0;border-radius:14px">
<span style="font-size:18px;display:block">${i}</span>${n}</button>`).join("")}
</div></div>`);shopFooter("Home")};
window.shopFooter=n=>{
["Home","Samaan","Tokri","Meri","Community","Menu"].forEach(x=>{const b=document.getElementById("sfoot-"+x);
if(b){b.style.background=x===n?"linear-gradient(145deg,#ea580c,#c2410c)":"none";b.style.color=x===n?"#fff":"#cfcfe8"}});
const box=document.getElementById("shopBeech");
if(n==="Home")box.innerHTML=`<input placeholder="Samaan khojo..." oninput="samaanKhojo(this.value)">
<div style="padding:21px;border-radius:23px;margin-top:13px;background:linear-gradient(145deg,#ea580c,#f59e0b)">
<b style="font-size:32px">50% TAK OFF</b><p>Aaj ki badi sale, jaldi karo</p>
<span style="font-size:76px;float:right">🐼🛍️</span>
<button onclick="shopFooter('Samaan')" style="padding:12px 19px;border-radius:999px;border:none;background:#fff;font-weight:bold">Abhi Kharido →</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Kapde","Phone","Khana"].map(t=>`<button onclick="kism='${t}';shopFooter('Samaan')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7c2d12;background:#17172b;white-space:nowrap">${t}</button>`).join("")}</div>
<b style="display:block;font-size:21px;margin-bottom:11px">Aaj Ki Deal</b>
<div id="samaanGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${samaan.map(card).join("")}</div>`;
if(n==="Samaan"){const list=samaan.map((x,i)=>({x,i})).filter(({x})=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<b style="font-size:23px">Samaan</b>
<input placeholder="Samaan khojo..." style="margin:13px 0" oninput="samaanKhojo(this.value)">
<div style="display:flex;gap:8px;overflow:auto;margin-bottom:13px">
${["Sab","Kapde","Phone","Khana"].map(t=>`<button onclick="kism='${t}';shopFooter('Samaan')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7c2d12;white-space:nowrap;background:${kism===t?"#ea580c":"#17172b"}">${t}</button>`).join("")}</div>
<div id="samaanGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${list.map(({x,i})=>card(x,i)).join("")}</div>`}
if(n==="Tokri"){const items=Object.entries(tokri).filter(([i,c])=>c>0);
const jod=kul(),delivery=jod>=999||!jod?0:79,chhoot=coupon?200:0;
box.innerHTML=`<b style="font-size:24px">🧺 Meri Tokri · ${items.length} items</b>
<div style="padding:15px;border-radius:18px;background:#12122a;border:1px solid #7c2d12;margin-top:13px">
🎁 ₹999+ par FREE Delivery ${jod>=999?"mil gayi!":"· ₹"+(999-jod)+" aur jodo"}
<div style="height:10px;background:#333;border-radius:99px;margin-top:11px">
<div style="height:10px;width:${Math.min(100,jod/999*100)}%;border-radius:99px;background:#f59e0b"></div></div></div>
${items.map(([i,c])=>`<div style="display:flex;gap:13px;align-items:center;padding:14px;margin:11px 0;border-radius:19px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">${samaan[i].icon}</span>
<div style="flex:1"><b>${samaan[i].naam}</b><br><b style="color:#fbbf24">₹${samaan[i].daam}</b>
<s style="color:#9a9ac2">₹${samaan[i].purana}</s></div>
<button onclick="tokriBadlo(${i},-1)" style="width:44px;height:44px;border-radius:50%;border:1px solid #4c3a8a;background:none;color:#fff">−</button>
<b>${c}</b>
<button onclick="tokriBadlo(${i},1)" style="width:44px;height:44px;border-radius:50%;border:none;background:#f59e0b;font-size:20px">+</button></div>`).join("")||"<p>Tokri khali hai brother</p>"}
<button class="bigBtn ghost" onclick="coupon=true;shopFooter('Tokri')">🎟️ TOKRI200 · ₹200 OFF ${coupon?"✓":"Lagao"}</button>
<div style="padding:17px;border-radius:20px;background:#12122a;border:1px solid #33335c;margin-top:13px;line-height:2">
<b style="font-size:20px">Bill Details</b><br>
Keemat <span style="float:right">₹${jod}</span><br>
Coupon <span style="float:right;color:#4ade80">− ₹${chhoot}</span><br>
Delivery <span style="float:right">${delivery?"₹79":"FREE"}</span><hr>
<b style="font-size:22px">Total <span style="float:right">₹${Math.max(0,jod+delivery-chhoot)}</span></b></div>
<button class="bigBtn gold" style="margin-top:13px" onclick="orderKaro()">Order Karo →</button>`}
if(n==="Meri")box.innerHTML=`<b style="font-size:23px">Mere Orders · ${orders.length}</b>
${orders.map(o=>`<div style="display:flex;gap:13px;align-items:center;padding:15px;margin:11px 0;border-radius:19px;background:#12122a;border:1px solid #33335c">
<span style="font-size:56px">${o.icon}</span><div style="flex:1"><b>${o.naam}</b><br>
<span style="color:#9a9ac2">₹${o.daam}</span></div>
<span style="padding:8px 13px;border-radius:999px;background:${o.halat==="Delivered"?"#14532d":"#713f12"}">${o.halat}</span></div>`).join("")}
<b style="display:block;font-size:21px;margin:18px 0 11px">❤️ Meri Pasand</b>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:11px">
${pasand.map(i=>card(samaan[i],i)).join("")}</div>`;
if(n==="Community"){const list=community.map((x,i)=>({...x,asli:i})).filter(x=>kism==="Sab"||x.kism===kism);
box.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center">
<div><b style="font-size:28px">Community</b><p style="color:#9a9ac2;margin:3px 0">Deal aur review sabke</p></div>
<button class="bigBtn gold" style="width:auto;padding:12px 15px" onclick="reviewDaalo()">+ Apna Review Daalo</button></div>
<div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
${["Sab","Kapde","Phone"].map(t=>`<button onclick="kism='${t}';shopFooter('Community')"
style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;border:1px solid #7c2d12;white-space:nowrap;background:${kism===t?"#ea580c":"#17172b"}">${t}</button>`).join("")}</div>
${list.map(x=>`<div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;border:1px solid #33335c">
${x.naam==="Tum"?`<span style="padding:7px 13px;border-radius:999px;background:#f59e0b;color:#111;font-size:12px;font-weight:bold">★ Mera Review</span>`:""}
<div style="display:flex;gap:11px;align-items:center;margin-top:10px">
<span style="width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#7c2d12">${x.naam==="Tum"?"🐼":"🧑"}</span>
<div><b>${x.naam}</b><br><span style="color:#9a9ac2;font-size:13px">${x.samay}</span></div></div>
<div style="height:200px;border-radius:18px;display:grid;place-items:center;font-size:92px;margin-top:12px;background:radial-gradient(circle,#f59e0b,#312e81)">${x.icon}</div>
<b style="display:block;margin-top:11px;font-size:20px">₹${x.daam}</b>
<p style="line-height:1.65">${x.baat}</p>
<div style="display:flex;gap:17px;align-items:center">
<button onclick="shopPasand(${x.asli})" style="background:none;border:none;color:#fff"><span style="color:#ec4899;font-size:23px">${x.pasandKiya?"♥":"♡"}</span> ${x.pasand}</button>
<button onclick="khula=khula===${x.asli}?-1:${x.asli};shopFooter('Community')" style="background:none;border:none;color:#fff">💬 ${x.comment.length}</button>
<button onclick="shopBaanto()" style="background:none;border:none;color:#fff">➦ Share</button></div>
<div>${khula===x.asli?commentHtml(x):""}</div></div>`).join("")}`}
if(n==="Menu")box.innerHTML=`<div style="display:flex;gap:14px;align-items:center;padding:17px;border-radius:22px;background:#12122a;border:1px solid #33335c">
<span style="font-size:58px">🐼👑</span><div><b style="font-size:22px">Khiladi</b><br>
<span style="color:#9a9ac2">Wallet ₹1,250 · Coins 2,840</span></div></div>
${[["📍 Address: Jabalpur","alert('Address baad me')"],["🎟️ Coupon: TOKRI200","coupon=true;shopFooter('Tokri')"],
["📦 Order History","shopFooter('Meri')"],["⚙️ Setting","alert('Setting baad me')"],
["🔥 Firebase Save","alert('Firebase last me lagega bhai')"]]
.map(([t,f])=>`<button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>`).join("")}`};
window.samaanKhojo=v=>{document.getElementById("samaanGrid").innerHTML=
samaan.map((x,i)=>({x,i})).filter(({x})=>x.naam.toLowerCase().includes(v.toLowerCase()))
.map(({x,i})=>card(x,i)).join("")};
window.tokriDaalo=i=>{tokri[i]=(tokri[i]||0)+1;save();alert(samaan[i].naam+" tokri me gaya")};
window.tokriBadlo=(i,d)=>{tokri[i]=Math.max(0,(tokri[i]||0)+d);save();shopFooter("Tokri")};
window.pasandBadlo=i=>{pasand=pasand.includes(i)?pasand.filter(x=>x!==i):[...pasand,i];save();shopFooter("Samaan")};
window.orderKaro=()=>{const items=Object.entries(tokri).filter(([i,c])=>c>0);
if(!items.length)return alert("Tokri khali hai brother");
items.forEach(([i])=>orders.unshift({naam:samaan[i].naam,icon:samaan[i].icon,daam:samaan[i].daam,halat:"On The Way"}));
tokri={};coupon=false;save();alert("Order ho gaya brother 🎉");shopFooter("Meri")};
window.reviewDaalo=()=>{const baat=prompt("Apna review likho brother");if(!baat)return;
community.unshift({naam:"Tum",kism:"Kapde",icon:"👟",daam:999,pasand:0,pasandKiya:false,samay:"Abhi abhi",baat,comment:[]});
save();kism="Sab";khula=0;shopFooter("Community")};
window.shopPasand=i=>{const x=community[i];x.pasandKiya=!x.pasandKiya;x.pasand+=x.pasandKiya?1:-1;save();shopFooter("Community")};
function commentHtml(x){const i=community.indexOf(x);return `<div style="margin-top:13px;padding-top:11px;border-top:1px solid #ffffff22">
${x.comment.map(([n,b])=>`<p><b>${n}</b> &nbsp;${b}</p>`).join("")}
<div style="display:flex;gap:9px"><input id="sc-${i}" placeholder="Comment likho..." style="flex:1">
<button onclick="shopComment(${i})" style="width:52px;height:52px;border-radius:50%;border:none;color:#fff;background:#ea580c">➤</button></div></div>`}
window.shopComment=i=>{const v=document.getElementById("sc-"+i).value.trim();if(!v)return;
community[i].comment.push(["Tum",v]);save();khula=i;shopFooter("Community")};
window.shopBaanto=async()=>{if(navigator.share)navigator.share({title:"Shopping AI",text:"Ye deal dekho"});
else{await navigator.clipboard?.writeText("Ye deal dekho - Shopping AI");alert("Copy ho gaya")}};
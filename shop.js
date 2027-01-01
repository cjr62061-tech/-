const SAAMAN = [
  { key:"gola", naam:"Pakdo Gola", kism:"Gole", daam:20, icon:"🔴",
    baat:"Janwar pakadne ke liye gola phenko." },
  { key:"badaGola", naam:"Bada Gola", kism:"Gole", daam:60, icon:"🔵",
    baat:"Pakadne ka chance zyada hota hai." },
  { key:"dawa", naam:"Dawa", kism:"Dawa", daam:35, icon:"🧪",
    baat:"Ladai me jaan bhar deti hai." },
  { key:"gift", naam:"Gift Dabba", kism:"Gift", daam:120, icon:"🎁",
    baat:"Kholo toh andar coin niklenge." },
  { key:"goli", naam:"Level Goli", kism:"Dawa", daam:150, icon:"🍬",
    baat:"Main janwar ka Level badha deti hai." },
  { key:"styleRumal", naam:"Laal Rumal", kism:"Style", daam:80, icon:"🧣",
    baat:"Main janwar ko pehnao." },
  { key:"styleTopi", naam:"Neeli Topi", kism:"Style", daam:80, icon:"🧢",
    baat:"Main janwar ko pehnao." },
  { key:"styleTaj", naam:"Sunehra Taj", kism:"Style", daam:250, icon:"👑",
    baat:"Raja wala style." }
];

let shopKism = "Sab", chunaSaaman = SAAMAN[0], kitne = 1;
let orderList = JSON.parse(localStorage.getItem("shopOrder") || "[]");
let kamai = parseInt(localStorage.getItem("shopKamai") || "0");

const haalPadho = () => JSON.parse(localStorage.getItem("janwarDuniya") || "null") || {
  coin:500, xp:0, level:1, team:[], pakde:[],
  bag:{gola:20,badaGola:5,dawa:8,gift:2,goli:3},
  kapda:0xe53935, ladki:false, style:"koi nahi"
};
const haalSave = h => localStorage.setItem("janwarDuniya", JSON.stringify(h));

window.openShop = () => {
  kholoPanel("Dukaan", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#22c55e,#f97316)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f6cd.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:24px;display:block">Dukaan</b>
          <span style="opacity:.95;font-size:14px">Kharido becho coin se</span>
        </div>
        <b id="shopCoin" style="margin-left:auto;padding:9px 15px;border-radius:999px;
           background:rgba(0,0,0,.35)"></b>
      </div>
      <div id="shopBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Home","⌂"],["Saaman","🛍"],["Meri","⌂"],["Order","▤"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="shopfoot-${n}" onclick="shopFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:12px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  coinDikhao();
  shopFooter("Home");
};

function coinDikhao(){
  const b = document.getElementById("shopCoin");
  if(b) b.innerText = "🪙 " + haalPadho().coin;
}

window.shopFooter = n => {
  ["Home","Saaman","Meri","Order","Menu"].forEach(x => {
    const b = document.getElementById("shopfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  coinDikhao();
  const box = document.getElementById("shopBeech");
  const haal = haalPadho();

  if(n === "Home"){
    const list = SAAMAN.filter(s => shopKism === "Sab" || s.kism === shopKism);
    box.innerHTML = `
      <input placeholder="Saaman dhundo" oninput="shopDhundo(this.value)">
      <div style="display:flex;gap:8px;overflow:auto;margin:13px 0">
        ${["Sab","Gole","Dawa","Style","Gift"].map(k => `
          <button onclick="shopKism='${k}';shopFooter('Home')"
            style="padding:11px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${shopKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      <div id="saamanGrid" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        ${list.map(saamanCard).join("")}
      </div>`;
  }

  if(n === "Saaman"){
    const s = chunaSaaman;
    box.innerHTML = `
      <div style="text-align:center;padding:28px;border-radius:24px;
           background:radial-gradient(circle at 50% 40%,#312e81,#11112b 74%)">
        <div style="font-size:120px">${s.icon}</div>
      </div>
      <h2 style="margin:16px 0 4px">${s.naam}</h2>
      <p style="color:#9a9ac2;margin:0">${s.baat}</p>
      <div style="display:flex;align-items:center;gap:14px;margin:17px 0">
        <b style="font-size:28px;color:#ffd54d">🪙 ${s.daam} coin</b>
        <span style="margin-left:auto;display:flex;align-items:center;gap:13px">
          <button onclick="kitneBadlo(-1)" style="width:44px;height:44px;
            border-radius:50%;border:1px solid #4c3a8a;background:#17172b;
            color:#fff;font-size:21px">−</button>
          <b style="font-size:20px">${kitne}</b>
          <button onclick="kitneBadlo(1)" style="width:44px;height:44px;
            border-radius:50%;border:none;color:#fff;font-size:21px;
            background:linear-gradient(145deg,#a855f7,#6d28d9)">+</button>
        </span>
      </div>
      <button class="bigBtn gold" onclick="kharidLiya()">
        Kharido · ${s.daam * kitne} coin</button>
      <p style="text-align:center;color:#9a9ac2">
        Bag me kitne hai: ${haal.bag[s.key] || 0}</p>
      <b>Milta Julta Saaman</b>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:11px">
        ${SAAMAN.filter(x => x.key !== s.key).slice(0,3).map(x => `
          <button onclick="saamanKholo('${x.key}')"
            style="padding:15px 4px;border-radius:18px;background:#12122a;
                   border:1px solid #33335c;color:#fff">
            <span style="font-size:38px;display:block">${x.icon}</span>
            ${x.naam}<br><b style="color:#ffd54d">🪙 ${x.daam}</b>
          </button>`).join("")}
      </div>`;
  }

  if(n === "Meri") box.innerHTML = `
    <div style="text-align:center;padding:20px;border-radius:24px;
         background:linear-gradient(145deg,#14532d,#11112b)">
      <div style="font-size:74px">🐼🏪</div>
      <b style="font-size:20px">Meri Dukaan</b>
      <p style="color:#ffd54d;margin:6px 0">Aaj ki kamai 🪙 ${kamai}</p>
    </div>
    <b style="display:block;margin:17px 0 4px">Janwar Becho</b>
    ${haal.team.length > 1 ? haal.team.slice(1).map((t,i) => `
      <div style="display:flex;align-items:center;gap:11px;padding:12px;margin:9px 0;
           border-radius:18px;background:#12122a;border:1px solid #33335c">
        <span style="font-size:34px">🦊</span>
        <div style="flex:1"><b>${t.naam}</b><br>
          <span style="color:#9a9ac2;font-size:13px">Lv ${t.level}</span></div>
        <button class="bigBtn" style="width:auto;padding:10px 15px"
          onclick="janwarBecho(${i + 1})">${120 + t.level * 18} coin</button>
      </div>`).join("")
      : `<p style="color:#9a9ac2">Bechne ke liye dusra janwar chahiye.
         Main wala nahi bikta.</p>`}
    <b style="display:block;margin:17px 0 4px">Saaman Becho, aadha daam milega</b>
    ${SAAMAN.filter(s => haal.bag[s.key] > 0).map(s => `
      <div style="display:flex;align-items:center;gap:11px;padding:12px;margin:9px 0;
           border-radius:18px;background:#12122a;border:1px solid #33335c">
        <span style="font-size:32px">${s.icon}</span>
        <div style="flex:1"><b>${s.naam}</b><br>
          <span style="color:#9a9ac2;font-size:13px">Bag me ${haal.bag[s.key]}</span></div>
        <button class="bigBtn ghost" style="width:auto;padding:10px 15px"
          onclick="saamanBecho('${s.key}')">${Math.floor(s.daam/2)} coin</button>
      </div>`).join("")}`;

  if(n === "Order") box.innerHTML = `
    <b style="font-size:19px">Mere Order ${orderList.length}</b>
    ${orderList.length ? orderList.map(o => `
      <div style="padding:15px;margin:12px 0;border-radius:20px;background:#12122a;
           border:1px solid #33335c">
        <div style="display:flex;justify-content:space-between">
          <span style="color:#9a9ac2;font-size:13px">Order ${o.number}</span>
          <b style="color:#66bb6a">✓ Mil Gaya</b>
        </div>
        <div style="display:flex;gap:12px;align-items:center;margin-top:10px">
          <span style="font-size:44px">${o.icon}</span>
          <div><b>${o.naam} × ${o.kitne}</b><br>
            <span style="color:#ffd54d">🪙 ${o.daam} coin</span>
            <span style="color:#9a9ac2"> · ${o.samay}</span></div>
        </div>
        <button class="bigBtn ghost" style="margin-top:12px"
          onclick="saamanKholo('${o.key}')">Phir Se Order Karo</button>
      </div>`).join("")
      : `<p style="color:#9a9ac2">Abhi koi order nahi hai bhai.</p>`}`;

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:linear-gradient(145deg,#1e1b4b,#11112b)">
      <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f43c.png"
           style="width:70px;height:70px">
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#c084fc">Level ${haal.level}</span></div>
      <b style="margin-left:auto;color:#ffd54d;font-size:21px">🪙 ${haal.coin}</b>
    </div>
    ${[["Coin Kaise Mile","alert('Ladai, tournament aur quiz jeeto bhai')"],
       ["Meri Kamai","shopFooter('Meri')"],
       ["Mere Order","shopFooter('Order')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}
    <b style="display:block;margin:16px 0 10px">Coin Kamane Ke Tareeke</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
      ${[["⚔️","Battle","200 coin tak"],["🏆","Tournament","Gift bhi"],
         ["❓","Quiz","Turant coin"]].map(([i,t,b]) => `
        <div style="padding:16px 6px;border-radius:19px;text-align:center;
             background:#17172b;border:1px solid #33335c">
          <div style="font-size:36px">${i}</div><b>${t}</b><br>
          <span style="color:#9a9ac2;font-size:12px">${b}</span>
        </div>`).join("")}
    </div>`;
};

function saamanCard(s){
  return `
    <div style="padding:16px;border-radius:21px;background:#12122a;
         border:1px solid #33335c;text-align:center">
      <div style="font-size:64px">${s.icon}</div>
      <b style="display:block;margin:8px 0 2px">${s.naam}</b>
      <span style="color:#ffd54d;font-weight:bold">🪙 ${s.daam}</span>
      <button class="bigBtn" style="margin-top:11px"
        onclick="saamanKholo('${s.key}')">Kharido</button>
    </div>`;
}

window.shopDhundo = baat => {
  const list = SAAMAN.filter(s =>
    s.naam.toLowerCase().includes(baat.toLowerCase()));
  document.getElementById("saamanGrid").innerHTML =
    list.length ? list.map(saamanCard).join("")
      : "<p>Ye saaman nahi mila bhai.</p>";
};
window.saamanKholo = key => {
  chunaSaaman = SAAMAN.find(s => s.key === key);
  kitne = 1;
  shopFooter("Saaman");
};
window.kitneBadlo = d => {
  kitne = Math.max(1, Math.min(20, kitne + d));
  shopFooter("Saaman");
};

window.kharidLiya = () => {
  const haal = haalPadho();
  const kul = chunaSaaman.daam * kitne;
  if(haal.coin < kul) return alert("Coin kam hai bhai, ladai ya quiz jeeto");
  haal.coin -= kul;
  if(chunaSaaman.key.startsWith("style")){
    haal.style = chunaSaaman.naam;
  } else {
    haal.bag[chunaSaaman.key] = (haal.bag[chunaSaaman.key] || 0) + kitne;
  }
  haalSave(haal);
  orderList.unshift({
    number:"#DK" + Math.floor(100000 + Math.random() * 900000),
    key:chunaSaaman.key, naam:chunaSaaman.naam, icon:chunaSaaman.icon,
    kitne, daam:kul, samay:new Date().toLocaleString("hi-IN")
  });
  localStorage.setItem("shopOrder", JSON.stringify(orderList.slice(0, 20)));
  coinDikhao();
  alert(chunaSaaman.naam + " Bag me aa gaya bhai.");
  shopFooter("Order");
};

window.janwarBecho = i => {
  const haal = haalPadho();
  const t = haal.team.splice(i, 1)[0];
  const daam = 120 + t.level * 18;
  haal.coin += daam;
  kamai += daam;
  localStorage.setItem("shopKamai", kamai);
  haalSave(haal);
  alert(t.naam + " bik gaya, " + daam + " coin mile.");
  shopFooter("Meri");
};

window.saamanBecho = key => {
  const haal = haalPadho();
  const s = SAAMAN.find(x => x.key === key);
  if(!haal.bag[key]) return;
  haal.bag[key]--;
  const daam = Math.floor(s.daam / 2);
  haal.coin += daam;
  kamai += daam;
  localStorage.setItem("shopKamai", kamai);
  haalSave(haal);
  alert(s.naam + " bik gaya, " + daam + " coin mile.");
  shopFooter("Meri");
};
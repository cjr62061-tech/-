const SAAMAN = [
  { id:"gola", naam:"Pakdo Gola", kism:"Gole", daam:20, icon:"🔴",
    baat:"Janwar pakadne ke liye gola. Halka, tikaau, sabke liye." },
  { id:"badaGola", naam:"Bada Gola", kism:"Gole", daam:60, icon:"🔵",
    baat:"Pakadne ka chance zyada. Mushkil janwar ke liye." },
  { id:"dawa", naam:"Jaadu Dawa", kism:"Dawa", daam:35, icon:"🧪",
    baat:"Ladai me team ki jaan bharti hai." },
  { id:"gift", naam:"Gift Dabba", kism:"Gift", daam:100, icon:"🎁",
    baat:"Kholo toh coin ya saaman niklega." },
  { id:"goli", naam:"Level Goli", kism:"Dawa", daam:150, icon:"🍬",
    baat:"Main janwar ka level ek badha deti hai." },
  { id:"rumal", naam:"Laal Rumal", kism:"Style", daam:80, icon:"🧣",
    baat:"Main janwar ke gale ka style." },
  { id:"topi", naam:"Neeli Topi", kism:"Style", daam:80, icon:"🧢",
    baat:"Main janwar ki topi, bada cool lagega." },
  { id:"taj", naam:"Sunehra Taj", kism:"Style", daam:250, icon:"👑",
    baat:"Raja wala style, sabse khaas." }
];

let chunaSaaman = SAAMAN[0], matra = 1, kismChuni = "Sab";
let orderList = JSON.parse(localStorage.getItem("dukaanOrder") || "[]");
let meriList = JSON.parse(localStorage.getItem("meriDukaanList") || "null") || [
  { naam:"Tez Lomdi Lv 12", daam:420, icon:"🦊" },
  { naam:"Pakdo Gola x5", daam:90, icon:"🔴" }
];
let kamai = parseInt(localStorage.getItem("dukaanKamai") || "340");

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
           background:linear-gradient(145deg,#16a34a,#0f766e)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3ea.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:24px;display:block">Dukaan</b>
          <span style="opacity:.92;font-size:14px">Kharido becho coin se</span>
        </div>
        <div id="coinPill" style="margin-left:auto;padding:10px 15px;
             border-radius:999px;background:rgba(0,0,0,.4);font-weight:bold"></div>
      </div>
      <div id="shopBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);
           background:rgba(8,8,20,.96);padding:8px 4px">
        ${[["Home","⌂"],["Saaman","▦"],["Meri","▤"],["Order","▧"],["Menu","☰"]]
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
  document.getElementById("coinPill").innerText = "● " + haalPadho().coin;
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

  if(n === "Home"){
    const list = SAAMAN.filter(s => kismChuni === "Sab" || s.kism === kismChuni);
    box.innerHTML = `
      <input id="khoj" placeholder="Saaman khojo"
        oninput="khojo(this.value)">
      <div style="display:flex;gap:8px;overflow:auto;margin:13px 0">
        ${["Sab","Gole","Dawa","Style","Gift"].map(k => `
          <button onclick="kismChuni='${k}';shopFooter('Home')"
            style="padding:11px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${kismChuni === k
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
      <div style="border-radius:24px;padding:34px 16px;text-align:center;
           background:radial-gradient(circle at 50% 45%,#312e81,#11112b 74%)">
        <div style="font-size:120px;filter:drop-shadow(0 18px 18px rgba(0,0,0,.6))">
          ${s.icon}</div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h2 style="margin:15px 0 2px">${s.naam}</h2>
          <span style="color:#c084fc">${s.kism} · Game item</span>
        </div>
        <b style="padding:13px 18px;border:2px solid #f59e0b;border-radius:17px;
           color:#ffd54d;font-size:21px">● ${s.daam}</b>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;
           margin:16px 0">
        <span>Matra<br><small style="color:#9a9ac2">Zyada se zyada 10</small></span>
        <span style="display:flex;align-items:center;gap:13px">
          <button onclick="matraBadlo(-1)" style="width:46px;height:46px;
            border-radius:50%;border:1px solid #4c3a8a;background:#17172b;
            color:#fff;font-size:22px">−</button>
          <b style="font-size:21px">${matra}</b>
          <button onclick="matraBadlo(1)" style="width:46px;height:46px;
            border-radius:50%;border:none;color:#fff;font-size:22px;
            background:linear-gradient(145deg,#a855f7,#6d28d9)">+</button>
        </span>
      </div>
      <div style="padding:15px;border-radius:18px;background:#12122a;
           border:1px solid #33335c;line-height:1.65">
        <b>Vivaran</b><br>${s.baat}
      </div>
      <button class="bigBtn gold" onclick="kharidLiya()">
        Kharido · ● ${s.daam * matra}</button>
      <b style="display:block;margin:17px 0 9px">Saath wala saaman</b>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
        ${SAAMAN.filter(x => x.id !== s.id).slice(0,3).map(x => `
          <button onclick="saamanKholo('${x.id}')"
            style="padding:15px 4px;border-radius:18px;background:#12122a;
                   border:1px solid #33335c;color:#fff">
            <span style="font-size:42px;display:block">${x.icon}</span>
            ${x.naam}<br><b style="color:#ffd54d">● ${x.daam}</b>
          </button>`).join("")}
      </div>`;
  }

  if(n === "Meri") box.innerHTML = `
    <div style="padding:18px;border-radius:22px;text-align:center;
         background:linear-gradient(145deg,#14532d,#11112b)">
      <div style="font-size:64px">🏪 🐼</div>
      <b style="font-size:20px">Meri Dukaan</b>
      <p style="color:#bbf7d0">Aaj ki kamai ● ${kamai}</p>
    </div>
    <b style="display:block;margin:16px 0 6px">Rakha hua saaman</b>
    ${meriList.map((m,i) => `
      <div style="display:flex;align-items:center;gap:12px;padding:12px;margin:9px 0;
           border-radius:18px;background:#12122a;border:1px solid #33335c">
        <span style="font-size:38px">${m.icon}</span>
        <div style="flex:1"><b>${m.naam}</b><br>
          <span style="color:#ffd54d">● ${m.daam}</span></div>
        <button onclick="meriHatao(${i})" style="background:none;border:none;
          color:#f87171;font-weight:bold">Hatao</button>
      </div>`).join("") || "<p style='color:#9a9ac2'>Dukaan khaali hai.</p>"}
    <input id="nayaNaam" placeholder="Saaman ka naam, jaise Tez Lomdi Lv 9">
    <input id="nayaDaam" type="number" placeholder="Daam coin me">
    <button class="bigBtn gold" onclick="nayaLagao()">+ Naya Saaman Lagao</button>
    <p style="color:#9a9ac2;font-size:13px">
      Abhi kharidne wale bot hai. Firebase ke baad asli log kharidenge.</p>`;

  if(n === "Order") box.innerHTML = `
    <b style="font-size:20px">Mere Order</b>
    <p style="color:#9a9ac2">${orderList.length} order</p>
    ${orderList.map(o => `
      <div style="padding:15px;margin:11px 0;border-radius:20px;
           background:#12122a;border:1px solid #33335c">
        <div style="display:flex;gap:12px;align-items:center">
          <span style="font-size:44px">${o.icon}</span>
          <div style="flex:1"><b>${o.naam} × ${o.matra}</b><br>
            <span style="color:#9a9ac2;font-size:13px">${o.tareekh}</span></div>
          <div style="text-align:right">
            <span style="padding:6px 10px;border-radius:999px;
              background:#14532d;color:#86efac;font-size:12px">Mil Gaya</span>
            <b style="display:block;color:#ffd54d;margin-top:7px">● ${o.daam}</b>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;margin-top:15px;
             font-size:12px;color:#86efac">
          <span>● Order</span><span style="flex:1;height:3px;background:#22c55e"></span>
          <span>● Pack</span><span style="flex:1;height:3px;background:#22c55e"></span>
          <span>● Bheja</span><span style="flex:1;height:3px;background:#22c55e"></span>
          <span>● Mil Gaya</span>
        </div>
      </div>`).join("") || `
      <div style="text-align:center;padding:24px">
        <div style="font-size:70px">🛍️</div>
        <p>Bag khaali hai bhai.</p>
        <button class="bigBtn" onclick="shopFooter('Home')">Shopping Karo</button>
      </div>`}`;

  if(n === "Menu"){
    const h = haalPadho();
    box.innerHTML = `
      <div style="display:flex;align-items:center;gap:14px;padding:17px;
           border-radius:22px;background:#12122a;border:1px solid #33335c">
        <span style="font-size:58px">🐼</span>
        <div style="flex:1"><b style="font-size:21px">Khiladi</b><br>
          <span style="color:#ffd54d">Level ${h.level}</span></div>
        <b style="color:#ffd54d;font-size:21px">● ${h.coin}</b>
      </div>
      ${[["Mera Bag","bagDikhao()"],
         ["Coin Kamao","coinKamao()"],
         ["Gift Dabba","giftKholo()"],
         ["Nilami","nilamiShop()"],
         ["Firebase Save","alert('Firebase last me lagega bhai')"]]
        .map(([t,f]) => `
        <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
      `).join("")}
      <div id="shopMenuAndar"></div>`;
  }
};

function saamanCard(s){
  return `
    <div style="padding:16px;border-radius:21px;background:#12122a;
         border:1px solid #33335c;text-align:center">
      <div style="font-size:64px">${s.icon}</div>
      <b style="display:block;margin:9px 0 2px">${s.naam}</b>
      <span style="color:#9a9ac2;font-size:13px">${s.kism}</span>
      <b style="display:block;color:#ffd54d;margin:8px">● ${s.daam}</b>
      <button class="bigBtn" onclick="saamanKholo('${s.id}')">Kharido</button>
    </div>`;
}
window.khojo = baat => {
  const list = SAAMAN.filter(s =>
    s.naam.toLowerCase().includes(baat.toLowerCase()));
  document.getElementById("saamanGrid").innerHTML =
    list.map(saamanCard).join("") || "<p>Ye saaman nahi mila bhai.</p>";
};
window.saamanKholo = id => {
  chunaSaaman = SAAMAN.find(s => s.id === id);
  matra = 1;
  shopFooter("Saaman");
};
window.matraBadlo = d => {
  matra = Math.min(10, Math.max(1, matra + d));
  shopFooter("Saaman");
};

window.kharidLiya = () => {
  const h = haalPadho();
  const kul = chunaSaaman.daam * matra;
  if(h.coin < kul) return alert("Coin kam hai bhai, game ya quiz jeeto");
  h.coin -= kul;
  if(h.bag[chunaSaaman.id] !== undefined) h.bag[chunaSaaman.id] += matra;
  if(chunaSaaman.id === "rumal") h.style = "Laal Rumal";
  if(chunaSaaman.id === "topi") h.style = "Neeli Topi";
  if(chunaSaaman.id === "taj") h.style = "Sunehra Taj";
  haalSave(h);
  orderList.unshift({
    naam:chunaSaaman.naam, icon:chunaSaaman.icon,
    matra, daam:kul, tareekh:new Date().toLocaleDateString("hi-IN")
  });
  localStorage.setItem("dukaanOrder", JSON.stringify(orderList));
  coinDikhao();
  alert(chunaSaaman.naam + " mil gaya bhai, Bag me chala gaya.");
  shopFooter("Order");
};

window.nayaLagao = () => {
  const naam = document.getElementById("nayaNaam").value.trim();
  const daam = parseInt(document.getElementById("nayaDaam").value);
  if(!naam || !daam) return alert("Naam aur daam dono likho bhai");
  meriList.unshift({ naam, daam, icon:"🦊" });
  localStorage.setItem("meriDukaanList", JSON.stringify(meriList));
  shopFooter("Meri");
  setTimeout(() => {
    if(!meriList.length) return;
    const bika = meriList.pop();
    const h = haalPadho();
    h.coin += bika.daam;
    haalSave(h);
    kamai += bika.daam;
    localStorage.setItem("dukaanKamai", kamai);
    localStorage.setItem("meriDukaanList", JSON.stringify(meriList));
    alert("Bot khariddaar ne " + bika.naam + " kharida, " +
      bika.daam + " coin mile.");
    shopFooter("Meri");
  }, 6000);
};
window.meriHatao = i => {
  meriList.splice(i, 1);
  localStorage.setItem("meriDukaanList", JSON.stringify(meriList));
  shopFooter("Meri");
};

window.bagDikhao = () => {
  const h = haalPadho();
  document.getElementById("shopMenuAndar").innerHTML =
    "<p>" + Object.entries(h.bag)
      .map(([k,v]) => k + " × " + v).join("<br>") + "</p>";
};
window.coinKamao = () =>
  alert("Coin game ki ladai, quiz aur tournament jeetne se milenge bhai.");
window.giftKholo = () => {
  const h = haalPadho();
  if(!h.bag.gift) return alert("Gift dabba nahi hai bhai");
  h.bag.gift--;
  const coin = 50 + Math.floor(Math.random() * 150);
  h.coin += coin;
  haalSave(h); coinDikhao();
  alert("Gift khula, " + coin + " coin mile.");
};
window.nilamiShop = () => {
  document.getElementById("shopMenuAndar").innerHTML = `
    <p><b>Sunehra Taj</b> ki nilami, shuru 300 coin</p>
    <button class="bigBtn gold" onclick="boliLagao()">350 Coin Boli Lagao</button>`;
};
window.boliLagao = () => {
  const h = haalPadho();
  if(h.coin < 350) return alert("Coin kam hai bhai");
  h.coin -= 350; h.style = "Sunehra Taj";
  haalSave(h); coinDikhao();
  alert("Nilami jeet gaye bhai, taj mil gaya.");
};
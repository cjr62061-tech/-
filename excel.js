import { askAI } from "./brain-link.js";

const TEMPLATE = {
  "Dukaan Hisaab": [["Naam","Daam","Kitne","Kul"],
    ["Aalu",20,2,""],["Pyaaz",30,1.5,""],["Tamatar",40,1,""],
    ["Doodh (1L)",54,2,""],["Chawal (5kg)",250,1,""],
    ["Daal Arhar",120,0.5,""],["Aata",45,2,""],
    ["Cheeni",42,1,""],["Tel (1L)",135,1,""]],
  "Ghar Kharcha": [["Cheez","Kharcha","Tareekh","Note"],
    ["Kirana",2500,"1 May",""],["Bijli Bill",850,"5 May",""],
    ["Doodh",900,"Roz",""],["Aana Jaana",600,"",""]],
  "Class Number": [["Naam","Maths","Science","Kul"],
    ["Rahul",82,76,""],["Priya",94,91,""],["Arman",67,72,""]],
  "Khali Sheet": [["A","B","C","D"],["","","",""],["","","",""],["","","",""]]
};

let sheets = JSON.parse(localStorage.getItem("meriSheets") || "null") || [
  { naam:"Dukaan Hisaab", kism:"Dukaan", samay:"Aaj",
    data:JSON.parse(JSON.stringify(TEMPLATE["Dukaan Hisaab"])) },
  { naam:"Padhai Plan", kism:"Padhai", samay:"Kal",
    data:JSON.parse(JSON.stringify(TEMPLATE["Class Number"])) },
  { naam:"Ghar Ka Kharcha", kism:"Kharcha", samay:"12 Sep",
    data:JSON.parse(JSON.stringify(TEMPLATE["Ghar Kharcha"])) }
];
let communitySheet = JSON.parse(localStorage.getItem("sheetCommunity") || "null") || [
  { naam:"May ka Dukaan Kharcha Hisaab", bananeWala:"Rahul Kumar",
    kism:"Dukaan", samay:"2 ghante pehle", pasand:248, pasandKiya:false,
    baat:"May month · Dukaan ka saara hisaab ek jagah",
    data:[["Date","Item","Kharcha","Type"],
      ["1 May","Kirana",12500,"Kharcha"],["3 May","Sabzi",3200,"Kharcha"],
      ["5 May","Sales",28400,"Aamdani"],["7 May","Bijli Bill",1850,"Kharcha"]],
    comment:[["Amit Singh","Bahut badhiya sheet bhai! Formula bhi sahi laga"]] },
  { naam:"Padhai Planner - Exam Tak", bananeWala:"Priya Sharma",
    kism:"Padhai", samay:"5 ghante pehle", pasand:156, pasandKiya:false,
    baat:"Class 12 · Daily revision aur test tracker",
    data:[["Subject","Target","Done","Progress"],
      ["Maths",40,28,"70%"],["Physics",30,18,"60%"],
      ["Chemistry",25,25,"100%"],["English",20,12,"60%"]],
    comment:[] }
];
let abhiSheet = 0, templateChuna = "Dukaan Hisaab";
let communityKism = "Sab", khulaComment = 0, chunaCell = "D5";

const saveSheets = () => localStorage.setItem("meriSheets", JSON.stringify(sheets));
const saveCommunity = () =>
  localStorage.setItem("sheetCommunity", JSON.stringify(communitySheet));
const number = v => parseFloat(String(v).replace(/[₹,]/g,"")) || 0;

function kulNikalo(sheet){
  return sheet.data.slice(1).reduce((jod, row) => {
    const daam = number(row[1]), kitne = number(row[2]);
    return jod + (kitne ? daam * kitne : daam);
  }, 0);
}
function saareNumber(sheet){
  return sheet.data.slice(1).flatMap(row =>
    row.slice(1).map(number).filter(n => n > 0));
}

window.openExcel = () => {
  kholoPanel("Excel Sheet", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#16a34a,#065f46)">
        <span style="width:56px;height:56px;border-radius:16px;display:grid;
          place-items:center;background:#fff;font-size:30px">📊</span>
        <div>
          <b style="font-size:25px;display:block">Excel Sheet</b>
          <span style="opacity:.95;font-size:14px">Hisaab asaan</span>
        </div>
        <span style="font-size:44px;margin-left:auto">🔔</span>
      </div>
      <div id="excelBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Banao","⊞"],["Table","▦"],["Hisaab","🧮"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="excelfoot-${n}" onclick="excelFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  excelFooter("Home");
};

window.excelFooter = n => {
  ["Home","Banao","Table","Hisaab","Community","Menu"].forEach(x => {
    const b = document.getElementById("excelfoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("excelBeech");
  const s = sheets[abhiSheet];

  if(n === "Home") box.innerHTML = `
    <input placeholder="Sheet khojo..." oninput="sheetKhojo(this.value)">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:21px;margin:17px 0 11px">Featured Sheet</b>
      <span style="color:#4ade80;font-weight:bold">Sabhi Dekho ›</span>
    </div>
    <div style="padding:18px;border-radius:23px;background:#12122a;
         border:1px solid #14532d">
      <div style="display:flex;gap:13px;align-items:center">
        <span style="width:62px;height:62px;border-radius:17px;display:grid;
          place-items:center;font-size:34px;
          background:linear-gradient(145deg,#22c55e,#166534)">🏪</span>
        <div><b style="font-size:21px">${s.naam}</b>
          <span style="padding:5px 11px;border-radius:999px;background:#14532d;
            color:#86efac;font-size:12px">Featured</span><br>
          <span style="color:#9a9ac2">Aaj update hua · ${s.samay}</span></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;
           margin-top:17px">
        <div><span style="color:#9a9ac2">Kul Jod</span>
          <b style="display:block;font-size:34px">₹${kulNikalo(s).toLocaleString("en-IN")}</b>
          <span style="padding:6px 11px;border-radius:9px;background:#14532d;
            color:#86efac">↑ hisaab taiyaar hai</span></div>
        <div style="display:flex;align-items:flex-end;gap:7px;height:86px">
          ${[28,48,38,55,72,92,52].map(h => `
            <div style="width:22px;height:${h}%;border-radius:7px 7px 0 0;
              background:linear-gradient(#4ade80,#166534)"></div>`).join("")}
        </div>
      </div>
      <div style="display:flex;gap:10px;margin-top:17px">
        <button class="bigBtn" onclick="excelFooter('Table')">▦ Sheet Kholo</button>
        <button class="bigBtn ghost" onclick="sheetBaanto()">➦ Share</button>
      </div>
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 11px">Templates</b>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">
      ${[["Dukaan Hisaab","🏪"],["Class Number","📖"],
         ["Ghar Kharcha","👛"],["Khali Sheet","🔢"]].map(([t,i]) => `
        <button onclick="templateChuna='${t}';excelFooter('Banao')"
          style="padding:18px 3px;border-radius:19px;color:#fff;
            background:#12122a;
            border:${templateChuna === t
              ? "2px solid #22c55e" : "1px solid #33335c"}">
          <span style="font-size:38px;display:block">${i}</span>
          ${t.split(" ")[0]}</button>`).join("")}
    </div>
    <b style="display:block;font-size:21px;margin:19px 0 6px">
      Haal ki Sheets <span style="padding:4px 10px;border-radius:8px;
        background:#14532d;color:#86efac">${sheets.length}</span></b>
    <div id="sheetList">${sheets.map(sheetPankti).join("")}</div>`;

  if(n === "Banao") box.innerHTML = `
    <b style="font-size:20px">Sheet ka naam</b>
    <input id="sheetNaam" placeholder="Jaise Meri Dukaan September"
      style="margin:11px 0">
    <b>Template chuno</b>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0">
      ${Object.keys(TEMPLATE).map(t => `
        <button onclick="templateChuna='${t}';excelFooter('Banao')"
          style="padding:20px 8px;border-radius:20px;color:#fff;font-weight:bold;
            background:#12122a;
            border:${templateChuna === t
              ? "2px solid #22c55e" : "1px solid #33335c"}">
          <span style="font-size:42px;display:block">
            ${{"Dukaan Hisaab":"🏪","Ghar Kharcha":"👛",
               "Class Number":"📖","Khali Sheet":"▦"}[t]}</span>
          ${t}</button>`).join("")}
    </div>
    <button class="bigBtn gold" onclick="sheetBanao()">Sheet Banao →</button>
    <b style="display:block;margin:19px 0 8px">AI se banao</b>
    <input id="aiSheetIn" placeholder="Jaise 5 dost ke number ki sheet banao">
    <button class="bigBtn" onclick="aiSheetBanao()">✦ AI Se Banao</button>
    <div id="aiSheetHalat"></div>`;

  if(n === "Table") box.innerHTML = `
    <div style="display:flex;justify-content:space-around;padding:12px;
         border-bottom:2px solid #a855f7">
      <span style="color:#9a9ac2">Sheet</span>
      <b style="font-size:20px">▦ TABLE</b>
      <span style="color:#9a9ac2" onclick="excelFooter('Hisaab')">Chart</span>
    </div>
    <div style="display:flex;gap:18px;padding:15px 4px;font-size:20px;
         overflow:auto">
      <b>B</b><i>I</i><u>U</u><span>A▾</span><span>🎨</span>
      <span>▦</span><span>AZ</span><span>⏷</span>
    </div>
    <div style="display:flex;gap:12px;align-items:center;padding:13px;
         border:1px solid #33335c;border-radius:15px">
      <b style="color:#c084fc;font-size:22px">fx</b>
      <b id="cellNaam">${chunaCell}</b>
      <span style="color:#c084fc">=SUM(C5*B5)</span>
      <b style="margin-left:auto">✓</b>
    </div>
    <div style="overflow:auto;margin-top:13px;border-radius:15px">
      <table id="sheetTable" style="width:100%;border-collapse:collapse;
             min-width:520px">
        <tr>
          <th style="padding:13px;background:#17172b">◣</th>
          ${s.data[0].map((_,i) => `
            <th style="padding:13px;background:${i === 0 ? "#6d28d9" : "#17172b"}">
              ${"ABCD"[i]}</th>`).join("")}
        </tr>
        ${s.data.map((row,r) => `
          <tr>
            <td style="padding:13px;text-align:center;background:#17172b;
                color:#9a9ac2">${r + 1}</td>
            ${row.map((cell,c) => `
              <td contenteditable="true"
                onclick="cellChuna('${"ABCD"[c]}${r + 1}')"
                onblur="cellBadla(${r},${c},this.innerText)"
                style="padding:14px;border:1px solid #26264a;
                  ${r === 0 ? "font-weight:bold;background:#1c1c38" : ""}
                  ${r > 0 && c === 3 ? "color:#86efac;font-weight:bold" : ""}">
                ${r > 0 && c === 3 && number(row[1]) && number(row[2])
                  ? "₹" + number(row[1]) * number(row[2]) : cell}
              </td>`).join("")}
          </tr>`).join("")}
        <tr>
          <td colspan="4" style="padding:16px;background:#1c1c38;
              font-size:19px;font-weight:bold">Kul Jod</td>
          <td style="padding:16px;background:#1c1c38;color:#4ade80;
              font-size:22px;font-weight:bold">
            ₹${kulNikalo(s).toLocaleString("en-IN")}</td>
        </tr>
      </table>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:14px">
      <button class="bigBtn ghost" onclick="panktiJodo()">+ Pankti Jodo</button>
      <button class="bigBtn ghost" onclick="alert('Column 4 hai bhai')">▦ Column</button>
      <button class="bigBtn" onclick="excelFooter('Hisaab')">🎨 Hisaab</button>
      <button class="bigBtn ghost" onclick="panktiHatao()">🗑 Hatao</button>
    </div>`;

  if(n === "Hisaab"){
    const nums = saareNumber(s);
    const jod = nums.reduce((a,b) => a + b, 0);
    const sabseBada = Math.max(...nums, 0);
    box.innerHTML = `
      <b style="font-size:21px">${s.naam} ka Hisaab</b>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
        ${[["Kul Jod","₹" + kulNikalo(s).toLocaleString("en-IN"),"#22c55e"],
           ["Aausat","₹" + Math.round(jod / Math.max(1,nums.length)),"#38bdf8"],
           ["Sabse Bada","₹" + sabseBada,"#f59e0b"],
           ["Sabse Chhota","₹" + Math.min(...nums.filter(x => x > 0), 0),"#ec4899"]]
          .map(([t,v,r]) => `
          <div style="padding:19px;border-radius:21px;background:#12122a;
               border:1px solid ${r}">
            <span style="color:#9a9ac2">${t}</span>
            <b style="display:block;font-size:29px;color:${r}">${v}</b>
          </div>`).join("")}
      </div>
      <b style="display:block;margin:19px 0 10px">Chart</b>
      <div style="padding:18px;border-radius:21px;background:#12122a;
           border:1px solid #33335c">
        ${s.data.slice(1,8).map(row => {
          const v = number(row[2]) ? number(row[1]) * number(row[2]) : number(row[1]);
          return `
            <div style="display:flex;align-items:center;gap:10px;margin:10px 0">
              <span style="width:86px;font-size:13px">${row[0]}</span>
              <div style="flex:1;height:22px;background:#26264a;border-radius:99px">
                <div style="height:22px;border-radius:99px;
                     background:linear-gradient(90deg,#22c55e,#38bdf8);
                     width:${Math.min(100, v / Math.max(1,sabseBada) * 100)}%"></div>
              </div>
              <b>₹${v}</b>
            </div>`;
        }).join("")}
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:14px">
        ${["SUM","AVERAGE","MAX","MIN"].map(f => `
          <button class="bigBtn ghost"
            onclick="alert('${f} ka jawab upar dikha hai bhai')">${f}</button>
        `).join("")}
      </div>`;
  }

  if(n === "Community"){
    const list = communitySheet.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="padding:21px;border-radius:23px;
           background:linear-gradient(145deg,#16a34a,#065f46)">
        <b style="font-size:31px">Excel Sheet</b>
        <p style="margin:5px 0">Sabki Sheet, Sabke Kaam</p>
        <span style="font-size:58px;float:right">📊</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;
           margin-top:17px">
        <div><b style="font-size:27px">Community</b>
          <p style="color:#9a9ac2;margin:3px 0">
            Apni best sheets yahan share karo</p></div>
        <button class="bigBtn gold" style="width:auto;padding:12px 15px"
          onclick="communitySheetDaalo()">+ Apni Sheet Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Dukaan","Padhai","Kharcha"].map(k => `
          <button onclick="communityKism='${k}';excelFooter('Community')"
            style="padding:12px 18px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:15px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c">
          ${x.bananeWala === "Tum" ? `
            <span style="padding:7px 13px;border-radius:999px;background:#713f12;
              color:#fde047;font-size:12px;font-weight:bold">★ Meri Sheet</span>` : ""}
          <div style="display:flex;gap:11px;align-items:center;margin-top:10px">
            <span style="width:52px;height:52px;border-radius:50%;display:grid;
              place-items:center;font-weight:bold;background:#6d28d9">
              ${x.bananeWala === "Tum" ? "🐼" : x.bananeWala.slice(0,1)}</span>
            <div><b>${x.bananeWala}</b><br>
              <span style="color:#8ab4ff;font-size:13px">
                ne banayi · ${x.samay}</span></div>
          </div>
          <h3>${x.naam}</h3>
          <p style="color:#9a9ac2">${x.baat || x.kism}</p>
          <div style="overflow:auto;border-radius:15px;background:#fff;color:#1e293b">
            <table style="width:100%;border-collapse:collapse;min-width:440px">
              ${x.data.slice(0,6).map((row,r) => `
                <tr>${row.map(cell => `
                  <td style="padding:10px;border-bottom:1px solid #e2e8f0;
                    ${r === 0 ? "font-weight:bold;background:#f1f5f9" : ""}">
                    ${cell}</td>`).join("")}</tr>`).join("")}
            </table>
          </div>
          <div style="display:flex;gap:17px;align-items:center;margin-top:14px">
            <button onclick="sheetPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="sheetCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="sheetBaanto()" style="background:none;border:none;
              color:#fff">➦ Share</button>
            <button class="bigBtn" style="width:auto;margin-left:auto;
              padding:11px 17px" onclick="communitySheetKholo(${x.asli})">
              Sheet Kholo</button>
          </div>
          <div id="sheetcomment-${x.asli}">
            ${khulaComment === x.asli ? sheetCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">${sheets.length} sheet banayi</span></div>
    </div>
    <div style="height:11px;background:#333;border-radius:99px;margin:16px 0">
      <div style="height:11px;border-radius:99px;
           background:linear-gradient(90deg,#22c55e,#38bdf8);
           width:${Math.min(90, sheets.length * 13 + 20)}%"></div>
    </div>
    ${[["CSV Download","csvDownload()"],
       ["PDF Banao","sheetPdf()"],
       ["Community Dekho","excelFooter('Community')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

function sheetPankti(s, i){
  return `
    <div onclick="sheetKholo(${i})" style="display:flex;gap:13px;align-items:center;
         padding:14px;margin:10px 0;border-radius:19px;background:#12122a;
         border:1px solid #33335c;cursor:pointer">
      <span style="width:54px;height:54px;border-radius:15px;display:grid;
        place-items:center;font-size:29px;
        background:linear-gradient(145deg,#22c55e,#166534)">📊</span>
      <div style="flex:1"><b>${s.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${s.samay} · ${s.data.length} pankti</span></div>
      <b>⋮</b>
    </div>`;
}
window.sheetKhojo = baat => {
  document.getElementById("sheetList").innerHTML =
    sheets.map((s,i) => ({s,i}))
      .filter(({s}) => s.naam.toLowerCase().includes(baat.toLowerCase()))
      .map(({s,i}) => sheetPankti(s,i)).join("");
};
window.sheetKholo = i => { abhiSheet = i; excelFooter("Table"); };
window.cellChuna = naam => {
  chunaCell = naam;
  document.getElementById("cellNaam").innerText = naam;
};
window.cellBadla = (r, c, value) => {
  sheets[abhiSheet].data[r][c] = isNaN(value) || value === "" ? value : parseFloat(value);
  saveSheets();
  excelFooter("Table");
};
window.panktiJodo = () => {
  sheets[abhiSheet].data.push(["",0,1,""]);
  saveSheets();
  excelFooter("Table");
};
window.panktiHatao = () => {
  if(sheets[abhiSheet].data.length > 2) sheets[abhiSheet].data.pop();
  saveSheets();
  excelFooter("Table");
};

window.sheetBanao = () => {
  const naam = document.getElementById("sheetNaam").value.trim() || templateChuna;
  sheets.unshift({
    naam, kism:templateChuna.split(" ")[0], samay:"Abhi",
    data:JSON.parse(JSON.stringify(TEMPLATE[templateChuna]))
  });
  abhiSheet = 0;
  saveSheets();
  excelFooter("Table");
};
window.aiSheetBanao = async () => {
  const baat = document.getElementById("aiSheetIn").value.trim();
  if(!baat) return alert("Kuch likho brother");
  const box = document.getElementById("aiSheetHalat");
  box.innerHTML = "<p>AI sheet bana raha hai...</p>";
  let jawab;
  try{
    jawab = await askAI(
      baat + ". Sirf table do, har pankti me 4 hisse | se alag. " +
      "Pehli pankti upar wale naam. Kul 7 pankti.");
  }catch(e){
    jawab = "Naam|Daam|Kitne|Kul\nCheez|50|2|";
  }
  const data = jawab.split("\n").filter(l => l.includes("|"))
    .map(l => l.split("|").map(x => x.trim()));
  sheets.unshift({ naam:baat.slice(0,30), kism:"Dukaan", samay:"Abhi",
    data:data.length ? data : TEMPLATE["Khali Sheet"] });
  abhiSheet = 0;
  saveSheets();
  excelFooter("Table");
};

window.csvDownload = () => {
  const s = sheets[abhiSheet];
  const csv = s.data.map(row => row.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type:"text/csv" }));
  a.download = s.naam + ".csv";
  a.click();
};
window.sheetPdf = () => {
  const s = sheets[abhiSheet];
  const w = window.open("", "_blank");
  w.document.write(`<div style="font-family:Arial;padding:30px">
    <h1>${s.naam}</h1>
    <table border="1" cellspacing="0" cellpadding="10">
      ${s.data.map(row => "<tr>" + row.map(c =>
        "<td>" + c + "</td>").join("") + "</tr>").join("")}
    </table><h2>Kul Jod ₹${kulNikalo(s)}</h2></div>`);
  w.document.close();
  w.print();
};
window.sheetBaanto = async () => {
  const baat = "Meri sheet dekho: " + sheets[abhiSheet].naam;
  if(navigator.share) navigator.share({ title:"Excel Sheet", text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};

window.communitySheetDaalo = () => {
  const s = sheets[abhiSheet];
  communitySheet.unshift({
    naam:s.naam, bananeWala:"Tum", kism:s.kism || "Dukaan",
    samay:"Abhi abhi", pasand:0, pasandKiya:false,
    baat:"Meri banayi sheet", data:s.data, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert("Sheet Community me chali gayi brother.");
  excelFooter("Community");
};
window.communitySheetKholo = i => {
  const x = communitySheet[i];
  sheets.unshift({ naam:x.naam, kism:x.kism, samay:x.samay,
    data:JSON.parse(JSON.stringify(x.data)) });
  abhiSheet = 0;
  saveSheets();
  excelFooter("Table");
};
window.sheetPasand = i => {
  const x = communitySheet[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  excelFooter("Community");
};
function sheetCommentHtml(x){
  const i = communitySheet.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:42px;height:42px;border-radius:50%;display:grid;
            place-items:center;background:#14532d">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b><br>${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="sheetcommentIn-${i}" placeholder="Comment likho..." style="flex:1">
        <button onclick="sheetCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#22c55e,#166534)">➤</button>
      </div>
    </div>`;
}
window.sheetCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  excelFooter("Community");
};
window.sheetCommentBhejo = i => {
  const input = document.getElementById("sheetcommentIn-" + i);
  if(!input.value.trim()) return;
  communitySheet[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  excelFooter("Community");
};
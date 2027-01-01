import { askAI, makeImage } from "./brain-link.js";

// Upar wala banner, sticker tasveer ke saath
const banner = (sticker, naam, baat, rang) => `
  <div style="display:flex;align-items:center;gap:14px;padding:16px;
       margin-bottom:14px;border-radius:22px;background:${rang};
       box-shadow:0 14px 30px rgba(0,0,0,.45),inset 0 2px 2px rgba(255,255,255,.45)">
    <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${sticker}.png"
         style="width:56px;height:56px;filter:drop-shadow(0 6px 6px rgba(0,0,0,.5))">
    <div>
      <b style="font-size:21px;display:block">${naam}</b>
      <span style="opacity:.9;font-size:14px">${baat}</span>
    </div>
  </div>`;

// Misaal wale button, dabao toh likha hua aa jaye
const misaal = list => `
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
    ${list.map(m => `
      <button onclick="document.getElementById('in').value='${m}'"
        style="padding:9px 13px;border-radius:999px;border:1px solid #33335c;
               background:#17172b;color:#fff;font-size:13px">${m}</button>`).join("")}
  </div>`;

const dabba = ph => `<textarea id="in" placeholder="${ph}"></textarea>`;
const natija = `<div id="out" class="bubble ai" style="display:none"></div>`;
const likha = () => document.getElementById("in").value.trim();
const out = () => document.getElementById("out");

function socho(t = "Ban raha hai bhai, ruk..."){
  out().style.display = "block";
  out().innerText = t;
}

async function brainSe(puchna){
  if(!likha()) return alert("Kuch likh toh sahi bhai");
  socho();
  try{
    const jawab = await askAI(puchna + likha(),
      window.currentUser?.email || "");
    out().innerText = jawab;
    window.saveFile?.(document.getElementById("panelTitle").innerText, jawab);
  }catch(e){
    socho("Brain se baat nahi hui, server dekh bhai");
  }
}

// 1. Book AI
window.openBook = () => kholoPanel("Book AI",
  banner("1f4da","Book AI","Apni book likhwao, chapter ke saath",
    "linear-gradient(145deg,#f59e0b,#b45309)") +
  dabba("Book kis par likhu?") +
  misaal(["Ek ladka aur uska 3D panda","Gaon ka ladka sheher gaya","Chand par ghar"]) +
  `<select id="bookType">
     <option>Kahani</option>
     <option>Baccho ki book</option>
     <option>Padhai</option>
     <option>Business</option>
     <option>Kavita</option>
   </select>
   <button class="bigBtn" onclick="makeBook()">Book Banao</button>` + natija);

window.makeBook = () => brainSe(
  "Is par " + document.getElementById("bookType").value +
  " book likh. Pehle title, phir 5 chapter ke naam, phir pehla chapter pura: ");

// 2. PDF AI
window.openPdf = () => kholoPanel("PDF AI",
  banner("1f4c4","PDF AI","PDF samjho, ya nayi PDF banao",
    "linear-gradient(145deg,#ef4444,#991b1b)") +
  `<input type="file" id="pdfFile" accept=".pdf">
   <button class="bigBtn" onclick="readPdf()">PDF Samjhao</button>
   ${dabba("Ya yaha likho, iski PDF bana dunga")}
   <button class="bigBtn ghost" onclick="makePdf()">PDF Banao</button>` + natija);

window.readPdf = async () => {
  const f = document.getElementById("pdfFile").files[0];
  if(!f) return alert("Pehle PDF chun bhai");
  socho("PDF padh raha hu...");
  const text = (await f.text())
    .replace(/[^\x20-\x7E\n]/g, " ").slice(0, 6000);
  try{
    out().innerText = await askAI(
      "Is PDF ka saar asaan bhasha me bata, main baatein point me:\n" + text);
  }catch(e){ socho("Brain se baat nahi hui bhai"); }
};

window.makePdf = () => {
  if(!likha()) return alert("Kuch likh toh sahi bhai");
  const w = window.open("", "_blank");
  const pre = w.document.createElement("pre");
  pre.style.cssText = "font-family:Arial;white-space:pre-wrap;padding:30px";
  pre.innerText = likha();
  w.document.body.appendChild(pre);
  w.document.close();
  w.print();
};

// 3. Image AI
window.openImage = () => kholoPanel("Image AI",
  banner("1f5bc","Image AI","Likho, photo ban jayegi",
    "linear-gradient(145deg,#06b6d4,#155e75)") +
  dabba("Kaisi photo banau? English me likhna, acchi banegi") +
  misaal(["Cute panda in space","Village at sunset","Robot drinking chai"]) +
  `<select id="imgStyle">
     <option value="realistic, detailed, cinematic light">Realistic</option>
     <option value="anime style, colorful">Anime</option>
     <option value="3d render, cute, soft light">3D</option>
     <option value="cartoon style, bold colors">Cartoon</option>
   </select>
   <button class="bigBtn" onclick="makeImg()">Photo Banao</button>
   <div id="out"></div>`);

window.makeImg = async () => {
  if(!likha()) return alert("Kuch likh toh sahi bhai");
  out().innerHTML = `<div class="bubble ai">Photo ban rahi hai, 20 second ruk...</div>`;
  try{
    const src = await makeImage(
      likha() + ", " + document.getElementById("imgStyle").value);
    out().innerHTML = `
      <img src="${src}" draggable="false"
        style="width:100%;border-radius:22px;pointer-events:auto;
               box-shadow:0 18px 40px rgba(0,0,0,.5)">
      <a href="${src}" download="hamara-ai.png">
        <button class="bigBtn">Download Karo</button>
      </a>`;
    window.saveFile?.("Image AI", likha());
  }catch(e){
    out().innerHTML = `<div class="bubble ai">Photo nahi bani, phir try kar bhai</div>`;
  }
};

// 4. Code AI
window.openCode = () => kholoPanel("Code AI",
  banner("1f4bb","Code AI","Batao kaisa code, bana dunga",
    "linear-gradient(145deg,#334155,#020617)") +
  dabba("Kaisa code chahiye?") +
  misaal(["Calculator banao","Snake game","Login page"]) +
  `<button class="bigBtn" onclick="makeCode()">Code Banao</button>` + natija);

window.makeCode = () => brainSe(
  "Sirf code de, upar 2 line me asaan Hindi me samjha bhi de: ");

// 5. Excel
window.openExcel = () => {
  let rows = "";
  for(let r = 0; r < 10; r++){
    rows += "<tr>" + Array.from({ length: 4 }, () =>
      `<td contenteditable="true"></td>`).join("") + "</tr>";
  }
  kholoPanel("Excel Sheet",
    banner("1f4ca","Excel","Hisaab likho, jod dunga",
      "linear-gradient(145deg,#22c55e,#166534)") +
    `<div style="overflow:auto;border-radius:16px">
       <table id="sheet">${rows}</table>
     </div>
     <button class="bigBtn" onclick="sheetJodo()">Hisaab Jodo, pehle column ka</button>
     <button class="bigBtn ghost" onclick="downloadSheet()">Download CSV</button>` +
     natija);
};

window.sheetJodo = () => {
  let total = 0;
  document.querySelectorAll("#sheet tr").forEach(tr => {
    total += parseFloat(tr.cells[0].innerText) || 0;
  });
  socho("Total = " + total);
};

window.downloadSheet = () => {
  let csv = "";
  document.querySelectorAll("#sheet tr").forEach(tr => {
    csv += [...tr.cells].map(c => c.innerText).join(",") + "\n";
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "sheet.csv";
  a.click();
};
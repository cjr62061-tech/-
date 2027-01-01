import { askAI, makeImage } from "./brain-link.js";

// Chhote madadgaar
const dabba = ph => `<textarea id="in" placeholder="${ph}"></textarea>`;
const natija = `<div id="out" class="bubble ai" style="display:none"></div>`;
const likha = () => document.getElementById("in").value.trim();
const out = () => document.getElementById("out");

function socho(t = "Ban raha hai bhai, ruk..."){
  out().style.display = "block";
  out().innerText = t;
}

// Brain ko sawal bhej ke jawab dikhana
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
  dabba("Book kis par likhu? Jaise: ek ladka aur uska 3D panda") +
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
  dabba("Kaisi photo banau? English me likhna, acchi banegi") +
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
        style="width:100%;border-radius:22px;pointer-events:auto">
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
  dabba("Kaisa code chahiye?") +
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
import { askAI } from "./brain-link.js";

let meriPdf = JSON.parse(localStorage.getItem("meriPdfList") || "null") || [
  { naam:"Physics Notes Chapter 5.pdf", page:24, rang:"#dc2626",
    text:"Newton ke 3 niyam. Pehla niyam, dusra niyam F = ma, teesra niyam har kriya ki barabar pratikriya. Force, mass aur friction ka sambandh.",
    saar:"", samay:"Aaj" },
  { naam:"Meri Kahani.pdf", page:6, rang:"#9333ea",
    text:"Ek chhota panda jungle me rehta tha. Uska dost ek lomdi thi. Dono roz nadi kinare khelte the.",
    saar:"", samay:"Kal" }
];
let communityPdf = JSON.parse(localStorage.getItem("pdfCommunity") || "null") || [
  { naam:"Class 10 Science Notes", lekhak:"Priya", kism:"Padhai", page:42,
    rang:"#2563eb", pasand:156, pasandKiya:false, samay:"1 din pehle",
    text:"Prakash, bijli aur rasayan ke asaan notes. Formula aur diagram ke saath.",
    comment:[["Rahul","Exam ke liye best hai"]] },
  { naam:"Panda Ki Kahani", lekhak:"Sneha", kism:"Kahani", page:8,
    rang:"#16a34a", pasand:98, pasandKiya:false, samay:"2 din pehle",
    text:"Chintu panda aur uske doston ki pyaari kahani.",
    comment:[["Anjali","Baccho ko bahut pasand aayi"]] },
  { naam:"Maths Formula Sheet", lekhak:"Arman", kism:"Notes", page:4,
    rang:"#ea580c", pasand:203, pasandKiya:false, samay:"4 din pehle",
    text:"Algebra, geometry aur trigonometry ke saare formula ek jagah.",
    comment:[] }
];
let abhiPdf = 0, template = "Notes", pdfRang = "#1e3a8a";
let communityKism = "Sab", khulaComment = 0;

const savePdf = () => localStorage.setItem("meriPdfList", JSON.stringify(meriPdf));
const saveCommunity = () =>
  localStorage.setItem("pdfCommunity", JSON.stringify(communityPdf));

window.openPdf = () => {
  kholoPanel("PDF AI", `
    <div style="border-radius:24px;overflow:hidden;background:#0d0d24;
         box-shadow:0 18px 40px rgba(0,0,0,.55)">
      <div style="display:flex;align-items:center;gap:13px;padding:17px;
           background:linear-gradient(145deg,#ef4444,#ea580c)">
        <img src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4c4.png"
             style="width:54px;height:54px">
        <div>
          <b style="font-size:25px;display:block">PDF AI</b>
          <span style="opacity:.95;font-size:14px">Padho, samjho, aage badho</span>
        </div>
        <span style="font-size:52px;margin-left:auto">🤖</span>
      </div>
      <div id="pdfBeech" style="padding:14px"></div>
      <div style="display:grid;grid-template-columns:repeat(6,1fr);
           background:rgba(8,8,20,.96);padding:8px 2px">
        ${[["Home","⌂"],["Samjho","🎓"],["Banao","✎"],["Meri","▤"],
           ["Community","👥"],["Menu","☰"]]
          .map(([n,i]) => `
          <button id="pdffoot-${n}" onclick="pdfFooter('${n}')"
            style="background:none;border:none;color:#cfcfe8;font-size:11px;
                   padding:7px 0;border-radius:14px">
            <span style="font-size:18px;display:block">${i}</span>${n}
          </button>`).join("")}
      </div>
    </div>`);
  pdfFooter("Home");
};

function pdfCard(p, i, communityWala = false){
  return `
    <div style="display:flex;gap:13px;align-items:center;padding:14px;margin:11px 0;
         border-radius:20px;background:#12122a;border:1px solid #33335c">
      <div style="width:56px;height:68px;border-radius:12px;display:grid;
           place-items:center;background:linear-gradient(160deg,${p.rang},#11112b);
           font-weight:bold">PDF</div>
      <div style="flex:1">
        <b>${p.naam}</b><br>
        <span style="color:#9a9ac2;font-size:13px">
          ${p.page} page · ${communityWala ? p.lekhak + " ne daali" : p.samay}
        </span>
      </div>
      <button class="bigBtn" style="width:auto;padding:11px 16px"
        onclick="${communityWala ? `communityPdfPadho(${i})` : `pdfKholo(${i})`}">
        Padho</button>
    </div>`;
}

window.pdfFooter = n => {
  ["Home","Samjho","Banao","Meri","Community","Menu"].forEach(x => {
    const b = document.getElementById("pdffoot-" + x);
    if(b){
      b.style.background = x === n
        ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "none";
      b.style.color = x === n ? "#fff" : "#cfcfe8";
    }
  });
  const box = document.getElementById("pdfBeech");
  const p = meriPdf[abhiPdf];

  if(n === "Home") box.innerHTML = `
    <div style="padding:21px;border-radius:24px;
         background:linear-gradient(145deg,#ef4444,#c2410c)">
      <span style="padding:7px 13px;border-radius:999px;
        border:1px solid #ffffff88;font-size:13px">✦ AI ke saath</span>
      <h2 style="font-size:30px;margin:14px 0 4px">
        PDF ko banao<br><span style="color:#fde047">aasan aur smart</span></h2>
      <p>PDF upload karo, AI se samjho, sawal puchho aur saar pao.</p>
      <span style="font-size:70px;float:right">🤖📄</span>
      <button onclick="pdfFooter('Samjho')" style="padding:13px 20px;
        border-radius:999px;border:none;background:#fff;font-weight:bold">
        PDF Upload Karo →</button>
    </div>
    <div style="padding:24px;margin-top:15px;text-align:center;border-radius:24px;
         border:2px dashed #6366f1;background:#11112b">
      <div style="font-size:64px">📄⬆️</div>
      <b style="font-size:21px">PDF Upload Karo</b>
      <p style="color:#9a9ac2">PDF, TXT · chhoti file best chalegi</p>
      <input type="file" id="pdfFile" accept=".pdf,.txt"
        onchange="pdfUpload(this)">
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <b style="font-size:20px">Haal ke PDF</b>
      <button onclick="pdfFooter('Meri')" style="background:none;border:none;
        color:#8ab4ff;font-weight:bold">Sabhi Dekho ›</button>
    </div>
    ${meriPdf.slice(0,4).map((x,i) => pdfCard(x,i)).join("")}
    <b style="font-size:20px">AI Tools</b>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:11px;margin-top:12px">
      ${[["📖","Samjho","Aasan bhasha me","#7c3aed"],
         ["❓","Sawal","Puchho jawab pao","#ea580c"],
         ["📄","Saar","Chhota aur tez","#16a34a"]].map(([i,t,b,r]) => `
        <button onclick="pdfFooter('Samjho')" style="padding:19px 5px;
          border-radius:21px;background:#12122a;border:1px solid ${r};color:#fff">
          <span style="font-size:40px;display:block">${i}</span>
          <b>${t}</b><br><small style="color:#9a9ac2">${b}</small>
        </button>`).join("")}
    </div>`;

  if(n === "Samjho") box.innerHTML = `
    <div style="padding:18px;border-radius:23px;
         background:linear-gradient(145deg,#ef4444,#991b1b)">
      <b style="font-size:27px">PDF AI ✦</b>
      <p style="margin:5px 0">PDF ko samjho, sawal puchho aur notes banao</p>
    </div>
    <div style="display:flex;gap:14px;padding:15px;margin-top:14px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <div style="width:34%;height:150px;border-radius:15px;background:#fff7e8;
           color:#1e293b;padding:13px">
        <b>${p.naam.replace(".pdf","")}</b>
        <p style="font-size:12px;line-height:1.6">${p.text.slice(0,120)}...</p>
      </div>
      <div style="flex:1">
        <b style="font-size:19px">${p.naam}</b><br>
        <span style="display:inline-block;margin:10px 0;padding:7px 13px;
          border-radius:999px;background:#7c3aed">✦ AI Ready</span>
        <p style="color:#9a9ac2">${p.page} page · ${p.samay}</p>
        <input type="file" accept=".pdf,.txt" onchange="pdfUpload(this)">
      </div>
    </div>
    <div style="padding:17px;margin-top:14px;border-radius:22px;
         background:linear-gradient(160deg,#1e1b4b,#11112b);
         border:1px solid #7c3aed">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:21px">✦ AI Summary</b>
        <span style="padding:7px 13px;border-radius:10px;background:#7c3aed">Hindi</span>
      </div>
      <div id="saarBox" style="line-height:1.75">
        ${p.saar || "<p style='color:#b9b9d6'>Saar Banao dabao, main baatein point me milengi.</p>"}
      </div>
    </div>
    <div id="pdfChat" style="margin-top:14px"></div>
    <div style="display:flex;gap:9px;margin-top:12px">
      <input id="pdfSawal" placeholder="Is PDF ke baare me sawal puchho..."
        style="flex:1" onkeydown="if(event.key==='Enter')pdfSawalPuchho()">
      <button onclick="pdfSawalPuchho()" style="width:56px;height:56px;
        border-radius:50%;border:none;color:#fff;font-size:22px;
        background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
    </div>
    <div style="display:flex;gap:10px;margin-top:13px">
      <button class="bigBtn" onclick="saarBanao()">Saar Banao<br>
        <small>Summary Notes</small></button>
      <button class="bigBtn ghost" onclick="document.getElementById('pdfSawal').focus()">
        Sawal Puchho<br><small>Ask Anything</small></button>
    </div>`;

  if(n === "Banao") box.innerHTML = `
    <div style="padding:19px;border-radius:23px;
         background:linear-gradient(145deg,#ef4444,#991b1b)">
      <b style="font-size:28px">PDF AI</b>
      <p style="margin:5px 0">Apna content likho, PDF ready</p>
      <span style="font-size:58px;float:right">🤖</span>
    </div>
    <b style="display:block;margin:17px 0 7px">PDF Title *</b>
    <input id="pdfTitle" placeholder="e.g. Meri Kahani, Notes, Resume">
    <div style="display:flex;justify-content:space-between;margin:16px 0 7px">
      <b>Content Likho *</b><span style="color:#9a9ac2">0 / 2000</span>
    </div>
    <textarea id="pdfContent" maxlength="2000" style="min-height:130px"
      placeholder="Yahan apna content likho... kahani, notes, report, resume ya kuch bhi!"
      oninput="pdfPreview()"></textarea>
    <div style="display:flex;justify-content:flex-end;gap:16px;margin:8px 0">
      <button onclick="alert('Voice wala hissa baad me')" style="background:none;
        border:none;color:#fff">🎤 Voice</button>
      <button onclick="aiLikho()" style="background:none;border:none;
        color:#c084fc;font-weight:bold">✦ AI Likho</button>
    </div>
    <b>Template Chuno</b>
    <div style="display:flex;gap:9px;overflow:auto;margin:11px 0">
      ${["Notes","Resume","Kahani","Report"].map(t => `
        <button onclick="template='${t}';pdfFooter('Banao')"
          style="padding:13px 19px;border-radius:999px;color:#fff;font-weight:bold;
            border:1px solid #4c3a8a;white-space:nowrap;
            background:${template === t
              ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
          ${t}</button>`).join("")}
    </div>
    <b>PDF Color Chuno</b>
    <div style="display:flex;gap:13px;margin:12px 0">
      ${["#1e3a8a","#b91c1c","#16a34a","#7c3aed","#374151","#d97706"].map(r => `
        <button onclick="pdfRang='${r}';pdfFooter('Banao')"
          style="width:52px;height:52px;border-radius:50%;background:${r};
            border:${pdfRang === r ? "4px solid #fff" : "2px solid #ffffff44"};
            color:#fff;font-size:20px">${pdfRang === r ? "✓" : ""}</button>`).join("")}
    </div>
    <div style="display:flex;justify-content:space-between">
      <b>Page Preview</b><span style="color:#9a9ac2">A4 · Page 1</span>
    </div>
    <div id="pdfPreview" style="margin:12px 0;padding:22px;border-radius:12px;
         background:#fff;color:#1e293b;min-height:230px">
      <div style="height:22px;background:${pdfRang};margin:-22px -22px 18px"></div>
      <h2 id="previewTitle" style="color:${pdfRang}">Meri Kahani</h2>
      <span style="font-size:74px;float:right">🐼</span>
      <p id="previewText" style="line-height:1.75;color:#475569">
        Yaha tumhara likha dikhega.</p>
    </div>
    <button class="bigBtn gold" onclick="pdfBanao()">📄 PDF Banao →</button>`;

  if(n === "Meri") box.innerHTML = `
    <b style="font-size:21px">Meri PDF · ${meriPdf.length}</b>
    <div style="height:11px;background:#333;border-radius:99px;margin:13px 0">
      <div style="height:11px;border-radius:99px;
           background:linear-gradient(90deg,#ef4444,#a855f7);
           width:${Math.min(90, meriPdf.length * 14)}%"></div>
    </div>
    ${meriPdf.map((x,i) => `
      <div style="padding:14px;margin:11px 0;border-radius:20px;
           background:#12122a;border:1px solid #33335c">
        <div style="display:flex;gap:13px;align-items:center">
          <div style="width:56px;height:68px;border-radius:12px;display:grid;
               place-items:center;font-weight:bold;
               background:linear-gradient(160deg,${x.rang},#11112b)">PDF</div>
          <div style="flex:1"><b>${x.naam}</b><br>
            <span style="color:#9a9ac2;font-size:13px">
              ${x.page} page · ${x.samay}</span></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="bigBtn" onclick="pdfKholo(${i})">Padho</button>
          <button class="bigBtn ghost" onclick="communityPdfDaalo(${i})">
            Community</button>
          <button class="bigBtn ghost" onclick="pdfHatao(${i})">Hatao</button>
        </div>
      </div>`).join("")}`;

  if(n === "Community"){
    const list = communityPdf.map((x,i) => ({...x, asli:i}))
      .filter(x => communityKism === "Sab" || x.kism === communityKism);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:27px">Community</b>
        <button class="bigBtn gold" style="width:auto;padding:12px 16px"
          onclick="pdfFooter('Meri')">+ Apni PDF Daalo</button>
      </div>
      <div style="display:flex;gap:8px;overflow:auto;margin:15px 0">
        ${["Sab","Notes","Kahani","Padhai"].map(k => `
          <button onclick="communityKism='${k}';pdfFooter('Community')"
            style="padding:12px 19px;border-radius:999px;color:#fff;font-weight:bold;
              border:1px solid #4c3a8a;white-space:nowrap;
              background:${communityKism === k
                ? "linear-gradient(145deg,#a855f7,#6d28d9)" : "#17172b"}">
            ${k}</button>`).join("")}
      </div>
      ${list.map(x => `
        <div style="padding:15px;margin:14px 0;border-radius:23px;background:#12122a;
             border:1px solid #33335c;position:relative">
          ${x.lekhak === "Tum" ? `
            <span style="position:absolute;top:13px;left:13px;z-index:2;
              padding:7px 13px;border-radius:999px;background:#f59e0b;
              color:#111;font-size:12px;font-weight:bold">★ Meri PDF</span>` : ""}
          <div style="display:flex;gap:14px">
            <div style="width:34%;height:145px;border-radius:16px;display:grid;
                 place-items:center;font-weight:bold;font-size:21px;
                 background:linear-gradient(160deg,${x.rang},#11112b)">PDF</div>
            <div style="flex:1">
              <b style="font-size:19px">${x.naam}</b><br>
              <span style="color:#c084fc">${x.lekhak} ne daali</span><br>
              <span style="color:#9a9ac2;font-size:13px">
                ${x.kism} · ${x.page} page · ${x.samay}</span>
              <p style="color:#b9b9d6;font-size:14px">${x.text.slice(0,90)}...</p>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;margin-top:13px">
            <button class="bigBtn" style="flex:1"
              onclick="communityPdfPadho(${x.asli})">▶ Padho</button>
            <button onclick="pdfPasand(${x.asli})" style="background:none;
              border:none;color:#fff">
              <span style="color:#ec4899;font-size:23px">
                ${x.pasandKiya ? "♥" : "♡"}</span> ${x.pasand}</button>
            <button onclick="pdfCommentKholo(${x.asli})" style="background:none;
              border:none;color:#fff">💬 ${x.comment.length}</button>
            <button onclick="pdfBaanto('${x.naam}')" style="background:none;
              border:none;color:#fff;font-size:21px">➦</button>
          </div>
          <div id="pdfcomment-${x.asli}">
            ${khulaComment === x.asli ? pdfCommentHtml(x) : ""}
          </div>
        </div>`).join("")}`;
  }

  if(n === "Menu") box.innerHTML = `
    <div style="display:flex;gap:14px;align-items:center;padding:17px;
         border-radius:22px;background:#12122a;border:1px solid #33335c">
      <span style="font-size:58px">🐼</span>
      <div><b style="font-size:21px">Khiladi</b><br>
        <span style="color:#9a9ac2">${meriPdf.length} PDF banayi</span></div>
    </div>
    ${[["PDF Jodo","alert('Do PDF jodna library se hoga, baad me')"],
       ["PDF Alag Karo","alert('Page alag karna baad me aayega')"],
       ["Photo Se PDF","pdfFooter('Banao')"],
       ["Community Dekho","pdfFooter('Community')"],
       ["Firebase Save","alert('Firebase last me lagega bhai')"]]
      .map(([t,f]) => `
      <button class="bigBtn ghost" style="margin:7px 0" onclick="${f}">${t}</button>
    `).join("")}`;
};

window.pdfUpload = async input => {
  const f = input.files[0];
  if(!f) return;
  const raw = await f.text();
  const text = raw.replace(/[^\x20-\x7E\n]/g, " ")
    .replace(/\s+/g, " ").slice(0, 8000);
  meriPdf.unshift({
    naam:f.name, page:Math.max(1, Math.round(text.length / 1800)),
    rang:"#dc2626", text:text || "Is PDF ka text nahi nikla bhai.",
    saar:"", samay:"Abhi"
  });
  abhiPdf = 0;
  savePdf();
  alert(f.name + " aa gayi bhai. Saar Banao dabao.");
  pdfFooter("Samjho");
};
window.pdfKholo = i => { abhiPdf = i; pdfFooter("Samjho"); };
window.pdfHatao = i => {
  meriPdf.splice(i, 1);
  abhiPdf = 0;
  savePdf();
  pdfFooter("Meri");
};

window.saarBanao = async () => {
  const p = meriPdf[abhiPdf];
  const box = document.getElementById("saarBox");
  box.innerHTML = "<p>Saar ban raha hai bhai, ruk...</p>";
  try{
    p.saar = await askAI(
      "Is PDF ka saar Hindi me point bana ke do, har point nayi line: " +
      p.text.slice(0, 5000));
  }catch(e){
    p.saar = "• " + p.text.slice(0, 220);
  }
  p.saar = p.saar.split("\n").filter(Boolean)
    .map(l => "<p>● " + l.replace(/^[•\-*]\s*/, "") + "</p>").join("");
  savePdf();
  box.innerHTML = p.saar;
};

window.pdfSawalPuchho = async () => {
  const input = document.getElementById("pdfSawal");
  const sawal = input.value.trim();
  if(!sawal) return;
  const chat = document.getElementById("pdfChat");
  chat.innerHTML += `
    <div style="display:flex;justify-content:flex-end;margin:10px 0">
      <div style="max-width:80%;padding:13px 16px;border-radius:19px 19px 5px 19px;
           background:linear-gradient(145deg,#2563eb,#6d28d9)">${sawal}</div>
    </div><p style="color:#9a9ac2">AI soch raha hai...</p>`;
  input.value = "";
  let jawab;
  try{
    jawab = await askAI(
      "Is PDF ke aadhar par Hindi me jawab do.\nPDF: " +
      meriPdf[abhiPdf].text.slice(0, 5000) + "\nSawal: " + sawal);
  }catch(e){
    jawab = "Brain se baat nahi hui bhai, phir try karo.";
  }
  chat.lastElementChild.remove();
  chat.innerHTML += `
    <div style="display:flex;gap:10px;margin:10px 0">
      <span style="width:42px;height:42px;border-radius:50%;display:grid;
        place-items:center;background:linear-gradient(145deg,#2563eb,#a855f7);
        font-weight:bold">AI</span>
      <div style="flex:1;padding:14px;border-radius:19px 19px 19px 5px;
           background:#17172b;line-height:1.65">${jawab}</div>
    </div>`;
};

window.pdfPreview = () => {
  const title = document.getElementById("pdfTitle")?.value;
  const text = document.getElementById("pdfContent")?.value;
  if(title) document.getElementById("previewTitle").innerText = title;
  if(text) document.getElementById("previewText").innerText = text.slice(0, 300);
};
window.aiLikho = async () => {
  const title = document.getElementById("pdfTitle").value.trim() || "Meri Kahani";
  const area = document.getElementById("pdfContent");
  area.value = "AI likh raha hai...";
  try{
    area.value = await askAI(
      title + " par " + template + " style me Hindi me likh do, 250 shabd.");
  }catch(e){
    area.value = title + " ki kahani yaha se shuru hoti hai.";
  }
  pdfPreview();
};
window.pdfBanao = () => {
  const title = document.getElementById("pdfTitle").value.trim() || "Meri Kahani";
  const text = document.getElementById("pdfContent").value.trim();
  if(!text) return alert("Kuch likho bhai, ya AI Likho dabao");
  meriPdf.unshift({
    naam:title + ".pdf", page:Math.max(1, Math.round(text.length / 1800)),
    rang:pdfRang, text, saar:"", samay:"Abhi"
  });
  savePdf();
  const w = window.open("", "_blank");
  w.document.write(`
    <div style="font-family:Arial;padding:36px">
      <div style="height:24px;background:${pdfRang}"></div>
      <h1 style="color:${pdfRang}">${title}</h1>
      <p style="white-space:pre-wrap;line-height:1.85;font-size:17px">${text}</p>
      <p style="color:#888">Page 1 · PDF AI</p>
    </div>`);
  w.document.close();
  w.print();
  alert("PDF ban gayi bhai, Meri me save bhi ho gayi.");
};

window.communityPdfDaalo = i => {
  const p = meriPdf[i];
  communityPdf.unshift({
    naam:p.naam.replace(".pdf",""), lekhak:"Tum", kism:"Notes",
    page:p.page, rang:p.rang, pasand:0, pasandKiya:false,
    samay:"Abhi abhi", text:p.text, comment:[]
  });
  saveCommunity();
  communityKism = "Sab"; khulaComment = 0;
  alert(p.naam + " Community me chali gayi brother.");
  pdfFooter("Community");
};
window.communityPdfPadho = i => {
  const x = communityPdf[i];
  meriPdf.unshift({
    naam:x.naam + ".pdf", page:x.page, rang:x.rang,
    text:x.text, saar:"", samay:x.samay
  });
  abhiPdf = 0;
  savePdf();
  pdfFooter("Samjho");
};
window.pdfPasand = i => {
  const x = communityPdf[i];
  x.pasandKiya = !x.pasandKiya;
  x.pasand += x.pasandKiya ? 1 : -1;
  saveCommunity();
  pdfFooter("Community");
};
function pdfCommentHtml(x){
  const i = communityPdf.indexOf(x);
  return `
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid #ffffff22">
      ${x.comment.map(([naam,baat]) => `
        <div style="display:flex;gap:10px;align-items:center;margin:11px 0">
          <span style="width:40px;height:40px;border-radius:50%;display:grid;
            place-items:center;background:#312e81">
            ${naam === "Tum" ? "🐼" : "🧑"}</span>
          <span><b>${naam}</b> &nbsp;${baat}</span>
        </div>`).join("")}
      <div style="display:flex;gap:9px;align-items:center;margin-top:12px">
        <span style="font-size:34px">🐼</span>
        <input id="pdfcommentIn-${i}" placeholder="Comment likhein" style="flex:1">
        <button onclick="pdfCommentBhejo(${i})" style="width:52px;height:52px;
          border-radius:50%;border:none;color:#fff;font-size:21px;
          background:linear-gradient(145deg,#a855f7,#6d28d9)">➤</button>
      </div>
    </div>`;
}
window.pdfCommentKholo = i => {
  khulaComment = khulaComment === i ? -1 : i;
  pdfFooter("Community");
};
window.pdfCommentBhejo = i => {
  const input = document.getElementById("pdfcommentIn-" + i);
  if(!input.value.trim()) return;
  communityPdf[i].comment.push(["Tum", input.value.trim()]);
  saveCommunity();
  khulaComment = i;
  pdfFooter("Community");
};
window.pdfBaanto = async naam => {
  const baat = "Ye PDF padho: " + naam + " - Hamara AI PDF Community";
  if(navigator.share) navigator.share({ title:naam, text:baat });
  else{
    await navigator.clipboard?.writeText(baat);
    alert("Baantne wala sandesh copy ho gaya brother.");
  }
};
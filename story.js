import { askAI } from "./brain-link.js";

let kahani = "", mod = 0;

window.openStory = () => {
  kholoPanel("Kahani Mode", `
    <p style="color:#9a9ac2;font-size:13px">
      AI kahani sunayega, beech me 3 raste dega.
      Tu jo chunege, kahani waisi hi aage badhegi.
      10 mod ke baad ant hoga.
    </p>
    <select id="storyType">
      <option value="ek chhota panda aur uska dost, jungle me khazana dhundhne nikle">
        Panda aur Khazana
      </option>
      <option value="ek ladka jisko achanak jaadu wali ghadi mili, time ruk jata hai">
        Jaadu Wali Ghadi
      </option>
      <option value="ek chhota robot jo insaan banna chahta hai">
        Robot Dost
      </option>
      <option value="purane kile me chhupa raaz, raat ko awaazein aati hai">
        Purana Kila
      </option>
      <option value="space me kho gaya astronaut, ek ajib grah par utra">
        Space Wala
      </option>
    </select>
    <input id="storyHero"
      placeholder="Hero ka naam, khaali chhoda toh tera naam">
    <button class="bigBtn" onclick="kahaniShuru()">
      Kahani Shuru Karo
    </button>
    <div id="storyBox"></div>`);
  window.playAppMusic?.("lofi");
};

window.kahaniShuru = async () => {
  const hero = document.getElementById("storyHero").value.trim() ||
    window.myProfile?.username || "Chotu";
  const vishay = document.getElementById("storyType").value;
  kahani = "";
  mod = 0;
  await kahaniAage(
    "Kahani shuru kar: " + vishay + ". Hero ka naam " + hero + " hai.");
};

async function kahaniAage(mereFaisla){
  const box = document.getElementById("storyBox");
  box.innerHTML =
    `<div class="bubble ai">Kahani likh raha hu...</div>`;
  mod++;
  const aakhri = mod >= 10;

  const puchho = `
Tu kahani sunane wala hai. Roman Hindi me, asaan bhasha me.
Ab tak ki kahani: ${kahani || "(abhi shuru hai)"}
Ab ye hua: ${mereFaisla}

Ab kahani ko 6-8 line aage badha. Mazedaar rakh, thoda suspense.
${aakhri
  ? "Ye aakhri hissa hai. Kahani ka accha ant kar, aur aakhir me likh: KAHANI KHATAM"
  : `Aakhir me bilkul is tarah 3 raste de, alag line me:
1. pehla rasta
2. dusra rasta
3. teesra rasta`}
Sirf kahani likh, kuch aur mat bol.`;

  try{
    const jawab = await askAI(
      puchho, window.currentUser?.email || "");
    kahani += "\n" + jawab;

    const line = jawab.split("\n");
    const raste = line.filter(l => /^[123][.)]/.test(l.trim()));
    const katha = line
      .filter(l => !/^[123][.)]/.test(l.trim()))
      .join("\n").trim();

    box.innerHTML = "";
    const div = document.createElement("div");
    div.className = "bubble ai";
    div.innerText = katha;
    box.appendChild(div);

    const modText = document.createElement("p");
    modText.style.cssText = "color:#9a9ac2;font-size:12px";
    modText.innerText = "Mod " + mod + " / 10";
    box.appendChild(modText);

    raste.forEach(r => {
      const saaf = r.replace(/^[123][.)]\s*/, "").trim();
      const btn = document.createElement("button");
      btn.className = "bigBtn ghost";
      btn.innerText = r;
      btn.onclick = () => kahaniAage(saaf);
      box.appendChild(btn);
    });

    if(aakhri){
      const saveBtn = document.createElement("button");
      saveBtn.className = "bigBtn good";
      saveBtn.innerText = "Kahani Save Karo";
      saveBtn.onclick = kahaniSave;
      box.appendChild(saveBtn);

      const nayiBtn = document.createElement("button");
      nayiBtn.className = "bigBtn";
      nayiBtn.innerText = "Nayi Kahani";
      nayiBtn.onclick = openStory;
      box.appendChild(nayiBtn);
    }else{
      const input = document.createElement("input");
      input.id = "apnaRasta";
      input.placeholder = "Ya apna rasta khud likho...";
      box.appendChild(input);

      const btn = document.createElement("button");
      btn.className = "bigBtn";
      btn.innerText = "Mera Wala Rasta";
      btn.onclick = () => {
        const t = input.value.trim();
        if(!t) return alert("Kuch likh toh sahi bhai");
        kahaniAage(t);
      };
      box.appendChild(btn);
    }

    document.getElementById("panel").scrollTop =
      document.getElementById("panel").scrollHeight;
  }catch(e){
    box.innerHTML = `
      <div class="bubble ai">Brain thaka hai bhai, phir dabao</div>
      <button class="bigBtn" onclick="kahaniPhir()">Phir Try Karo</button>`;
    window._aakhriFaisla = mereFaisla;
    mod--;
  }
}

window.kahaniPhir = () => kahaniAage(window._aakhriFaisla || "aage badho");

window.kahaniSave = () => {
  window.saveFile?.("Kahani", kahani);
  alert("Save ho gayi bhai, Saved me milegi");
};
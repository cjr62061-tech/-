import { db } from "./firebase.js";
import { collection, getDocs }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const INAAM = [20, 30, 50, 70, 100, 150, 300];

function aajKaDin(){
  return new Date().toDateString();
}

window.rozInaamCheck = () => {
  if(!window.currentUser) return;
  if(localStorage.getItem("inaamDin") === aajKaDin()) return;
  setTimeout(rozInaamDikhao, 1500);
};

window.rozInaamDikhao = () => {
  let din = +(localStorage.getItem("inaamLagatar") || 0);
  const kal = new Date(Date.now() - 86400000).toDateString();
  if(localStorage.getItem("inaamDin") !== kal) din = 0;

  kholoPanel("Roz Wala Inaam", `
    <div style="text-align:center;padding:8px 0">
      <div style="width:92px;height:92px;border-radius:28px;margin:auto;
        display:grid;place-items:center;
        background:linear-gradient(135deg,#6d5cff,#00c2ff);
        box-shadow:0 18px 42px rgba(109,92,255,.5)">
        <i data-lucide="gift" style="width:46px;height:46px"></i>
      </div>
    </div>
    <p style="text-align:center">
      Roz aao, roz gems lo.<br>
      7ve din <b>300 gems</b> milenge
    </p>
    <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">
      ${INAAM.map((g, i) => `
        <div style="width:64px;padding:11px 0;text-align:center;
          border-radius:15px;
          background:${i === din ? "#6d5cff" :
            i < din ? "#1f5c3a" : "#17172b"};
          border:1px solid #33335c">
          <b>${i < din ? "Done" : g}</b><br>
          <small>Din ${i + 1}</small>
        </div>`).join("")}
    </div>
    <button class="bigBtn" onclick="inaamLo(${din})">
      Aaj Ke ${INAAM[din]} Gems Lo
    </button>`);
  window.iconBanao?.();
};

window.inaamLo = async din => {
  const gems = (window.myProfile?.gems ?? 100) + INAAM[din];
  await window.updateMyProfile({ gems });
  localStorage.setItem("inaamDin", aajKaDin());
  localStorage.setItem("inaamLagatar", (din + 1) % 7);
  alert(INAAM[din] + " gems mil gaye bhai. Kal phir aana, zyada milega");
  closeAll();
};

window.openLeaderboard = async () => {
  kholoPanel("Top Players", "<p>Load ho raha hai...</p>");
  let list = [];
  try{
    const snap = await getDocs(collection(db, "users"));
    list = snap.docs.map(d => d.data())
      .sort((a, b) => (b.wins ?? 0) - (a.wins ?? 0))
      .slice(0, 20);
  }catch(e){
    document.getElementById("panelBody").innerHTML =
      "<p>List nahi aayi bhai, login kiya hai kya?</p>";
    return;
  }

  const mera = window.myProfile?.username;
  const box = document.getElementById("panelBody");
  box.innerHTML =
    `<p style="color:#9a9ac2;font-size:13px">
       Jeet ke hisaab se. Fight jeeto, upar chadho.
     </p>`;

  if(!list.length){
    box.innerHTML += "<p>Abhi koi nahi hai, tu pehla ban bhai</p>";
    return;
  }

  list.forEach((u, i) => {
    const row = document.createElement("div");
    row.className = "userRow";
    if(u.username === mera){
      row.style.border = "1px solid #6d5cff";
    }

    const number = document.createElement("span");
    number.style.cssText = "font-size:19px;font-weight:800;min-width:34px";
    number.innerText = i + 1;
    number.style.color =
      i === 0 ? "#ffd54d" : i === 1 ? "#d8d8f5" :
      i === 2 ? "#ff9a5c" : "#9a9ac2";

    const naam = document.createElement("b");
    naam.style.cursor = "pointer";
    naam.innerText = "@" + u.username +
      (u.plan === "king" ? " | King" :
       u.plan === "pro" ? " | Pro" : "");
    const small = document.createElement("small");
    small.style.cssText = "display:block;color:#9a9ac2;font-weight:400";
    small.innerText = "Level " + (u.level ?? 1);
    naam.appendChild(small);
    naam.onclick = () => window.profileKholo?.(u.username);

    const jeet = document.createElement("span");
    jeet.innerText = (u.wins ?? 0) + " jeet";

    row.append(number, naam, jeet);
    box.appendChild(row);
  });
};
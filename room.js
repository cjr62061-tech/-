const ROOM_RANG = [
  ["Baingani", "#3a2f5e"], ["Gulaabi", "#6d214f"],
  ["Neela", "#123a5e"], ["Hara", "#14532d"],
  ["Sunehra", "#6b4e12"], ["Laal", "#5e1a1a"]
];
const ROOM_CHEEZ = [
  ["sofa", "Sofa", 0], ["tv", "TV", 200],
  ["lamp", "Lamp", 100], ["ped", "Ped", 80],
  ["photo", "Photo Frame", 150], ["gadda", "Rang Biranga Gadda", 120]
];

function roomData(){
  return JSON.parse(localStorage.getItem("meraRoom") ||
    '{"rang":"#3a2f5e","cheezein":["sofa"]}');
}
function roomSave(d){ localStorage.setItem("meraRoom", JSON.stringify(d)); }

window.openRoom = () => {
  const d = roomData();
  kholoPanel("Apna Room Sajao", `
    <div id="roomDikhawa" style="height:270px;border-radius:24px;
      position:relative;overflow:hidden;background:${d.rang};
      border:1px solid #33335c"></div>
    <h3>Deewar ka rang</h3>
    <div style="display:flex;gap:7px;flex-wrap:wrap">
      ${ROOM_RANG.map(([naam, rang]) => `
        <button class="bigBtn ghost" style="flex:1;min-width:100px"
          onclick="roomRang('${rang}')">${naam}</button>`).join("")}
    </div>
    <h3>Cheezein lagao</h3>
    ${ROOM_CHEEZ.map(([id, naam, daam]) => `
      <div class="userRow"><b>${naam}</b><span>${daam ? daam + " gems" : "Muft"}</span>
        <button onclick="roomCheez('${id}',${daam})">
          ${d.cheezein.includes(id) ? "Laga Hai" : "Lagao"}
        </button>
      </div>`).join("")}
    <button class="bigBtn" onclick="openCozy()">Cozy Loft Me Jao</button>
    <p style="font-size:12px;color:#9a9ac2">
      Rang aur cheez yahi save hogi. Agli baar room waisa hi milega.
    </p>`);
  roomDikhao();
};

function roomDikhao(){
  const box = document.getElementById("roomDikhawa");
  if(!box) return;
  const d = roomData();
  box.style.background = d.rang;
  const jagah = {
    sofa:'<div style="position:absolute;left:22%;bottom:34px;width:56%;height:62px;border-radius:18px;background:#ff9ecb"></div>',
    tv:'<div style="position:absolute;right:18px;top:34px;width:96px;height:58px;border-radius:10px;background:#00c2ff;border:5px solid #111122"></div>',
    lamp:'<div style="position:absolute;right:34px;bottom:34px;width:34px;height:34px;border-radius:50%;background:#ffd9a0;box-shadow:0 0 42px #ffb36b"></div>',
    ped:'<div style="position:absolute;left:22px;bottom:34px;width:58px;height:58px;border-radius:50%;background:#2e8b47"></div>',
    photo:'<div style="position:absolute;left:24px;top:28px;width:62px;height:78px;border-radius:8px;background:#8b7cff;border:5px solid #ffd54d"></div>',
    gadda:'<div style="position:absolute;left:30%;bottom:12px;width:40%;height:22px;border-radius:50%;background:linear-gradient(90deg,#ff5ca8,#ffd54d,#4dc3ff)"></div>'
  };
  box.innerHTML =
    '<div style="position:absolute;left:0;right:0;bottom:0;height:34px;background:#8a5a3b"></div>' +
    d.cheezein.map(id => jagah[id] || "").join("");
}

window.roomRang = rang => {
  const d = roomData();
  d.rang = rang;
  roomSave(d);
  roomDikhao();
};

window.roomCheez = async (id, daam) => {
  const d = roomData();
  if(d.cheezein.includes(id)){
    d.cheezein = d.cheezein.filter(x => x !== id);
    roomSave(d);
    return openRoom();
  }
  if(daam){
    if(!window.currentUser) return openPanel("login");
    const gems = window.myProfile?.gems ?? 100;
    if(gems < daam) return alert("Gems kam hai bhai, fight jeet ke laa");
    await window.updateMyProfile({ gems: gems - daam });
  }
  d.cheezein.push(id);
  roomSave(d);
  openRoom();
};
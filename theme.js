const THEME = {
  baingani:{
    naam:"Baingani", bg:"#070812", panel:"#14142a",
    button:"linear-gradient(135deg,#6d5cff,#00c2ff)", text:"#ffffff"
  },
  gulaabi:{
    naam:"Gulaabi", bg:"#1b0714", panel:"#331024",
    button:"linear-gradient(135deg,#ff5ca8,#ffb36b)", text:"#fff5fa"
  },
  hara:{
    naam:"Hara Jungle", bg:"#06150d", panel:"#12301f",
    button:"linear-gradient(135deg,#1faa59,#b6e388)", text:"#f2fff6"
  },
  neela:{
    naam:"Neela Samundar", bg:"#041423", panel:"#0d2b45",
    button:"linear-gradient(135deg,#0077ff,#00e5ff)", text:"#eef9ff"
  },
  sona:{
    naam:"Sunehra King", bg:"#171006", panel:"#33240d",
    button:"linear-gradient(135deg,#b8860b,#ffd54d)", text:"#fff8df"
  },
  laal:{
    naam:"Laal Aag", bg:"#1a0505", panel:"#361010",
    button:"linear-gradient(135deg,#d90429,#ff8c42)", text:"#fff3f0"
  },
  safed:{
    naam:"Safed Din", bg:"#f4f6fb", panel:"#ffffff",
    button:"linear-gradient(135deg,#6d5cff,#00a8ff)", text:"#17172b"
  }
};

function themeLagao(id){
  const t = THEME[id] || THEME.baingani;
  let style = document.getElementById("meraTheme");
  if(!style){
    style = document.createElement("style");
    style.id = "meraTheme";
    document.head.appendChild(style);
  }
  style.innerHTML = `
    body{background:${t.bg}!important;color:${t.text}!important}
    #panel,#drawer,.bubble,.userRow,.profileCard{
      background:${t.panel}!important;color:${t.text}!important}
    .bigBtn{background:${t.button}!important;color:#fff!important}
    .bigBtn.ghost{background:rgba(127,127,180,.14)!important}
    .bigBtn.danger{background:linear-gradient(135deg,#d90429,#ff5c5c)!important}
    .bigBtn.good{background:linear-gradient(135deg,#159947,#35d07f)!important}
    .bigBtn.gold{background:linear-gradient(135deg,#b8860b,#ffd54d)!important;color:#241a00!important}
    input,textarea,select{
      background:${t.panel}!important;color:${t.text}!important;
      border:1px solid #555577!important}
    .composer input,.searchBox input{
      background:transparent!important;border:0!important}
  `;
  localStorage.setItem("meraTheme", id);
}

function naamLagao(){
  const naam = localStorage.getItem("appNaam") || "Hamara AI";
  document.title = naam;
  const jagah = document.getElementById("appName");
  if(jagah) jagah.innerText = naam;
}

function aksharLagao(size){
  document.documentElement.style.fontSize = size + "px";
  localStorage.setItem("aksharSize", size);
}

window.openTheme = () => {
  const chuna = localStorage.getItem("meraTheme") || "baingani";
  const naam = localStorage.getItem("appNaam") || "Hamara AI";
  const size = localStorage.getItem("aksharSize") || 16;

  kholoPanel("App Ka Rang", `
    <h3>App ka naam</h3>
    <input id="nayaAppNaam" placeholder="App ka naam likho">
    <button class="bigBtn" onclick="appNaamBadlo()">
      Naam Lagao
    </button>

    <h3>Rang chuno</h3>
    ${Object.entries(THEME).map(([id, t]) => `
      <button class="bigBtn ${id === chuna ? "good" : "ghost"}"
        onclick="themeChuno('${id}')">
        ${t.naam}${id === chuna ? " | Chuna Hua" : ""}
      </button>`).join("")}

    <h3>Akshar ka size</h3>
    <input type="range" min="14" max="21" value="${size}"
      oninput="aksharBadlo(this.value)" style="width:100%">
    <p style="color:#9a9ac2;font-size:13px">
      Chhota ya bada, jaisa aankh ko accha lage.
    </p>

    <button class="bigBtn danger" onclick="themeReset()">
      Pehle Wala Kar Do
    </button>`);

  document.getElementById("nayaAppNaam").value = naam;
};

window.themeChuno = id => {
  themeLagao(id);
  openTheme();
};

window.appNaamBadlo = () => {
  const naam = document.getElementById("nayaAppNaam").value.trim();
  if(!naam) return alert("Naam likh toh sahi bhai");
  localStorage.setItem("appNaam", naam.slice(0, 30));
  naamLagao();
  alert("Ho gaya bhai, ab app ka naam hai: " + naam);
};

window.aksharBadlo = size => aksharLagao(size);

window.themeReset = () => {
  localStorage.removeItem("meraTheme");
  localStorage.removeItem("appNaam");
  localStorage.removeItem("aksharSize");
  themeLagao("baingani");
  naamLagao();
  aksharLagao(16);
  openTheme();
};

themeLagao(localStorage.getItem("meraTheme") || "baingani");
naamLagao();
aksharLagao(localStorage.getItem("aksharSize") || 16);
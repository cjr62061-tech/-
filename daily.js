const ROZ_SAWAL = [
  ["Aaj ka sawal: Bharat ka rashtriya pakshi kaun sa hai?",
    ["Mor","Tota","Kabutar","Koyal"], 0],
  ["Aaj ka sawal: 9 x 8 kitna hota hai?",
    ["64","72","81","69"], 1],
  ["Aaj ka sawal: Sabse lambi nadi Bharat me kaun si hai?",
    ["Yamuna","Godavari","Ganga","Narmada"], 2],
  ["Aaj ka sawal: Paani kitne degree par ubalta hai?",
    ["90","80","120","100"], 3],
  ["Aaj ka sawal: Chand par pehle kaun gaya tha?",
    ["Neil Armstrong","Yuri Gagarin","Rakesh Sharma","Kalpana Chawla"], 0],
  ["Aaj ka sawal: Ek ghante me kitne second hote hai?",
    ["600","3600","360","6000"], 1],
  ["Aaj ka sawal: Sabse bada samundar kaun sa hai?",
    ["Hind","Atlantic","Prashant","Arctic"], 2]
];

function aajWala(){
  const din = Math.floor(Date.now() / 86400000);
  return ROZ_SAWAL[din % ROZ_SAWAL.length];
}

window.openDaily = () => {
  const hoGaya = localStorage.getItem("rozSawalDin") ===
    new Date().toDateString();
  const [sawal, jawab, sahi] = aajWala();

  kholoPanel("Roz Ka Sawal", `
    <p style="color:#9a9ac2">
      Roz ek sawal, sahi jawab par <b>30 gems</b>.
      Kal naya sawal aayega.
    </p>
    <h3 id="rozSawal"></h3>
    <div id="rozJawab"></div>
    ${hoGaya ? "<p>Aaj wala ho gaya bhai, kal phir aana.</p>" : ""}`);

  document.getElementById("rozSawal").innerText = sawal;
  const box = document.getElementById("rozJawab");
  jawab.forEach((j, i) => {
    const btn = document.createElement("button");
    btn.className = "bigBtn ghost";
    btn.style.textAlign = "left";
    btn.innerText = "ABCD"[i] + ". " + j;
    btn.disabled = hoGaya;
    btn.onclick = () => rozJawabDo(i, sahi, jawab);
    box.appendChild(btn);
  });
};

window.rozJawabDo = async (chuna, sahi, jawab) => {
  localStorage.setItem("rozSawalDin", new Date().toDateString());
  if(chuna === sahi){
    if(window.currentUser){
      await window.updateMyProfile({
        gems: (window.myProfile?.gems ?? 100) + 30
      });
    }
    alert("Sahi bhai. 30 gems mile. Kal naya sawal");
  }else{
    alert("Galat. Sahi tha: " + jawab[sahi] + ". Kal phir try karna");
  }
  openDaily();
};
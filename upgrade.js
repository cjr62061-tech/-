const PLAN = [
  {
    id:"free", naam:"Free", daam:0,
    baatein:["AI chat", "24 app", "Game aur chat", "Line me jawab"]
  },
  {
    id:"pro", naam:"Pro", daam:99,
    baatein:["Tez jawab, line nahi", "Zyada photo video",
      "Khaas 3D character", "Naam ke aage Pro"]
  },
  {
    id:"king", naam:"King", daam:299,
    baatein:["Sabse tez brain", "Sab kuch khula",
      "Khaas jaanwar", "Naam ke aage King"]
  }
];

window.openUpgrade = () => {
  const mera = window.isAdmin
    ? "admin"
    : (window.myProfile?.plan || "free");

  kholoPanel("Upgrade Plan",
    (window.isAdmin
      ? `<p style="color:#ffd54d">
           <b>Tu admin hai bhai, tere liye sab free hai, hamesha.</b>
         </p>`
      : "") +
    PLAN.map(p => `
      <div class="bubble">
        <b>${p.naam}</b>
        <span style="float:right">
          ${p.daam ? "Rs " + p.daam + "/mahina" : "Muft"}
        </span>
        <ul>${p.baatein.map(b => `<li>${b}</li>`).join("")}</ul>
        ${mera === p.id
          ? `<button class="bigBtn good">Ye wala chal raha hai</button>`
          : `<button class="bigBtn" onclick="planLo('${p.id}',${p.daam})">
               ${p.daam ? "Ye Plan Lo" : "Free par Aao"}
             </button>`}
      </div>`).join(""));
};

window.planLo = async (id, daam) => {
  if(!window.currentUser) return openPanel("login");
  if(window.isAdmin) return alert("Tu admin hai, paisa kaisa");
  if(daam === 0){
    await window.updateMyProfile({ plan:"free" });
    openUpgrade();
    return;
  }
  alert(
    "Paisa wala hissa abhi jodna baki hai bhai.\n" +
    "Razorpay ka account banega tab ye button asli chalega.\n" +
    "Tab tak sab muft chala, user banao pehle.");
};
const DUKAN = [
  { id:"rang-gulaabi", naam:"Gulaabi Rang", daam:50 },
  { id:"rang-neela", naam:"Neela Rang", daam:50 },
  { id:"rang-sona", naam:"Sunehra Rang", daam:300 },
  { id:"jaanwar-shadow", naam:"Shadow Cat", daam:500 },
  { id:"ghar-tv", naam:"Bada TV, Cozy Loft", daam:200 },
  { id:"naam-star", naam:"Naam Ke Aage Star", daam:150 }
];

window.openShop = () => {
  const gems = window.myProfile?.gems ?? 100;
  const liya = JSON.parse(localStorage.getItem("meriCheezein") || "[]");

  kholoPanel("Dukaan", `
    <p style="font-size:19px">Tere Gems: <b>${gems}</b></p>
    <p style="color:#9a9ac2;font-size:13px">
      Fight jeeto toh 20 gems. Level badhe toh 50 gems muft.
      Quiz aur khazane se bhi milte hai.
    </p>` +
    DUKAN.map(c => `
      <div class="userRow">
        <b>${c.naam}</b>
        <span>${c.daam} gems</span>
        ${liya.includes(c.id)
          ? `<button class="good">Liya Hai</button>`
          : `<button onclick="kharido('${c.id}',${c.daam})">
               Kharido
             </button>`}
      </div>`).join(""));
};

window.kharido = async (id, daam) => {
  if(!window.currentUser) return openPanel("login");
  const gems = window.myProfile?.gems ?? 100;
  if(gems < daam)
    return alert("Gems kam hai bhai, fight jeet ke laa");

  const liya = JSON.parse(localStorage.getItem("meriCheezein") || "[]");
  liya.push(id);
  localStorage.setItem("meriCheezein", JSON.stringify(liya));
  await window.updateMyProfile({ gems:gems - daam });

  if(id.startsWith("rang-")){
    const rang = {
      "rang-gulaabi":"#ff9ecb",
      "rang-neela":"#4dc3ff",
      "rang-sona":"#ffd54d"
    }[id];
    localStorage.setItem("charColor", rang);
  }

  alert("Kharid liya bhai");
  openShop();
};

window.levelBadhao = async () => {
  const jeet = window.myProfile?.wins ?? 0;
  const level = Math.floor(jeet / 5) + 1;
  if(level > (window.myProfile?.level ?? 1)){
    await window.updateMyProfile({
      level,
      gems:(window.myProfile?.gems ?? 100) + 50
    });
    alert("Level " + level + " ho gaya. 50 gems muft mile");
  }
};
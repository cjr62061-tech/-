import { db } from "./firebase.js";
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

window.openGift = async () => {
  if(!window.currentUser) return openPanel("login");
  kholoPanel("Dost Ko Gems Bhejo", `
    <p>Tere Gems: <b>${window.myProfile?.gems ?? 100}</b></p>
    <input id="giftNaam" placeholder="Dost ka username">
    <select id="giftKitne">
      <option value="20">20 gems</option>
      <option value="50">50 gems</option>
      <option value="100">100 gems</option>
    </select>
    <button class="bigBtn" onclick="giftBhejo()">Bhej Do</button>
    <h3>Mere Liye Aaya Hai</h3>
    <div id="giftList">Load ho raha hai...</div>`);
  giftListDikhao();
};

async function giftListDikhao(){
  const box = document.getElementById("giftList");
  if(!box) return;
  try{
    const snap = await getDocs(collection(
      db, "users", window.currentUser.uid, "gifts"));
    const list = snap.docs.map(d => ({ id:d.id, ...d.data() }));
    window._gifts = list;
    box.innerHTML = list.length ? "" : "<p>Abhi kuch nahi aaya bhai</p>";
    list.forEach((g, i) => {
      const row = document.createElement("div");
      row.className = "userRow";
      const b = document.createElement("b");
      b.innerText = "@" + g.from + " ne " + g.gems + " gems bheje";
      const btn = document.createElement("button");
      btn.innerText = "Lo";
      btn.onclick = () => giftLo(i);
      row.append(b, btn);
      box.appendChild(row);
    });
  }catch(e){
    box.innerHTML = "<p>List nahi aayi, Rules dekh bhai</p>";
  }
}

window.giftBhejo = async () => {
  const naam = document.getElementById("giftNaam").value.trim();
  const kitne = +document.getElementById("giftKitne").value;
  if(!naam) return alert("Dost ka username likh bhai");
  if(naam === window.myProfile?.username)
    return alert("Khud ko gems bhejega kya");
  const gems = window.myProfile?.gems ?? 100;
  if(gems < kitne) return alert("Gems kam hai bhai");

  const snap = await getDocs(collection(db, "users"));
  const dost = snap.docs.map(d => ({ uid:d.id, ...d.data() }))
    .find(u => u.username === naam);
  if(!dost) return alert("Ye dost nahi mila, naam sahi likha hai kya");

  await addDoc(collection(db, "users", dost.uid, "gifts"), {
    from: window.myProfile.username,
    gems: kitne,
    time: Date.now(),
    createdAt: serverTimestamp()
  });
  await window.updateMyProfile({ gems: gems - kitne });
  alert("Bhej diye bhai, dost ko milega jab wo kholega");
  openGift();
};

window.giftLo = async i => {
  const g = window._gifts[i];
  await window.updateMyProfile({
    gems: (window.myProfile?.gems ?? 100) + g.gems
  });
  await deleteDoc(doc(
    db, "users", window.currentUser.uid, "gifts", g.id));
  alert(g.gems + " gems mil gaye bhai");
  openGift();
};
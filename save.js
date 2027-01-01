import { db } from "./firebase.js";
import { collection, addDoc, getDocs, query, orderBy, limit,
  serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

function phoneMe(kunji, cheez){
  const list = JSON.parse(localStorage.getItem(kunji) || "[]");
  list.unshift(cheez);
  localStorage.setItem(kunji, JSON.stringify(list.slice(0, 50)));
}
function phoneSe(kunji){
  return JSON.parse(localStorage.getItem(kunji) || "[]");
}

window.saveChat = async (sawal, jawab) => {
  const cheez = { sawal, jawab, time:Date.now() };
  phoneMe("myHistory", cheez);
  if(!window.currentUser) return;
  try{
    await addDoc(
      collection(db, "users", window.currentUser.uid, "history"),
      { ...cheez, createdAt:serverTimestamp() });
  }catch(e){}
};

window.historyLoad = async () => {
  if(window.currentUser){
    try{
      const q = query(
        collection(db, "users", window.currentUser.uid, "history"),
        orderBy("time", "desc"), limit(50));
      const snap = await getDocs(q);
      if(!snap.empty) return snap.docs.map(d => d.data());
    }catch(e){}
  }
  return phoneSe("myHistory");
};

window.saveFile = async (type, content) => {
  const cheez = { type, content, time:Date.now() };
  phoneMe("mySaved", cheez);
  if(!window.currentUser) return;
  try{
    await addDoc(
      collection(db, "users", window.currentUser.uid, "saved"),
      {
        ...cheez,
        content:content.slice(0, 9000),
        createdAt:serverTimestamp()
      });
  }catch(e){}
};

window.savedLoad = async () => {
  if(window.currentUser){
    try{
      const q = query(
        collection(db, "users", window.currentUser.uid, "saved"),
        orderBy("time", "desc"), limit(50));
      const snap = await getDocs(q);
      if(!snap.empty) return snap.docs.map(d => d.data());
    }catch(e){}
  }
  return phoneSe("mySaved");
};
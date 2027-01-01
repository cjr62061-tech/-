import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut, updateProfile }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, updateDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyA3TPzOuXjNzROhLGfGluf0HJ9rsw6pAdI",
  authDomain: "ai-world-c3b11.firebaseapp.com",
  databaseURL: "https://ai-world-c3b11-default-rtdb.firebaseio.com",
  projectId: "ai-world-c3b11",
  storageBucket: "ai-world-c3b11.firebasestorage.app",
  messagingSenderId: "705348730169",
  appId: "1:705348730169:web:f2129309f71a2b3471bce8",
  measurementId: "G-3HF8DBG2QJ"
};
const ADMIN_EMAIL = "cjr62061@gmail.com";
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
window.currentUser = null;
window.myProfile = null;
window.isAdmin = false;

async function saveProfile(user, username){
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if(!snap.exists()){
    await setDoc(ref, {
      username: username || (user.email ? user.email.split("@")[0] : "Guest"),
      dp: user.photoURL || "", bio: "", level: 1, gems: 100, wins: 0,
      plan: "free", banned: false, muted: false,
      charColor: localStorage.getItem("charColor") || "#ffffff",
      creature: JSON.parse(localStorage.getItem("meraJaanwar") || "null"),
      createdAt: serverTimestamp()
    });
  }
  return (await getDoc(ref)).data();
}

function adminCheck(user){
  window.isAdmin = !!user?.email &&
    user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();
  document.getElementById("adminBtn").style.display =
    window.isAdmin ? "block" : "none";
  if(window.isAdmin)
    document.getElementById("planBadge").innerText = "ADMIN, SAB FREE";
}

function profileDikhao(p){
  document.getElementById("username").innerText = "@" + p.username;
  document.getElementById("email").innerText = window.currentUser?.email || "";
  document.getElementById("levelBox").innerText = p.level ?? 1;
  document.getElementById("gemsBox").innerText = p.gems ?? 100;
  document.getElementById("winsBox").innerText = p.wins ?? 0;
  if(!window.isAdmin)
    document.getElementById("planBadge").innerText =
      (p.plan || "free").toUpperCase() + " PLAN";

  // Login karte hi sab data wapas, dusre phone par bhi
  if(p.dp){
    localStorage.setItem("myDP", p.dp);
    document.getElementById("topDp").innerHTML =
      `<img src="${p.dp}" draggable="false">`;
    document.getElementById("profileChar").innerHTML =
      `<img src="${p.dp}" draggable="false">`;
  }
  if(p.charColor) localStorage.setItem("charColor", p.charColor);
  if(p.creature)
    localStorage.setItem("meraJaanwar", JSON.stringify(p.creature));
  if(p.banned) alert("Bhai tera account ban hai. Admin se baat kar.");
}

window.doSignup = async () => {
  try{
    const username = document.getElementById("userInput").value.trim();
    const r = await createUserWithEmailAndPassword(auth,
      document.getElementById("emailInput").value.trim(),
      document.getElementById("passInput").value);
    await updateProfile(r.user, { displayName: username });
    await saveProfile(r.user, username);
    closeAll();
    alert("Account ban gaya bhai");
  }catch(e){ alert(e.message); }
};
window.doLogin = async () => {
  try{
    await signInWithEmailAndPassword(auth,
      document.getElementById("emailInput").value.trim(),
      document.getElementById("passInput").value);
    closeAll();
    alert("Login ho gaya bhai");
  }catch(e){ alert(e.message); }
};
window.doGoogle = async () => {
  try{
    await signInWithPopup(auth, new GoogleAuthProvider());
    closeAll();
  }catch(e){ alert(e.message); }
};
window.doLogout = async () => { await signOut(auth); location.reload(); };
window.updateMyProfile = async data => {
  if(!window.currentUser) return;
  await updateDoc(doc(db, "users", window.currentUser.uid), data);
  window.myProfile = { ...window.myProfile, ...data };
  profileDikhao(window.myProfile);
};

onAuthStateChanged(auth, async user => {
  window.currentUser = user;
  adminCheck(user);
  if(user){
    window.myProfile = await saveProfile(user);
    adminCheck(user);
    profileDikhao(window.myProfile);
    window.rozInaamCheck?.();
    window.chatJudJao?.();
  }else{
    window.myProfile = null;
    document.getElementById("adminBtn").style.display = "none";
  }
});
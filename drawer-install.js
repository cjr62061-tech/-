let installPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installPrompt = e;
});
window.drawerInstall = () => {
  kholoPanel("⬇️ Install App", `
    <div style="text-align:center;padding:24px;border-radius:24px;
         background:linear-gradient(160deg,#312e81,#12122a)">
      <span style="font-size:115px">🐼📱</span>
      <h2 style="margin:8px">Hamara AI</h2>
      <p style="color:#c7d2fe">Phone me app ki tarah lagao</p>
      <button class="bigBtn gold" style="font-size:21px;padding:18px"
        onclick="appInstall()">⬇️ Install Karo</button>
    </div>
    <h3>3 step me ho jayega</h3>
    ${[["⬇️","Install dabao"],["🏠","Home screen par aayega"],
       ["🐼","Khol kar maza lo"]].map(([i, n], x) => `
      <div style="display:flex;gap:14px;align-items:center;padding:15px;
           margin:10px 0;border-radius:19px;background:rgba(99,102,241,.1);
           border:1px solid #33335c">
        <span style="font-size:46px">${i}</span>
        <b>${x + 1}. ${n}</b></div>`).join("")}
    <p style="text-align:center;color:#9a9ac2">
      Halka app · Surakshit · ⭐⭐⭐⭐⭐</p>`);
};
window.appInstall = async () => {
  if(installPrompt){
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
  } else if(window.openDownload) openDownload();
  else alert("Browser ke ⋮ menu me 'Add to Home Screen' dabao brother 📱");
};
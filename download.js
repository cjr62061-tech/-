let installWala = null;

window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installWala = e;
});

window.addEventListener("appinstalled", () =>
  alert("Ho gaya bhai, app ban gaya"));

window.openDownload = () => {
  const andarHai =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  kholoPanel("Download / Install App", andarHai
    ? `<div class="bubble ai">
         App pehle se install hai bhai, tu app ke andar hi hai.
       </div>
       <p style="color:#9a9ac2">
         Offline bhi khulega. Brain aur chat ke liye net lagega.
       </p>`
    : `<p>
         Install dabate hi ye site app ban jayegi.
         Home screen par icon aayega, offline bhi chalega.
       </p>
       <button class="bigBtn" onclick="installKaro()">
         Install Karo
       </button>
       <div class="bubble">
         <b>Button kaam na kare toh:</b><br>
         Mobile Chrome: upar teen dot dabao, Install app chuno<br>
         iPhone Safari: Share dabao, Add to Home Screen<br>
         PC Chrome: address bar me install wala nishan dabao
       </div>
       <p style="font-size:12px;color:#9a9ac2">
         Icon wali 2 photo GitHub par honi chahiye:
         icon-192.png aur icon-512.png
       </p>`);
};

window.installKaro = async () => {
  if(!installWala){
    alert(
      "Browser abhi install nahi de raha bhai.\n" +
      "Upar likha dusra tareeka try kar, ya site band karke phir khol.\n" +
      "Icon wali photo daali hai kya, bina uske install nahi aata.");
    return;
  }
  installWala.prompt();
  const { outcome } = await installWala.userChoice;
  if(outcome === "accepted") closeAll();
  installWala = null;
};

window.addEventListener("offline", () =>
  alert("Net gaya bhai, app offline chalega, brain aur chat rukega"));

window.addEventListener("online", () =>
  alert("Net aa gaya, sab phir chalu"));
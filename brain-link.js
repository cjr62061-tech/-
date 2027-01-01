// Render wala link yaha daalna hai, sirf ye ek line badalni hai
export const BRAIN_URL = "https://hamara-ai-brain.onrender.com";
window.BRAIN_URL = BRAIN_URL;

async function serverSe(rasta, data){
  let aakhriGalti = "";

  // Do baar try, pehli baar Brain soya ho sakta hai
  for(let baar = 0; baar < 2; baar++){
    try{
      const r = await fetch(BRAIN_URL + rasta, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });

      const jawab = await r.json().catch(() => ({}));

      if(r.ok) return jawab;

      aakhriGalti = "Brain ne mana kiya, number " + r.status +
        (jawab.error ? " : " + jawab.error : "");
    }catch(e){
      aakhriGalti = "Brain tak pahuncha hi nahi : " + e.message;
    }

    // Dusri try se pehle Brain ko jaga lo
    if(baar === 0){
      try{ await fetch(BRAIN_URL + "/"); }catch(e){}
      await new Promise(res => setTimeout(res, 4000));
    }
  }

  throw new Error(aakhriGalti);
}

export async function askAI(message, email = ""){
  const model = localStorage.getItem("brainModel") || "auto";
  try{
    const data = await serverSe("/api/chat", { message, email, model });
    if(data.reply) return data.reply;
    return "Brain ne khaali jawab bheja bhai. Andar kuch atka hai.";
  }catch(e){
    // Wajah chhupao mat, screen par dikhao
    return "Jawab nahi aaya bhai.\nWajah: " + e.message;
  }
}

export async function makeImage(prompt){
  const data = await serverSe("/api/image", { prompt });
  return data.image;
}

export async function makeVideo(prompt){
  const data = await serverSe("/api/video", { prompt });
  return data.video;
}
// Render wala link yaha daalna hai, sirf ye ek line badalni hai
export const BRAIN_URL = "https://hamara-ai-brain.onrender.com";
window.BRAIN_URL = BRAIN_URL;

async function serverSe(rasta, data){
  const r = await fetch(BRAIN_URL + rasta, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if(!r.ok) throw new Error("Server ne jawab nahi diya");
  return r.json();
}

export async function askAI(message, email = ""){
  const model = localStorage.getItem("brainModel") || "auto";
  const data = await serverSe("/api/chat", { message, email, model });
  return data.reply;
}

export async function makeImage(prompt){
  const data = await serverSe("/api/image", { prompt });
  return data.image;
}

export async function makeVideo(prompt){
  const data = await serverSe("/api/video", { prompt });
  return data.video;
} 
const BRAIN = [
  ["🧠","Panda Brain","Sabse samajhdar",88,96,"Top Pick"],
  ["⚡","Tez Brain","Sabse fast",98,82,"Free"],
  ["🎨","Kalakaar Brain","Photo aur kahani",76,90,"PRO"],
  ["💻","Coder Brain","Code ke liye",84,93,"PRO"]
];
window.drawerBrain = () => {
  const chuna = localStorage.getItem("brainModel") || "Panda Brain";
  kholoPanel("🧠 Brain Models", `
    <p style="color:#9a9ac2">Kaunsa dimaag chahiye aaj?</p>
    ${BRAIN.map(([i, n, b, speed, akal, badge]) => `
      <button onclick="brainChuno('${n}')"
        style="width:100%;text-align:left;padding:18px;margin:11px 0;
          border-radius:21px;color:#fff;
          background:${chuna === n
            ? "linear-gradient(145deg,#312e81,#12122a)" : "#12122a"};
          border:${chuna === n ? "3px solid #a855f7" : "1px solid #33335c"}">
        <span style="font-size:52px">${i}</span>
        <b style="font-size:21px"> ${n} ${chuna === n ? "✓" : ""}</b>
        <span style="float:right;padding:6px 13px;border-radius:999px;
          background:#6d28d9;font-size:12px">${badge}</span>
        <p style="color:#9a9ac2;margin:6px 0">${b}</p>
        Speed ${speed}<div style="height:8px;background:#333;border-radius:99px">
          <div style="height:8px;width:${speed}%;border-radius:99px;
            background:#38bdf8"></div></div>
        Akal ${akal}<div style="height:8px;background:#333;border-radius:99px">
          <div style="height:8px;width:${akal}%;border-radius:99px;
            background:#a855f7"></div></div>
      </button>`).join("")}`);
};
window.brainChuno = n => {
  localStorage.setItem("brainModel", n);
  alert("Ho gaya brother, ab dimaag hai: " + n + " 🧠");
  drawerBrain();
};
window.drawerSaved = () => {
  const files = JSON.parse(localStorage.getItem("savedFiles") || "[]");
  const folder = [["📁","Photos","#d97706"],["📘","Documents","#2563eb"],
    ["🎵","Music","#9333ea"],["⬇️","Downloads","#db2777"]];
  kholoPanel("📁 Saved Files", `
    <input placeholder="🔍 File dhundho...">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px">
      ${folder.map(([i, n, r]) => `
        <button onclick="alert('${n} jald aa raha hai brother')"
          style="padding:21px;border-radius:21px;color:#fff;text-align:left;
            background:linear-gradient(150deg,${r}55,#12122a);
            border:1px solid #33335c">
          <span style="font-size:58px">${i}</span>
          <b style="display:block;font-size:19px;margin-top:8px">${n}</b>
          <span style="color:#9a9ac2">
            ${files.filter(f => f.type === n).length} files</span>
        </button>`).join("")}
    </div>
    <h3>Recent files</h3>
    ${files.length ? files.map(f => `
      <div style="display:flex;gap:13px;align-items:center;padding:14px;
           margin:10px 0;border-radius:18px;background:rgba(99,102,241,.1);
           border:1px solid #33335c">
        <span style="font-size:42px">${f.icon || "📄"}</span>
        <div style="flex:1"><b>${f.name}</b><br>
          <span style="color:#9a9ac2;font-size:13px">${f.size || ""}</span></div>
        <span>›</span></div>`).join("")
      : "<p style='color:#9a9ac2'>Abhi koi file save nahi hai 🐼</p>"}`);
};
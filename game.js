import * as THREE from "three";

// ===== 2304 janwar =====
const KISM=["Aag","Paani","Bijli","Ghaas","Barf","Patthar","Hawa","Andhera"];
const RANG=[0xff7043,0x42a5f5,0xffd54d,0x66bb6a,0xb3e5fc,0xa1887f,0xce93d8,0x5e35b1];
const SHAREER=["Lomdi","Kachhua","Dino","Gol","Chidiya","Billi","Kutta","Khargosh",
"Machhli","Saanp","Bhalu","Hiran","Bandar","Ullu","Ghoda","Haathi","Sher","Bhediya",
"Mendhak","Titli","Makdi","Kekda","Penguin","Dragon"];
const AGGE=["Chhota","Tez","Bada","Raja","Jangli","Pyara","Gusse","Shant",
"Chamak","Raat","Din","Pahadi"];
function jaankari(id){
  const k=id%8,s=Math.floor(id/8)%24,a=Math.floor(id/192)%12;
  return{id,kism:KISM[k],rang:RANG[k],shareer:s,
    naam:AGGE[a]+" "+SHAREER[s],level:5,
    hp:45+(id*7)%90,hamla:9+(id*11)%34,raksha:5+(id*5)%26};
}

// ===== Save hone wala haal =====
let haal=JSON.parse(localStorage.getItem("janwarDuniya")||"null")||{
  coin:500,xp:0,level:1,team:[],pakde:[],
  bag:{gola:20,badaGola:5,dawa:8,gift:2,goli:3},
  kapda:0xe53935,ladki:false,style:"koi nahi"
};
const save=()=>localStorage.setItem("janwarDuniya",JSON.stringify(haal));

let chalRaha=false,scene,camera,renderer,khiladi,saathi;
let haathL,haathR,pairL,pairR,saathiPair=[];
let janwar=[],disha=0,joyX=0,joyY=0,manzil=null,daud=1;
let ladaiWala=null,uskiHp=0,meriHp=60,ghaasMat;

window.openGame=()=>{
  kholoPanel("Janwar Duniya",`
  <div id="chuno" style="text-align:center;padding:8px 0">
    <b style="font-size:20px">Apna Character Chuno</b>
    <div style="display:flex;gap:10px;margin:16px 0">
      <button class="bigBtn" onclick="haalLadki(false)">Ladka</button>
      <button class="bigBtn" onclick="haalLadki(true)">Ladki</button>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;margin:12px 0 18px">
      ${[0xe53935,0x1e88e5,0x43a047,0xfb8c00].map(v=>`
        <button onclick="haalKapda(${v})" style="width:52px;height:52px;
          border-radius:50%;border:none;background:#${v.toString(16).padStart(6,"0")}">
        </button>`).join("")}
    </div>
    <button class="bigBtn gold" onclick="duniyaShuru()">Duniya Me Jao</button>
    <p style="color:#9a9ac2;font-size:13px">2304 janwar · Plaza bazaar · Apni dukaan</p>
  </div><div id="khel" style="display:none"></div>`);
};
window.haalLadki=v=>{haal.ladki=v;save();};
window.haalKapda=v=>{haal.kapda=v;save();};

window.duniyaShuru=()=>{
  document.getElementById("chuno").style.display="none";
  const k=document.getElementById("khel");
  k.style.display="block";
  k.innerHTML=`
  <div style="position:relative;border-radius:24px;overflow:hidden;
       box-shadow:0 18px 40px rgba(0,0,0,.55)">
    <div id="gameBox" style="height:500px;touch-action:none"></div>

    <div style="position:absolute;top:10px;left:10px;padding:8px 12px;
         border-radius:15px;background:rgba(10,10,25,.74);color:#fff;font-size:13px">
      <b id="uparNaam"></b><br><span id="uparCoin"></span>
    </div>
    <div id="ginti" style="position:absolute;top:10px;left:50%;
         transform:translateX(-50%);padding:7px 13px;border-radius:999px;
         background:rgba(10,10,25,.74);color:#fff;font-size:13px"></div>
    <canvas id="naksha" width="96" height="96" style="position:absolute;
      top:10px;right:10px;border-radius:50%;border:2px solid #fff"></canvas>

    <div id="joy" style="position:absolute;left:14px;bottom:118px;width:112px;
         height:112px;border-radius:50%;background:rgba(255,255,255,.16);
         border:2px solid rgba(255,255,255,.55);touch-action:none">
      <div id="joyGola" style="position:absolute;left:32px;top:32px;width:48px;
           height:48px;border-radius:50%;background:rgba(255,255,255,.78)"></div>
    </div>
    <button onclick="ladaiShuru()" style="position:absolute;right:14px;bottom:118px;
      width:82px;height:82px;border-radius:50%;border:4px solid #222;font-weight:bold;
      background:linear-gradient(#e53935 0 46%,#222 46% 54%,#fff 54%)">Pakdo</button>
    <button id="daudBtn" style="position:absolute;right:106px;bottom:118px;width:54px;
      height:54px;border-radius:50%;border:none;background:rgba(10,10,25,.72);
      color:#fff;font-weight:bold">Daudo</button>

    <div id="teamBox" style="position:absolute;left:0;right:0;bottom:66px;
         display:flex;gap:6px;justify-content:center"></div>
    <div id="panel" style="display:none;position:absolute;left:10px;right:10px;
         bottom:66px;max-height:330px;overflow:auto;padding:15px;border-radius:20px;
         background:rgba(13,13,32,.96);color:#fff"></div>
    <div id="ladaiBox" style="display:none;position:absolute;left:12px;right:12px;
         bottom:150px;padding:15px;border-radius:20px;color:#fff;
         background:rgba(12,12,30,.94)"></div>

    <div style="position:absolute;left:0;right:0;bottom:0;height:58px;
         display:grid;grid-template-columns:repeat(5,1fr);
         background:rgba(10,10,24,.96)">
      ${[["Duniya","◎"],["Bag","▣"],["Dukaan","⌂"],["Dost","☺"],["Menu","☰"]]
        .map(([n,i])=>`<button id="foot-${n}" onclick="footerKholo('${n}')"
          style="background:none;border:none;color:#cfcfe8;font-size:12px">
          <span style="font-size:19px;display:block">${i}</span>${n}</button>`).join("")}
    </div>
  </div>
  <p style="text-align:center;color:#9a9ac2;font-size:13px">
    Joystick ya screen click se chalo. Beech me Plaza bazaar hai.</p>`;
  uparDikhao();teamDikhao();footerRang("Duniya");
  duniyaBanao();
};

function uparDikhao(){
  document.getElementById("uparNaam").innerText="Khiladi Lv "+haal.level;
  document.getElementById("uparCoin").innerText=
    "Coin "+haal.coin+" · XP "+haal.xp;
  document.getElementById("ginti").innerText=
    "2304 / "+haal.pakde.length+" pakde";
  save();
}
function teamDikhao(){
  const b=document.getElementById("teamBox");if(!b)return;
  b.innerHTML=Array.from({length:6},(_,i)=>`
    <div onclick="mainBanao(${i})" style="width:47px;height:47px;border-radius:12px;
      text-align:center;background:rgba(10,10,25,.78);color:#fff;font-size:10px;
      padding-top:5px;border:${i===0?"2px solid #ffd54d":"1px solid #ffffff55"}">
      ${haal.team[i]?haal.team[i].naam.split(" ")[1]+"<br>Lv "+haal.team[i].level:"+"}
    </div>`).join("");
}
window.mainBanao=i=>{
  if(!haal.team[i]||i===0)return;
  [haal.team[0],haal.team[i]]=[haal.team[i],haal.team[0]];
  teamDikhao();saathiBadlo();save();
  alert(haal.team[0].naam+" ab main wala hai, saath chalega.");
};
function footerRang(n){
  ["Duniya","Bag","Dukaan","Dost","Menu"].forEach(x=>{
    const b=document.getElementById("foot-"+x);
    if(b)b.style.color=x===n?"#c084fc":"#cfcfe8";
  });
}

// ===== Footer ke panel =====
window.footerKholo=n=>{
  footerRang(n);
  const p=document.getElementById("panel");
  if(n==="Duniya"){p.style.display="none";return;}
  p.style.display="block";
  if(n==="Bag")p.innerHTML=`
    <b style="font-size:18px">Bag</b>
    ${[["gola","Pakdo Gola"],["badaGola","Bada Gola"],["dawa","Dawa"],
       ["gift","Gift Dabba"],["goli","Level Goli"]].map(([k,naam])=>`
      <div style="display:flex;justify-content:space-between;align-items:center;
           padding:11px 0;border-bottom:1px solid #ffffff22">
        <span>${naam} × ${haal.bag[k]}</span>
        <button class="bigBtn ghost" style="width:auto;padding:8px 14px"
          onclick="saamanUse('${k}')">Use Karo</button>
      </div>`).join("")}
    <p style="color:#9a9ac2;font-size:13px">Team me kisi ko dabao, wo main ban jayega.</p>`;

  if(n==="Dukaan")p.innerHTML=`
    <b style="font-size:18px">Dukaan</b>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:12px 0">
      <button class="bigBtn" onclick="meriDukaan()">Meri Dukaan</button>
      <button class="bigBtn" onclick="kharido()">Kharido</button>
      <button class="bigBtn ghost" onclick="becho()">Becho</button>
      <button class="bigBtn ghost" onclick="nilami()">Nilami</button>
    </div>
    <div id="dukaanAndar"></div>`;

  if(n==="Dost")p.innerHTML=`
    <b style="font-size:18px">Dost</b>
    ${["Rahul Lv 14","Priya Lv 11","Arman Lv 16"].map(d=>`
      <div style="display:flex;justify-content:space-between;align-items:center;
           padding:10px 0;border-bottom:1px solid #ffffff22">
        <span><span style="color:#66bb6a">●</span> ${d}</span>
        <span>
          <button onclick="dostKaam('chat','${d}')">Chat</button>
          <button onclick="dostKaam('fight','${d}')">Fight</button>
          <button onclick="dostKaam('gift','${d}')">Gift</button>
        </span>
      </div>`).join("")}
    <div id="chatBox" style="height:92px;overflow:auto;margin:10px 0;
         font-size:14px;line-height:1.7">
      <div><b style="color:#ffd54d">Rahul:</b> Plaza me aao, dukaan lagayi hai</div>
      <div><b style="color:#8b7cff">Priya:</b> Mera lomdi Lv 18 ho gaya</div>
    </div>
    <div style="display:flex;gap:8px">
      <input id="chatIn" placeholder="Message likho" style="flex:1">
      <button class="bigBtn" style="width:auto" onclick="chatBhejo()">Bhejo</button>
      <button class="bigBtn ghost" style="width:auto"
        onclick="alert('Mic Plaza me online ke saath chalega bhai')">Mic</button>
    </div>`;

  if(n==="Menu")p.innerHTML=`
    <b style="font-size:18px">Menu</b>
    <p>Khiladi Lv ${haal.level} · Coin ${haal.coin}</p>
    <div style="height:12px;background:#333;border-radius:99px">
      <div style="height:12px;border-radius:99px;background:#a855f7;
        width:${haal.pakde.length/2304*100}%"></div>
    </div>
    <p style="font-size:13px;color:#9a9ac2">${haal.pakde.length} / 2304 janwar pakde</p>
    ${[["2304 Janwar List","listDikhao()"],["Tournament","tournament()"],
       ["Roz Ka Kaam","rozKaam()"],["Baal Style Shop","styleShop()"],
       ["Account / Firebase","accountBatao()"]].map(([t,f])=>`
      <button class="bigBtn ghost" style="margin:6px 0" onclick="${f}">${t}</button>
    `).join("")}<div id="menuAndar"></div>`;
};

window.saamanUse=k=>{
  if(haal.bag[k]<=0)return alert("Ye khatam ho gaya bhai, dukaan se lo");
  if(k==="gift"){
    haal.bag.gift--;
    const coin=40+Math.floor(Math.random()*160);
    haal.coin+=coin;uparDikhao();footerKholo("Bag");
    return alert("Gift khula, "+coin+" coin mile.");
  }
  if(k==="goli"){
    if(!haal.team[0])return alert("Pehle janwar pakdo bhai");
    haal.bag.goli--;haal.team[0].level++;haal.team[0].hp+=6;
    teamDikhao();save();footerKholo("Bag");
    return alert(haal.team[0].naam+" Lv "+haal.team[0].level+" ho gaya.");
  }
  if(k==="dawa"){
    if(!ladaiWala)return alert("Dawa ladai me kaam aayegi bhai");
    haal.bag.dawa--;meriHp+=35;ladaiDikhao("Dawa se jaan bhari.");
    return;
  }
  alert("Ye gola ladai me Phenko dabane par lagega bhai.");
};

window.kharido=()=>{
  document.getElementById("dukaanAndar").innerHTML=
  [["gola","Pakdo Gola",20],["badaGola","Bada Gola",60],
   ["dawa","Dawa",35],["goli","Level Goli",150]].map(([k,n,d])=>`
    <div style="display:flex;justify-content:space-between;padding:10px 0;
         border-bottom:1px solid #ffffff22">
      <span>${n} · ${d} coin</span>
      <button onclick="kharidLiya('${k}',${d})">Kharido</button>
    </div>`).join("");
};
window.kharidLiya=(k,d)=>{
  if(haal.coin<d)return alert("Coin kam hai bhai, ladai jeeto");
  haal.coin-=d;haal.bag[k]++;uparDikhao();alert("Mil gaya bhai.");
};
window.becho=()=>{
  const box=document.getElementById("dukaanAndar");
  if(haal.team.length<2)return box.innerHTML=
    "<p>Bechne ke liye dusra janwar chahiye, main wala nahi bech sakte.</p>";
  box.innerHTML=haal.team.slice(1).map((t,i)=>`
    <div style="display:flex;justify-content:space-between;padding:10px 0">
      <span>${t.naam} Lv ${t.level}</span>
      <button onclick="bechDiya(${i+1})">${120+t.level*18} coin me Becho</button>
    </div>`).join("");
};
window.bechDiya=i=>{
  const t=haal.team.splice(i,1)[0];
  haal.coin+=120+t.level*18;uparDikhao();teamDikhao();becho();
  alert(t.naam+" bik gaya bhai.");
};
window.meriDukaan=()=>{
  document.getElementById("dukaanAndar").innerHTML=`
    <p>Plaza me tumhari dukaan lag gayi. Janwar Becho wale hisse se rakho,
    kharidne wala aayega toh coin milega.</p>
    <button class="bigBtn gold" onclick="plazaJao()">Plaza Jao</button>`;
};
window.nilami=()=>{
  const t=jaankari(Math.floor(Math.random()*2304));
  document.getElementById("dukaanAndar").innerHTML=`
    <p><b>${t.naam}</b> · ${t.kism} takat<br>Nilami shuru: 300 coin</p>
    <button class="bigBtn gold" onclick="nilamiBoli()">350 Coin Boli Lagao</button>`;
};
window.nilamiBoli=()=>{
  if(haal.coin<350)return alert("Coin kam hai bhai");
  haal.coin-=350;haal.bag.gift++;uparDikhao();
  alert("Nilami jeeti, gift dabba Bag me gaya.");
};
window.plazaJao=()=>{
  khiladi.position.set(0,0,14);manzil=null;
  document.getElementById("panel").style.display="none";
  footerRang("Duniya");
};

window.chatBhejo=()=>{
  const input=document.getElementById("chatIn");
  if(!input.value.trim())return;
  const box=document.getElementById("chatBox");
  box.innerHTML+=`<div><b style="color:#66bb6a">Tum:</b> ${input.value}</div>`;
  input.value="";
  setTimeout(()=>{box.innerHTML+=
    `<div><b style="color:#ffd54d">Rahul:</b> Plaza aao, fight karte hai</div>`;
    box.scrollTop=9999;},700);
};
window.dostKaam=(kaam,naam)=>{
  if(kaam==="gift"){
    if(haal.bag.gift<=0)return alert("Gift nahi hai bhai");
    haal.bag.gift--;save();alert(naam+" ko gift bhej diya.");
  }
  if(kaam==="fight")tournament();
  if(kaam==="chat")document.getElementById("chatIn").focus();
};

window.listDikhao=()=>{
  document.getElementById("menuAndar").innerHTML=
    "<p>"+Array.from({length:24},(_,i)=>{
      const t=jaankari(i*97%2304);
      return (haal.pakde.includes(t.id)?"✓ ":"? ")+t.naam;
    }).join("<br>")+"</p><p>Poori 2304 list aise hi banti hai.</p>";
};
window.rozKaam=()=>alert("Aaj ka kaam: 3 janwar pakdo, inaam 200 coin.");
window.styleShop=()=>{
  document.getElementById("menuAndar").innerHTML=
  ["Laal Rumal","Neeli Topi","Sunehre Baal","Gulabi Ribbon"].map(s=>`
    <button class="bigBtn ghost" style="margin:5px 0"
      onclick="styleLiya('${s}')">${s} · 80 coin</button>`).join("");
};
window.styleLiya=s=>{
  if(!haal.team[0])return alert("Pehle main janwar pakdo bhai");
  if(haal.coin<80)return alert("Coin kam hai bhai");
  haal.coin-=80;haal.style=s;uparDikhao();saathiBadlo();
  alert(haal.team[0].naam+" ko "+s+" pehna diya.");
};
window.accountBatao=()=>
  alert("Abhi save phone me hai bhai. Firebase chabi doge toh login par sab wapas aayega.");
window.tournament=()=>{
  if(!haal.team.length)return alert("Pehle janwar pakdo bhai");
  let jeet=0;
  for(let r=1;r<=3;r++){
    const d=jaankari(Math.floor(Math.random()*2304));
    if(haal.team[0].hamla+haal.team[0].hp/3+Math.random()*22>
       d.hamla+d.hp/3+r*6)jeet++;else break;
  }
  haal.coin+=jeet*70;haal.xp+=jeet*35;
  if(jeet===3)haal.bag.gift++;
  uparDikhao();
  alert(jeet===3?"Tournament jeet gaya bhai, gift bhi mila.":
    jeet+" round jeeta, "+jeet*70+" coin mile.");
};

// ===== 3D duniya =====
function naamPatti(text){
  const c=document.createElement("canvas");c.width=256;c.height=72;
  const x=c.getContext("2d");x.font="bold 29px Arial";x.textAlign="center";
  x.fillStyle="rgba(0,0,0,.55)";x.fillRect(14,8,228,52);
  x.fillStyle="#fff";x.fillText(text,128,45);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({
    map:new THREE.CanvasTexture(c),transparent:true}));
  s.scale.set(2.5,.7,1);s.position.y=1.85;return s;
}

function duniyaBanao(){
  const box=document.getElementById("gameBox");
  scene=new THREE.Scene();
  scene.background=new THREE.Color(0x87ceeb);
  scene.fog=new THREE.Fog(0x9fd3ef,36,105);
  camera=new THREE.PerspectiveCamera(60,box.clientWidth/500,.1,240);
  renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(box.clientWidth,500);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.12;
  box.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xcfefff,0x3a7d44,1.15));
  const suraj=new THREE.DirectionalLight(0xfff2d9,2);
  suraj.position.set(24,38,16);suraj.castShadow=true;
  suraj.shadow.mapSize.set(2048,2048);
  suraj.shadow.camera.left=-45;suraj.shadow.camera.right=45;
  suraj.shadow.camera.top=45;suraj.shadow.camera.bottom=-45;
  scene.add(suraj);

  const zameen=new THREE.Mesh(new THREE.CircleGeometry(95,64),
    new THREE.MeshStandardMaterial({color:0x63b84f}));
  zameen.rotation.x=-Math.PI/2;zameen.receiveShadow=true;
  scene.add(zameen);

  const rasta=new THREE.Mesh(new THREE.PlaneGeometry(4.5,170),
    new THREE.MeshStandardMaterial({color:0xc9a06b}));
  rasta.rotation.x=-Math.PI/2;rasta.position.y=.02;scene.add(rasta);

  const nadi=new THREE.Mesh(new THREE.PlaneGeometry(9,190),
    new THREE.MeshStandardMaterial({color:0x29b6f6,metalness:.35,roughness:.12}));
  nadi.rotation.x=-Math.PI/2;nadi.position.set(28,.04,0);scene.add(nadi);
  const pul=new THREE.Mesh(new THREE.BoxGeometry(14,.35,4.4),
    new THREE.MeshStandardMaterial({color:0x8d6e63}));
  pul.position.set(28,.35,0);pul.castShadow=true;scene.add(pul);

  // Hilti ghaas
  ghaasMat=new THREE.ShaderMaterial({
    uniforms:{samay:{value:0}},
    vertexShader:`uniform float samay;varying float vY;
      void main(){vY=position.y;vec3 p=position;
      p.x+=sin(samay*2.2+float(gl_InstanceID))*position.y*.22;
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);}`,
    fragmentShader:`varying float vY;
      void main(){gl_FragColor=vec4(mix(vec3(.13,.42,.16),
      vec3(.45,.85,.3),vY),1.);}`});
  const ghaas=new THREE.InstancedMesh(
    new THREE.ConeGeometry(.07,.75,4),ghaasMat,5000);
  const nakal=new THREE.Object3D();
  for(let i=0;i<5000;i++){
    const kon=Math.random()*Math.PI*2,door=Math.random()*88;
    nakal.position.set(Math.cos(kon)*door,.34,Math.sin(kon)*door);
    nakal.rotation.y=Math.random()*3;
    nakal.updateMatrix();ghaas.setMatrixAt(i,nakal.matrix);
  }
  scene.add(ghaas);

  // Plaza, fawwara, dukaanen
  const plaza=new THREE.Mesh(new THREE.CylinderGeometry(11,11,.22,40),
    new THREE.MeshStandardMaterial({color:0xd7ccc8}));
  plaza.position.y=.1;plaza.receiveShadow=true;scene.add(plaza);
  const fawwara=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.5,.8,24),
    new THREE.MeshStandardMaterial({color:0x90a4ae}));
  fawwara.position.y=.55;scene.add(fawwara);
  const paani=new THREE.Mesh(new THREE.CylinderGeometry(.28,.55,2.4,12),
    new THREE.MeshStandardMaterial({color:0x4fc3f7,transparent:true,opacity:.75}));
  paani.position.y=2;scene.add(paani);

  const dukaanRang=[0xe53935,0x1e88e5,0xfb8c00,0x8e24aa,0x43a047,0xec407a];
  const dukaanNaam=["Rahul","Priya","Arman","Sneha","Kabir","Meera"];
  dukaanNaam.forEach((naam,i)=>{
    const kon=i/6*Math.PI*2;
    const d=new THREE.Group();
    const mez=new THREE.Mesh(new THREE.BoxGeometry(3,.9,1.4),
      new THREE.MeshStandardMaterial({color:0x8d6e63}));
    mez.position.y=.65;mez.castShadow=true;
    const chhat=new THREE.Mesh(new THREE.ConeGeometry(2.5,1.1,4),
      new THREE.MeshStandardMaterial({color:dukaanRang[i]}));
    chhat.position.y=2.75;chhat.rotation.y=Math.PI/4;chhat.castShadow=true;
    d.add(mez,chhat,naamPatti(naam+" ki Dukaan"));
    const bechneWala=insaanShareer(dukaanRang[i],i%2===0);
    bechneWala.position.set(0,0,-1.15);d.add(bechneWala);
    const jan=janwarShareer(jaankari(i*317%2304));
    jan.position.set(-.8,1.1,0);jan.scale.setScalar(.72);d.add(jan);
    d.position.set(Math.cos(kon)*8.6,0,Math.sin(kon)*8.6);
    d.lookAt(0,0,0);scene.add(d);
  });

  // Ghar, pahad, ped
  [[-17,-18],[15,-24],[-22,12],[14,20],[-11,30]].forEach(([x,z])=>{
    const g=new THREE.Group();
    const deewar=new THREE.Mesh(new THREE.BoxGeometry(4.4,3,4.4),
      new THREE.MeshStandardMaterial({color:0xfff3e0}));
    deewar.position.y=1.5;deewar.castShadow=true;
    const chhat=new THREE.Mesh(new THREE.ConeGeometry(4,2.2,4),
      new THREE.MeshStandardMaterial({color:0xd84315}));
    chhat.position.y=4.1;chhat.rotation.y=Math.PI/4;chhat.castShadow=true;
    g.add(deewar,chhat);g.position.set(x,0,z);scene.add(g);
  });
  for(let i=0;i<9;i++){
    const p=new THREE.Mesh(new THREE.ConeGeometry(14+Math.random()*8,24,7),
      new THREE.MeshStandardMaterial({color:0x78909c,flatShading:true}));
    const kon=i/9*Math.PI*2;
    p.position.set(Math.cos(kon)*104,9,Math.sin(kon)*104);scene.add(p);
  }
  for(let i=0;i<150;i++){
    const ped=new THREE.Group();
    const tana=new THREE.Mesh(new THREE.CylinderGeometry(.18,.3,1.6,7),
      new THREE.MeshStandardMaterial({color:0x7a4a21}));
    tana.position.y=.8;
    const patte=new THREE.Mesh(new THREE.IcosahedronGeometry(1.25,1),
      new THREE.MeshStandardMaterial({color:0x2e9e3f,flatShading:true}));
    patte.position.y=2.5;patte.castShadow=true;
    ped.add(tana,patte);
    const kon=Math.random()*Math.PI*2,door=14+Math.random()*72;
    ped.position.set(Math.cos(kon)*door,0,Math.sin(kon)*door);
    if(Math.abs(ped.position.x-28)>7)scene.add(ped);
  }

  khiladi=insaanShareer(haal.kapda,haal.ladki,true);
  khiladi.position.set(0,0,15);scene.add(khiladi);
  saathiBadlo();
  janwarChhodo();
  controlLagao(box,zameen);

  chalRaha=true;let samay=0;
  (function loop(){
    if(!chalRaha)return;
    requestAnimationFrame(loop);samay+=.05;
    ghaasMat.uniforms.samay.value=samay;
    paani.scale.y=1+Math.sin(samay*3)*.12;

    let chal=0;
    if(joyX||joyY){disha=Math.atan2(joyX,-joyY)+Math.PI;
      chal=Math.min(1,Math.hypot(joyX,joyY));}
    else if(manzil){
      const dx=manzil.x-khiladi.position.x,dz=manzil.z-khiladi.position.z;
      if(Math.hypot(dx,dz)<.5)manzil=null;
      else{disha=Math.atan2(dx,dz);chal=1;}
    }
    if(chal&&!ladaiWala){
      khiladi.rotation.y=disha;
      khiladi.position.x+=Math.sin(disha)*.15*chal*daud;
      khiladi.position.z+=Math.cos(disha)*.15*chal*daud;
      const door=Math.hypot(khiladi.position.x,khiladi.position.z);
      if(door>88){khiladi.position.x*=88/door;khiladi.position.z*=88/door;}
    }
    const hilna=chal?Math.sin(samay*4.2*daud)*.75:0;
    haathL.rotation.x=hilna;haathR.rotation.x=-hilna;
    pairL.rotation.x=-hilna;pairR.rotation.x=hilna;
    khiladi.position.y=chal?Math.abs(Math.sin(samay*4.2*daud))*.07:0;

    if(saathi){
      const peeche=new THREE.Vector3(
        khiladi.position.x-Math.sin(disha)*1.7,0,
        khiladi.position.z-Math.cos(disha)*1.7);
      saathi.position.lerp(peeche,.055);
      saathi.lookAt(khiladi.position.x,0,khiladi.position.z);
      saathi.position.y=Math.abs(Math.sin(samay*5))*.09;
      saathiPair.forEach((p,i)=>p.rotation.x=
        Math.sin(samay*6+(i%2)*Math.PI)*.6);
    }
    janwarDimaag(samay);nakshaBanao();
    camera.position.set(khiladi.position.x-Math.sin(disha)*8.5,5.4,
      khiladi.position.z-Math.cos(disha)*8.5);
    camera.lookAt(khiladi.position.x,1.4,khiladi.position.z);
    renderer.render(scene,camera);
  })();
}

function controlLagao(box,zameen){
  const joy=document.getElementById("joy"),gola=document.getElementById("joyGola");
  let chalu=false;
  const hilao=e=>{
    const r=joy.getBoundingClientRect();
    let dx=e.clientX-(r.left+56),dy=e.clientY-(r.top+56);
    const l=Math.hypot(dx,dy);
    if(l>36){dx*=36/l;dy*=36/l;}
    gola.style.left=32+dx+"px";gola.style.top=32+dy+"px";
    joyX=dx/36;joyY=dy/36;manzil=null;
  };
  joy.onpointerdown=e=>{chalu=true;hilao(e);};
  joy.onpointermove=e=>{if(chalu)hilao(e);};
  joy.onpointerup=joy.onpointerleave=()=>{
    chalu=false;joyX=0;joyY=0;
    gola.style.left="32px";gola.style.top="32px";};
  const d=document.getElementById("daudBtn");
  d.onpointerdown=()=>daud=1.9;
  d.onpointerup=d.onpointerleave=()=>daud=1;
  box.onclick=e=>{
    const r=box.getBoundingClientRect();
    const ray=new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(
      ((e.clientX-r.left)/r.width)*2-1,
      -((e.clientY-r.top)/r.height)*2+1),camera);
    const t=ray.intersectObject(zameen);
    if(t[0])manzil=t[0].point.clone();
  };
}

function insaanShareer(kapdaRang,ladki,mera=false){
  const g=new THREE.Group();
  const chamdi=new THREE.MeshStandardMaterial({color:0xf2c49b});
  const kapda=new THREE.MeshStandardMaterial({color:kapdaRang});
  const shareer=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.55,6,14),kapda);
  shareer.position.y=1.05;shareer.castShadow=true;
  const sir=new THREE.Mesh(new THREE.SphereGeometry(.32,22,22),chamdi);
  sir.position.y=1.82;sir.castShadow=true;
  const baal=new THREE.Mesh(new THREE.SphereGeometry(.34,22,16),
    new THREE.MeshStandardMaterial({color:ladki?0x3e2723:0x212121}));
  baal.position.set(0,1.93,-.04);baal.scale.y=ladki?1.3:.75;
  const bag=new THREE.Mesh(new THREE.BoxGeometry(.5,.65,.26),
    new THREE.MeshStandardMaterial({color:0xffb300}));
  bag.position.set(0,1.12,-.42);bag.castShadow=true;
  const ang=(x,y,l,rang)=>{
    const j=new THREE.Group();j.position.set(x,y,0);
    const h=new THREE.Mesh(new THREE.CapsuleGeometry(.11,l,5,10),rang);
    h.position.y=-l/2-.08;h.castShadow=true;j.add(h);return j;};
  const pant=new THREE.MeshStandardMaterial({color:0x283593});
  const aL=ang(-.45,1.38,.42,chamdi),aR=ang(.45,1.38,.42,chamdi);
  const pL=ang(-.18,.72,.45,pant),pR=ang(.18,.72,.45,pant);
  if(mera){haathL=aL;haathR=aR;pairL=pL;pairR=pR;}
  g.add(shareer,sir,baal,bag,aL,aR,pL,pR);
  return g;
}

function janwarShareer(info,mera=false){
  const g=new THREE.Group();
  const rang=new THREE.MeshStandardMaterial({color:info.rang});
  const halka=new THREE.MeshStandardMaterial({color:0xfff8e1});
  const kaala=new THREE.MeshStandardMaterial({color:0x212121});
  const k=info.shareer%5;saathiPair=mera?[]:saathiPair;
  if(k===3){
    const s=new THREE.Mesh(new THREE.SphereGeometry(.52,22,22),rang);
    s.position.y=.55;s.castShadow=true;g.add(s);
  }else if(k===1){
    const khol=new THREE.Mesh(new THREE.SphereGeometry(.58,22,16),rang);
    khol.position.y=.42;khol.scale.y=.55;khol.castShadow=true;
    const sir=new THREE.Mesh(new THREE.SphereGeometry(.24,18,18),halka);
    sir.position.set(0,.5,.62);g.add(khol,sir);
  }else{
    const s=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.55,6,14),rang);
    s.rotation.x=Math.PI/2;s.position.y=.62;s.castShadow=true;
    const sir=new THREE.Mesh(new THREE.SphereGeometry(.3,20,20),rang);
    sir.position.set(0,.85,.62);sir.castShadow=true;
    const kaanL=new THREE.Mesh(new THREE.ConeGeometry(.13,.36,8),rang);
    kaanL.position.set(-.18,1.24,.55);
    const kaanR=kaanL.clone();kaanR.position.x=.18;
    const poonch=new THREE.Mesh(new THREE.CapsuleGeometry(.11,.42,5,8),halka);
    poonch.position.set(0,.78,-.62);poonch.rotation.x=-.8;
    g.add(s,sir,kaanL,kaanR,poonch);
    [[-.22,.32],[.22,.32],[-.22,-.32],[.22,-.32]].forEach(([x,z])=>{
      const j=new THREE.Group();j.position.set(x,.48,z);
      const p=new THREE.Mesh(new THREE.CapsuleGeometry(.1,.3,4,8),rang);
      p.position.y=-.22;j.add(p);g.add(j);
      if(mera)saathiPair.push(j);
    });
    if(k===4)[-1,1].forEach(side=>{
      const pankh=new THREE.Mesh(new THREE.CircleGeometry(.46,14),
        new THREE.MeshStandardMaterial({color:0xffffff,side:THREE.DoubleSide}));
      pankh.position.set(side*.52,.92,0);pankh.rotation.z=side*.6;g.add(pankh);
    });
  }
  [-.13,.13].forEach(x=>{
    const aankh=new THREE.Mesh(new THREE.SphereGeometry(.055,10,10),kaala);
    aankh.position.set(x,k===3?.68:.92,k===3?.48:.88);g.add(aankh);
  });
  if(mera&&haal.style!=="koi nahi"){
    const styleRang={"Laal Rumal":0xe53935,"Neeli Topi":0x1e88e5,
      "Sunehre Baal":0xffd54d,"Gulabi Ribbon":0xec407a}[haal.style];
    const style=new THREE.Mesh(new THREE.TorusGeometry(.34,.1,10,22),
      new THREE.MeshStandardMaterial({color:styleRang}));
    style.position.y=1.08;style.rotation.x=Math.PI/2;g.add(style);
  }
  return g;
}

function saathiBadlo(){
  if(saathi)scene.remove(saathi);
  saathi=null;
  if(!haal.team[0]||!scene)return;
  saathi=janwarShareer(haal.team[0],true);
  saathi.position.set(khiladi.position.x-1.5,0,khiladi.position.z-1.5);
  saathi.add(naamPatti(haal.team[0].naam));
  scene.add(saathi);
}

function janwarChhodo(){
  janwar=[];
  for(let i=0;i<40;i++){
    const info=jaankari(Math.floor(Math.random()*2304));
    info.level=3+Math.floor(Math.random()*18);
    const shareer=janwarShareer(info);
    const kon=Math.random()*Math.PI*2,door=15+Math.random()*64;
    shareer.position.set(Math.cos(kon)*door,0,Math.sin(kon)*door);
    shareer.add(naamPatti("Lv "+info.level+" "+info.naam));
    scene.add(shareer);
    janwar.push({info,shareer,haal:"ghumna",
      samay:Math.random()*200,disha:Math.random()*Math.PI*2,
      gussa:Math.random()<.2});
  }
}
function janwarDimaag(samay){
  janwar.forEach(j=>{
    if(j===ladaiWala)return;
    const p=j.shareer.position;
    const mujhse=Math.hypot(p.x-khiladi.position.x,p.z-khiladi.position.z);
    j.samay--;
    if(mujhse<5&&j.gussa)j.haal="peeche";
    else if(mujhse<3.5&&!j.gussa)j.haal="bhagna";
    else if(j.samay<=0){
      j.haal=["ghumna","sona","khana"][Math.floor(Math.random()*3)];
      j.samay=120+Math.random()*220;j.disha=Math.random()*Math.PI*2;
    }
    let r=0;
    if(j.haal==="ghumna")r=.028;
    if(j.haal==="bhagna"){
      j.disha=Math.atan2(p.x-khiladi.position.x,p.z-khiladi.position.z);r=.08;}
    if(j.haal==="peeche"){
      j.disha=Math.atan2(khiladi.position.x-p.x,khiladi.position.z-p.z);
      r=mujhse>1.7?.065:0;}
    p.y=j.haal==="sona"?0:Math.abs(Math.sin(samay*5+p.x))*.08;
    j.shareer.rotation.y=j.disha;
    p.x+=Math.sin(j.disha)*r;p.z+=Math.cos(j.disha)*r;
    const door=Math.hypot(p.x,p.z);
    if(door>86){p.x*=86/door;p.z*=86/door;j.disha+=Math.PI;}
  });
}
function nakshaBanao(){
  const c=document.getElementById("naksha");if(!c)return;
  const x=c.getContext("2d");
  x.fillStyle="#7ec850";x.fillRect(0,0,96,96);
  x.fillStyle="#29b6f6";x.fillRect(48+28/95*48-3,0,6,96);
  x.fillStyle="#d7ccc8";x.beginPath();x.arc(48,48,7,0,7);x.fill();
  janwar.forEach(j=>{x.fillStyle="#ffd54d";x.beginPath();
    x.arc(48+j.shareer.position.x/95*48,48+j.shareer.position.z/95*48,2.2,0,7);
    x.fill();});
  x.fillStyle="#fff";x.strokeStyle="#222";x.beginPath();
  x.arc(48+khiladi.position.x/95*48,48+khiladi.position.z/95*48,5,0,7);
  x.fill();x.stroke();
}

// ===== Ladai =====
window.ladaiShuru=()=>{
  let paas=null,kam=99;
  janwar.forEach(j=>{
    const d=j.shareer.position.distanceTo(khiladi.position);
    if(d<kam){kam=d;paas=j;}
  });
  if(!paas||kam>5.5)return alert("Janwar ke paas jao bhai, phir Pakdo dabao");
  ladaiWala=paas;uskiHp=paas.info.hp;
  meriHp=haal.team[0]?haal.team[0].hp:60;
  ladaiDikhao(paas.info.naam+" saamne aaya, "+paas.info.kism+" takat hai.");
};
function ladaiDikhao(baat){
  const b=document.getElementById("ladaiBox");
  b.style.display="block";
  b.innerHTML=`<b>${ladaiWala.info.naam} · Lv ${ladaiWala.info.level}</b>
    <div style="height:12px;background:#333;border-radius:99px;margin:7px 0">
      <div style="height:12px;border-radius:99px;background:#66bb6a;
        width:${Math.max(0,uskiHp/ladaiWala.info.hp*100)}%"></div></div>
    <span style="font-size:13px">Teri jaan ${Math.max(0,Math.round(meriHp))} ·
      Gole ${haal.bag.gola} · Bade ${haal.bag.badaGola}</span>
    <p style="margin:9px 0">${baat}</p>
    <div style="display:flex;gap:8px">
      <button class="bigBtn" onclick="hamla()">Hamla</button>
      <button class="bigBtn gold" onclick="pakdo()">Gola Phenko</button>
      <button class="bigBtn ghost" onclick="ladaiBand()">Bhaago</button>
    </div>`;
}
window.hamla=()=>{
  const takat=haal.team[0]?haal.team[0].hamla:15;
  const chot=Math.max(4,takat-ladaiWala.info.raksha/2+Math.random()*9);
  uskiHp-=chot;
  if(uskiHp<=0){
    const coin=35+Math.floor(Math.random()*70);
    haal.coin+=coin;haal.xp+=30;
    if(Math.random()<.3){haal.bag.gift++;
      alert("Jeet gaya bhai. "+coin+" coin aur gift mila.");}
    else alert("Jeet gaya bhai. "+coin+" coin mile.");
    jeeta();return;
  }
  meriHp-=Math.max(3,ladaiWala.info.hamla/2);
  if(meriHp<=0){alert("Team haar gayi bhai.");ladaiBand();return;}
  ladaiDikhao(Math.round(chot)+" ki chot lagi, usne bhi hamla kiya.");
};
window.pakdo=()=>{
  const bada=haal.bag.badaGola>0&&Math.random()<.5;
  if(bada)haal.bag.badaGola--;
  else if(haal.bag.gola>0)haal.bag.gola--;
  else return alert("Gole khatam bhai, dukaan se lo");
  const chance=.22+(1-uskiHp/ladaiWala.info.hp)*.62+(bada?.18:0);
  if(Math.random()<chance){
    if(haal.team.length<6)haal.team.push(ladaiWala.info);
    if(!haal.pakde.includes(ladaiWala.info.id))
      haal.pakde.push(ladaiWala.info.id);
    haal.xp+=40;teamDikhao();saathiBadlo();
    alert(ladaiWala.info.naam+" pakda gaya bhai.");
    jeeta();
  }else{
    meriHp-=Math.max(3,ladaiWala.info.hamla/2);
    ladaiDikhao("Gola se nikal gaya. Kamzor karke phir phenko.");
  }
  save();
};
function jeeta(){
  if(haal.xp>=haal.level*100){haal.xp-=haal.level*100;haal.level++;}
  uparDikhao();
  scene.remove(ladaiWala.shareer);
  janwar=janwar.filter(j=>j!==ladaiWala);
  ladaiBand();
}
window.ladaiBand=()=>{
  ladaiWala=null;
  document.getElementById("ladaiBox").style.display="none";
};
window.stopGame=()=>{chalRaha=false;renderer?.dispose();};
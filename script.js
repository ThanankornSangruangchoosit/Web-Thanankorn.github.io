const P=[
 {id:1,n:"โน้ตบุ๊ก Aero 14 OLED",c:"โน้ตบุ๊ก",s:"Core Ultra 7 · 16GB · 512GB",p:32900,o:36900,k:"#dfe8ff",i:"lap"},
 {id:2,n:"โน้ตบุ๊กเกมมิ่ง Forge 16",c:"โน้ตบุ๊ก",s:"Ryzen 7 · RTX 4060 · 165Hz",p:41900,o:45900,k:"#ffe5d0",i:"lap"},
 {id:3,n:"คอมประกอบ Creator R7",c:"คอมประกอบ",s:"Ryzen 7 · RTX 4060 Ti · 32GB",p:38900,o:44200,k:"#dcf5e8",i:"pc"},
 {id:4,n:"คอมประกอบ Office i5",c:"คอมประกอบ",s:"Core i5 · 16GB · SSD 512GB",p:15900,k:"#e9e2ff",i:"pc"},
 {id:5,n:"การ์ดจอ RTX 4070 Super",c:"ชิ้นส่วน",s:"12GB GDDR6X · 3 พัดลม",p:21900,o:23500,k:"#ffe0e6",i:"chip"},
 {id:6,n:"SSD NVMe 1TB Gen4",c:"ชิ้นส่วน",s:"อ่าน 7,000MB/s",p:2490,o:2990,k:"#fff1c9",i:"chip"},
 {id:7,n:"จอ 27\" 2K 165Hz",c:"จอภาพ",s:"IPS · 1ms · ปรับขาตั้งได้",p:6990,k:"#d9f0ff",i:"mon"},
 {id:8,n:"จอ 32\" 4K สำหรับงานภาพ",c:"จอภาพ",s:"IPS · sRGB 99% · USB-C",p:13900,o:15900,k:"#dfe8ff",i:"mon"},
 {id:9,n:"คีย์บอร์ดเมคานิคอล 75%",c:"อุปกรณ์เสริม",s:"Hot-swap · ไร้สาย 3 โหมด",p:2290,k:"#ffe5d0",i:"kb"},
 {id:10,n:"เมาส์ไร้สาย 55g",c:"อุปกรณ์เสริม",s:"เซนเซอร์ 26K DPI",p:1590,o:1890,k:"#dcf5e8",i:"kb"}
];
const IC={
 lap:'<rect x="14" y="20" width="68" height="44" rx="5"/><path d="M6 72h84l-6 6H12z"/>',
 pc:'<rect x="26" y="10" width="44" height="76" rx="6"/><circle cx="48" cy="34" r="10"/><path d="M38 66h20M38 74h20"/>',
 chip:'<rect x="24" y="24" width="48" height="48" rx="6"/><rect x="38" y="38" width="20" height="20"/><path d="M34 14v10M48 14v10M62 14v10M34 72v10M48 72v10M62 72v10M14 34h10M14 48h10M14 62h10M72 34h10M72 48h10M72 62h10"/>',
 mon:'<rect x="10" y="14" width="76" height="50" rx="5"/><path d="M48 64v14M34 82h28"/>',
 kb:'<rect x="8" y="28" width="80" height="40" rx="6"/><path d="M20 40h4M32 40h4M44 40h4M56 40h4M68 40h4M24 56h48"/>'
};
const $=s=>document.querySelector(s), fmt=n=>"฿"+n.toLocaleString("th-TH");
let cat="ทั้งหมด",q="",sort="def",cart={};

const cats=["ทั้งหมด",...new Set(P.map(x=>x.c))];
$("#chips").innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join("");
$("#chips").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cat=b.dataset.c;
  document.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));render()};
$("#sort").onchange=e=>{sort=e.target.value;render()};
$("#sf").onsubmit=e=>{e.preventDefault();q=$("#q").value.trim().toLowerCase();render();$("#shop").scrollIntoView()};
$("#q").oninput=e=>{q=e.target.value.trim().toLowerCase();render()};

function render(){
  let l=P.filter(x=>(cat==="ทั้งหมด"||x.c===cat)&&(x.n+x.s+x.c).toLowerCase().includes(q));
  if(sort==="lo")l.sort((a,b)=>a.p-b.p);if(sort==="hi")l.sort((a,b)=>b.p-a.p);
  $("#grid").innerHTML=l.length?l.map(x=>`<article class="card">
    <div class="thumb" style="--c:${x.k}"><svg viewBox="0 0 96 96">${IC[x.i]}</svg>${x.o?`<span class="off">-${Math.round((1-x.p/x.o)*100)}%</span>`:""}</div>
    <div class="info"><span class="cat">${x.c}</span><h3>${x.n}</h3><span class="s">${x.s}</span>
    <div class="pr"><b>${fmt(x.p)}</b>${x.o?`<s>${fmt(x.o)}</s>`:""}</div>
    <button class="btn add" data-id="${x.id}">เพิ่มลงตะกร้า</button></div></article>`).join(""):'<div class="empty">ไม่พบสินค้าที่ค้นหา ลองเปลี่ยนคำค้นหรือหมวดหมู่</div>';
}
$("#grid").onclick=e=>{const b=e.target.closest(".add");if(!b)return;const id=+b.dataset.id;
  cart[id]=(cart[id]||0)+1;draw();toast("เพิ่ม "+P.find(x=>x.id===id).n+" แล้ว")};

function draw(){
  const ids=Object.keys(cart);let t=0,n=0;
  $("#lines").innerHTML=ids.length?ids.map(i=>{const x=P.find(p=>p.id==i),qn=cart[i];t+=x.p*qn;n+=qn;
    return `<div class="line"><b>${x.n}</b><span class="p">${fmt(x.p*qn)}</span>
    <div class="qty"><button data-a="-" data-id="${i}" aria-label="ลด">−</button><span>${qn}</span><button data-a="+" data-id="${i}" aria-label="เพิ่ม">+</button></div>
    <button class="rm" data-a="x" data-id="${i}">ลบ</button></div>`}).join(""):'<p class="empty" style="padding:40px 0">ตะกร้ายังว่าง เลือกสินค้าที่ต้องการได้เลย</p>';
  $("#total").textContent=fmt(t);$("#count").textContent=n;
}
$("#lines").onclick=e=>{const b=e.target.closest("button[data-a]");if(!b)return;const i=b.dataset.id,a=b.dataset.a;
  if(a==="+")cart[i]++;else if(a==="-"){if(--cart[i]<=0)delete cart[i]}else delete cart[i];draw()};

const side=$("#cart"),veil=$("#veil");
const tog=on=>{side.classList.toggle("on",on);veil.classList.toggle("on",on)};
$("#open").onclick=()=>tog(true);$("#close").onclick=()=>tog(false);veil.onclick=()=>tog(false);
document.onkeydown=e=>{if(e.key==="Escape")tog(false)};
$("#pay").onclick=()=>{if(!Object.keys(cart).length)return toast("เลือกสินค้าก่อนชำระเงิน");cart={};draw();tog(false);toast("สั่งซื้อสำเร็จ ทีมงานจะติดต่อกลับ")};

let tm;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>t.classList.remove("on"),2000)}
$("#theme").onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).getPropertyValue("--bg").trim()==="#0d1118";r.dataset.theme=d?"light":"dark"};
render();draw();
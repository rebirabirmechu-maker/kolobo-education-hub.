const QB={
3:[["12 × 12 = ?",["124","144","132","154"],1],["Solve: 2x + 6 = 14. x = ?",["3","4","5","8"],1],["Square root of 81?",["7","8","9","11"],2]],
4:[["Powerhouse of the cell?",["Nucleus","Ribosome","Mitochondria","Vacuole"],2],["Which carries oxygen in blood?",["Plasma","Haemoglobin","Platelets","Insulin"],1]],
5:[["Chemical symbol of sodium?",["So","Na","S","N"],1],["pH of pure water?",["0","5","7","14"],2]],
6:[["Unit of force?",["Joule","Watt","Newton","Pascal"],2],["Speed of light is about?",["3×10^8 m/s","3×10^5 m/s","340 m/s","3×10^3 m/s"],0]],
7:[["Battle of Adwa year?",["1796","1896","1936","1974"],1]],
8:[["Longest river in Africa?",["Congo","Nile","Niger","Abay only"],1]]
};
const D=[["Sample question: is this quiz working?",["Yes","No","Maybe","Not sure"],0]];
const QT={done:["Finished!","Xumurameera!","ጨርሰሃል!"],score:["Score","Qabxii","ውጤት"],close:["Close","Cufi","ዝጋ"],again:["Try again","Irra deebi'i","እንደገና"]};
let qs=[],qn=0,sc=0;
function ov(){
let o=document.getElementById("quizOv");
if(!o){
o=document.createElement("div");o.id="quizOv";
o.style.cssText="position:fixed;inset:0;z-index:50;background:#060a26f2;backdrop-filter:blur(8px);overflow:auto;padding:70px 16px 30px";
document.body.appendChild(o);
}
return o;
}
function btn(t,css,fn){
const b=document.createElement("button");b.textContent=t;
b.style.cssText="display:block;width:100%;margin:0 0 14px;padding:15px;border:0;border-radius:16px;font-size:16px;color:#fff;cursor:pointer;"+css;
b.onclick=fn;return b;
}
function render(){
const o=ov();o.innerHTML="";
const w=document.createElement("div");w.style.cssText="max-width:440px;margin:auto";
o.appendChild(w);
if(qn>=qs.length){
const h=document.createElement("h1");
h.textContent=QT.done[i]+" "+QT.score[i]+": "+sc+"/"+qs.length;
h.style.cssText="text-align:center;margin-bottom:24px";
w.appendChild(h);
w.appendChild(btn(QT.again[i],"background:linear-gradient(180deg,#ffe066,#ff9f1c);color:#1a1200;font-weight:800;box-shadow:0 7px 0 #a86200",()=>start()));
w.appendChild(btn(QT.close[i],"background:#ffffff2a",()=>o.remove()));
return;
}
const q=qs[qn];
const h=document.createElement("h2");
h.textContent=(qn+1)+"/"+qs.length+"  "+q[0];
h.style.cssText="margin-bottom:22px;line-height:1.4";
w.appendChild(h);
q[1].forEach((t,n)=>{
const b=btn(t,"background:linear-gradient(150deg,#4a6bff,#2a2fb0);box-shadow:0 7px 0 #151a6a,0 16px 24px #0007;transition:.12s",()=>{
if(b.dataset.done)return;
w.querySelectorAll("button").forEach(x=>x.dataset.done=1);
if(n===q[2]){sc++;b.style.background="linear-gradient(150deg,#3ddc84,#12853f)";}
else{b.style.background="linear-gradient(150deg,#ff6b6b,#b3202a)";}
setTimeout(()=>{qn++;render()},900);
});
w.appendChild(b);
});
}
function start(){
qs=(QB[current]||D).slice().sort(()=>Math.random()-.5);
qn=0;sc=0;render();
}
document.addEventListener("click",e=>{
const c=e.target.closest&&e.target.closest("#features .card");
if(!c)return;
const k=[...c.parentNode.children].indexOf(c);
if(k===5){e.stopImmediatePropagation();e.preventDefault();start();}
},true);

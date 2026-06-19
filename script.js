let current=1;

function show(n){
document.querySelectorAll(".scene").forEach(s=>s.classList.remove("active"));
document.getElementById("s"+n).classList.add("active");
current=n;
}

/* START */
function start(){
document.getElementById("music").play();
show(2);
}

/* NEXT */
function next(){
show(current+1);
}

/* ENVELOPE OPEN */
function openLetter(){
show(5);
}

/* COUNTER */
let startDate=new Date("2025-04-09");

setInterval(()=>{
let now=new Date();
let diff=now-startDate;

let d=Math.floor(diff/86400000);
let h=Math.floor(diff/3600000)%24;
let m=Math.floor(diff/60000)%60;

let el=document.getElementById("counter");
if(el){
el.innerHTML=`${d} Days ${h} Hours ${m} Minutes ❤️`;
}
},1000);

/* HEART PARTICLES */
function hearts(){
setInterval(()=>{
let h=document.createElement("div");
h.className="heart";
h.innerHTML="❤️";
h.style.left=Math.random()*100+"vw";
document.body.appendChild(h);
setTimeout(()=>h.remove(),6000);
},150);
}
hearts();

/* 50 REASONS */
function showReasons(){
let r=[
"Your smile is my addiction ❤️",
"You are my home 🏡",
"You are my peace 🌙",
"You are my destiny 💫",
"You are my heartbeat ❤️",
"You make life beautiful ✨",
"You are my safe place 🤍",
"You are my dream come true 💍",
"You are my forever love ❤️",
"You are my universe 🌌",
"You are my everything ❤️",
"You are my reason to smile 😊",
"You are my light 🌟",
"You are my queen 👑",
"You are my moon 🌙",
"You are my best decision 💖",
"You are my comfort 🧸",
"You are my soul connection 🔗",
"You are my happiness source ❤️",
"You are my life story 📖",
"You are my future 💍",
"You are my present ❤️",
"You are my past memory 📸",
"You are my calm 🌊",
"You are my magic ✨",
"You are my angel 👼",
"You are my blessing 🙏",
"You are my love language 💬",
"You are my heartbeat rhythm ❤️",
"You are my soft place 💖",
"You are my soulmate 💫",
"You are my eternity ♾️",
"You are my everything always ❤️",
"You are my reason to live 🌙",
"You are my favorite person 💖",
"You are my world 🌍",
"You are my home forever 🏡",
"You are my light in darkness 🌑",
"You are my happiness 😊",
"You are my smile reason ❤️",
"You are my dream girl 💖",
"You are my love story 📖",
"You are my soul ❤️",
"You are my forever partner 💍",
"You are my life ❤️",
"You are my universe center 🌌",
"You are my heart ❤️",
"You are my destiny line 💫",
"You are my forever Moon 🌙",
"Ayan belongs to Moon ❤️"
  ];

let box=document.getElementById("reasons");
box.innerHTML="";

r.forEach((x,i)=>{
setTimeout(()=>{
let p=document.createElement("p");
p.innerHTML="💖 "+x;
box.appendChild(p);
},i*120);
});
}

function show(n){
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.getElementById('s' + n).classList.add('active');
  current = n;
}

function start(){
  show(2);
}

function next(){
  show(current + 1);
}

function openLetter(){
  show(5);
}

// 🔥 NEW PART
function yes(){
  document.getElementById("finalMsg").innerHTML = `
    <h2>I knew it, You will choose Yes ❤️</h2>
    <p>Miss You 🥺</p>
  `;
}

function no(){
  document.getElementById("finalMsg").innerHTML = `
    <h2>Please select "Yes" 🥺</h2>
  `;
}
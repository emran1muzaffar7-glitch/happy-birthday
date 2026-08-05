/*==========================
ELEMENTS
==========================*/

const popup=document.getElementById("popup");

const openBtn=document.getElementById("openBtn");

const unlockBtn=document.getElementById("unlockBtn");

const gift=document.getElementById("gift");

const status=document.getElementById("status");

const nums=document.querySelectorAll(".num");

const upBtns=document.querySelectorAll(".up");

const downBtns=document.querySelectorAll(".down");

let values=[0,0,0];

const correct="702";

/*==========================
OPEN POPUP
==========================*/

openBtn.addEventListener("click",()=>{

popup.classList.add("show");

});

/*==========================
UPDATE NUMBERS
==========================*/

function refresh(){

nums.forEach((n,i)=>{

n.innerHTML=values[i];

});

}

refresh();

/*==========================
UP BUTTON
==========================*/

upBtns.forEach((btn,index)=>{

btn.addEventListener("click",()=>{

values[index]++;

if(values[index]>9){

values[index]=0;

}

refresh();

});

});

/*==========================
DOWN BUTTON
==========================*/

downBtns.forEach((btn,index)=>{

btn.addEventListener("click",()=>{

values[index]--;

if(values[index]<0){

values[index]=9;

}

refresh();

});

});

/*==========================
UNLOCK
==========================*/

unlockBtn.addEventListener("click",()=>{

const entered=values.join("");

if(entered===correct){

status.style.color="#7dffb3";
status.innerHTML="❤️ Correct Code";

setTimeout(()=>{

popup.classList.remove("show");

openGift();

},600);

}else{

status.style.color="#ff9bb5";
status.innerHTML="❌ Wrong Code";

popup.classList.add("shake");

setTimeout(()=>{

popup.classList.remove("shake");

},500);

/* RESET */

setTimeout(()=>{

values=[0,0,0];

refresh();

status.innerHTML="";

},700);

}

});

/*==========================
OPEN GIFT
==========================*/

function openGift(){

document.getElementById("openBtn").style.display="none";

gift.classList.add("shake");

setTimeout(()=>{

gift.classList.remove("shake");

gift.classList.add("open");

},700);

setTimeout(()=>{

gift.src="gift2.webp";

gift.classList.remove("open");

gift.style.opacity="1";

gift.style.transform="scale(1)";

flash();

heartBurst();

},1500);

}

/*==========================
FLASH
==========================*/

function flash(){

const f=document.createElement("div");

f.className="flash show";

document.body.appendChild(f);

setTimeout(()=>{

f.remove();

},700);

}

/*==========================
HEART BURST
==========================*/

function heartBurst(){

for(let i=0;i<35;i++){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left="50%";
heart.style.top="50%";

heart.style.fontSize=(18+Math.random()*22)+"px";

heart.style.pointerEvents="none";

heart.style.zIndex="9999";

const x=(Math.random()-0.5)*700;
const y=(Math.random()-0.5)*700;

heart.animate(

[
{
transform:"translate(0,0) scale(.4)",
opacity:1
},
{
transform:`translate(${x}px,${y}px) scale(1.5)`,
opacity:0
}
],

{
duration:2200,
easing:"ease-out"
}

);

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2200);

}

/* Sparkles */

for(let i=0;i<40;i++){

const s=document.createElement("div");

s.innerHTML="✨";

s.style.position="fixed";

s.style.left="50%";
s.style.top="50%";

s.style.fontSize=(12+Math.random()*14)+"px";

s.style.pointerEvents="none";

s.style.zIndex="9999";

const x=(Math.random()-0.5)*600;
const y=(Math.random()-0.5)*600;

s.animate(

[
{
transform:"translate(0,0) scale(.3)",
opacity:1
},
{
transform:`translate(${x}px,${y}px) scale(1.3)`,
opacity:0
}
],

{
duration:1800,
easing:"ease-out"
}

);

document.body.appendChild(s);

setTimeout(()=>{

s.remove();

},1800);

}

}

/*==========================
ENTER KEY
==========================*/

document.addEventListener("keydown",(e)=>{

if(e.key==="Enter" && popup.classList.contains("show")){

unlockBtn.click();

}

});
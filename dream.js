/*==========================
ELEMENTS
==========================*/

const home=document.getElementById("home");

const openBtn=document.getElementById("openVideo");

const videoPage=document.getElementById("videoPage");

const video=document.getElementById("ourVideo");

/*==========================
PARTICLES
==========================*/

const particles=document.querySelector(".particles");

for(let i=0;i<100;i++){

const p=document.createElement("div");

p.className="particle";

p.style.left=Math.random()*100+"%";

p.style.animationDuration=(6+Math.random()*6)+"s";

p.style.animationDelay=Math.random()*6+"s";

p.style.opacity=Math.random();

particles.appendChild(p);

}

/*==========================
OPEN VIDEO
==========================*/

openBtn.addEventListener("click",()=>{

home.style.opacity="0";

home.style.pointerEvents="none";

setTimeout(()=>{

home.style.display="none";

videoPage.classList.add("show");

/* Try autoplay */

video.play().catch(()=>{});

},700);

});

/*==========================
VIDEO END
==========================*/

video.addEventListener("ended",()=>{

video.controls=false;

/* Agar baad me Continue button add karna ho
to yaha code likhenge */

});

/*==========================
SPACE = PLAY / PAUSE
==========================*/

document.addEventListener("keydown",(e)=>{

if(e.code!=="Space") return;

e.preventDefault();

if(video.paused){

video.play();

}else{

video.pause();

}

});

/*==========================
DOUBLE CLICK
FULLSCREEN
==========================*/

video.addEventListener("dblclick",()=>{

if(!document.fullscreenElement){

video.requestFullscreen?.();

}else{

document.exitFullscreen?.();

}

});
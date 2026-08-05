// =========================
// Elements
// =========================

const startBtn = document.getElementById("startBtn");
const intro = document.querySelector(".intro");
const content = document.getElementById("content");

const video = document.getElementById("myVideo");

const playPause = document.getElementById("playPause");
const progress = document.querySelector(".progress");
const progressFill = document.querySelector(".progressFill");

const time = document.querySelector(".time");

const fullscreen = document.getElementById("fullscreen");


// =========================
// Start Button
// =========================

startBtn.addEventListener("click",()=>{

intro.style.opacity="0";
intro.style.pointerEvents="none";

setTimeout(()=>{

intro.style.display="none";

content.style.display="block";

window.scrollTo({
top:0,
behavior:"smooth"
});

},700);

});


// =========================
// Play Pause
// =========================

playPause.addEventListener("click",()=>{

if(video.paused){

video.play();

playPause.innerHTML="⏸";

}else{

video.pause();

playPause.innerHTML="▶";

}

});


// =========================
// Change Icon
// =========================

video.addEventListener("play",()=>{

playPause.innerHTML="⏸";

});

video.addEventListener("pause",()=>{

playPause.innerHTML="▶";

});


// =========================
// Progress
// =========================

video.addEventListener("timeupdate",()=>{

const percent=(video.currentTime/video.duration)*100;

progressFill.style.width=percent+"%";

updateTime();

});


// =========================
// Seek
// =========================

progress.addEventListener("click",(e)=>{

const rect=progress.getBoundingClientRect();

const x=e.clientX-rect.left;

const percent=x/rect.width;

video.currentTime=percent*video.duration;

});


// =========================
// Time
// =========================

function format(t){

let m=Math.floor(t/60);

let s=Math.floor(t%60);

if(s<10){

s="0"+s;

}

return m+":"+s;

}

function updateTime(){

if(isNaN(video.duration)) return;

time.innerHTML=

format(video.currentTime)

+

" / "

+

format(video.duration);

}


// =========================
// Fullscreen
// =========================

fullscreen.addEventListener("click",()=>{

if(video.requestFullscreen){

video.requestFullscreen();

}

});


// =========================
// Video End
// =========================

video.addEventListener("ended",()=>{

playPause.innerHTML="▶";

progressFill.style.width="100%";

document.querySelector(".reveal").scrollIntoView({

behavior:"smooth"

});

});


// =========================
// Scroll Animation
// =========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0px)";

}

});

},{
threshold:.15
});

document.querySelectorAll(

".photo-card,.video-wrapper,.paper,.reveal"

).forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition=".8s";

observer.observe(el);

});


// =========================
// Space = Play Pause
// =========================

document.addEventListener("keydown",(e)=>{

if(e.code==="Space"){

e.preventDefault();

playPause.click();

}

});


// =========================
// Double Click Fullscreen
// =========================

video.addEventListener("dblclick",()=>{

if(video.requestFullscreen){

video.requestFullscreen();

}

});


// =========================
// Mobile Touch
// =========================

let hideControls;

video.addEventListener("click",()=>{

document.querySelector(".controls").style.opacity="1";

clearTimeout(hideControls);

hideControls=setTimeout(()=>{

if(!video.paused){

document.querySelector(".controls").style.opacity=".2";

}

},3000);

});
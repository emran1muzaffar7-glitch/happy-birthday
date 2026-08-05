/*==========================
FALLING STARS
==========================*/

const stars = document.querySelector(".stars");

for(let i=0;i<120;i++){

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random()*100+"%";

    star.style.animationDuration = (4+Math.random()*5)+"s";

    star.style.animationDelay = Math.random()*5+"s";

    star.style.opacity = Math.random();

    stars.appendChild(star);

}

/*==========================
ELEMENTS
==========================*/

const intro = document.getElementById("intro");

const letter = document.getElementById("letterPage");

const secret = document.getElementById("secret");

const openBtn = document.getElementById("openLetter");

const unlockBtn = document.getElementById("unlockBtn");

const typingBox = document.getElementById("typingText");

const paragraph = typingBox.querySelector("p");

const skipBtn = document.getElementById("skipBtn");

/*==========================
SAVE ORIGINAL TEXT
==========================*/

const fullText = paragraph.innerHTML;

paragraph.innerHTML = "";

/*==========================
TYPE VARIABLES
==========================*/

let i = 0;

let typingFinished = false;

/*==========================
OPEN LETTER
==========================*/

openBtn.addEventListener("click",()=>{

    intro.style.opacity = "0";

    intro.style.pointerEvents = "none";

    setTimeout(()=>{

        intro.style.display = "none";

        letter.style.display = "block";

        skipBtn.style.display = "inline-block";

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

        typeWriter();

    },700);

});

/*==========================
TYPEWRITER
==========================*/

function typeWriter(){

    if(typingFinished) return;

    if(i < fullText.length){

        paragraph.innerHTML += fullText.charAt(i);

        i++;

        setTimeout(typeWriter,5);

    }

    else{

        typingFinished = true;

        skipBtn.style.display = "none";

        showSecret();

    }

}

/*==========================
SKIP BUTTON
==========================*/

skipBtn.addEventListener("click",()=>{

    if(typingFinished) return;

    typingFinished = true;

    paragraph.innerHTML = fullText;

    skipBtn.style.display = "none";

    showSecret();

});

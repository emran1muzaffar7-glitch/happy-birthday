// =======================
// Falling Stars
// =======================

const stars = document.querySelector(".stars");

for(let i=0;i<180;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.opacity=Math.random();

    star.style.width=(1+Math.random()*3)+"px";
    star.style.height=star.style.width;

    star.style.animationDuration=(6+Math.random()*10)+"s";
    star.style.animationDelay=Math.random()*8+"s";

    stars.appendChild(star);

}

// =======================
// Floating Gifts
// =======================

const gifts=document.querySelectorAll(".gift");

gifts.forEach((gift,index)=>{

    gift.style.animationDelay=(index*0.35)+"s";

});

// =======================
// Mouse Parallax (PC)
// =======================

const galaxy=document.querySelector(".galaxy");

if(galaxy){

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*20;
    const y=(e.clientY/window.innerHeight-.5)*20;

    galaxy.style.transform=
    `translate(calc(-50% + ${x}px),calc(-50% + ${y}px)) rotate(${Date.now()/180}deg)`;

});

}

// =======================
// Touch Effect (Phone)
// =======================

gifts.forEach(gift=>{

    gift.addEventListener("touchstart",()=>{

        gift.style.transform="scale(.95)";

    });

    gift.addEventListener("touchend",()=>{

        setTimeout(()=>{

            gift.style.transform="";
            gift.blur();

        },120);

    });

});

// =======================
// Small Spark Effect
// =======================

setInterval(()=>{

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.width="4px";
    star.style.height="4px";

    star.style.opacity="1";

    star.style.animationDuration="3s";

    stars.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },3000);

},800);

// =======================
// Back Button Fix
// =======================

window.addEventListener("pageshow",()=>{

    gifts.forEach(gift=>{

        gift.blur();

        gift.style.transform="";

    });

    if(document.activeElement){

        document.activeElement.blur();

    }

});

// =======================
// Remove Focus After Click
// =======================

gifts.forEach(gift=>{

    gift.addEventListener("click",()=>{

        setTimeout(()=>{

            gift.blur();

            gift.style.transform="";

        },10);

    });

});

// =======================
// Disable Tap Highlight
// =======================

document.addEventListener("touchstart",()=>{},true);
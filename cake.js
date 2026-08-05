"use strict";

/* =========================
   FALLING STARS
========================= */

const stars = document.querySelector(".stars");
const starFragment = document.createDocumentFragment();

for (let i = 0; i < 80; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.animationDuration =
        (4 + Math.random() * 5) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    star.style.opacity =
        0.2 + Math.random() * 0.7;

    starFragment.appendChild(star);
}

stars.appendChild(starFragment);


/* =========================
   ELEMENTS
========================= */

const knife = document.getElementById("knife");
const cake = document.getElementById("cake");
const message = document.getElementById("message");
const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");


/* =========================
   STATE
========================= */

let dragging = false;

let offsetX = 0;
let offsetY = 0;

let stage = 1;

let canCut = true;


/* =========================
   PRELOAD CAKE IMAGES
   IMPORTANT FOR IPHONE
========================= */

const cake2 = new Image();
const cake3 = new Image();

cake2.src = "cake2.webp";
cake3.src = "cake3.webp";


/* =========================
   KNIFE DOWN
========================= */

knife.addEventListener("pointerdown", function (e) {

    dragging = true;

    offsetX =
        e.clientX - knife.offsetLeft;

    offsetY =
        e.clientY - knife.offsetTop;

    knife.setPointerCapture(e.pointerId);

    knife.style.cursor = "grabbing";

});


/* =========================
   KNIFE MOVE
========================= */

window.addEventListener("pointermove", function (e) {

    if (!dragging) return;

    knife.style.left =
        (e.clientX - offsetX) + "px";

    knife.style.top =
        (e.clientY - offsetY) + "px";

    knife.style.right = "auto";
    knife.style.bottom = "auto";

});


/* =========================
   CHECK CUT
========================= */

function checkCut() {

    const knifeRect =
        knife.getBoundingClientRect();

    const cakeRect =
        cake.getBoundingClientRect();

    return (
        knifeRect.left < cakeRect.right &&
        knifeRect.right > cakeRect.left &&
        knifeRect.top < cakeRect.bottom &&
        knifeRect.bottom > cakeRect.top
    );

}


/* =========================
   KNIFE UP
========================= */

window.addEventListener("pointerup", function () {

    if (!dragging) return;

    dragging = false;

    knife.style.cursor = "grab";


    /* Not touching cake */

    if (!checkCut()) {
        return;
    }


    /* =====================
       FIRST CUT
    ===================== */

    if (stage === 1) {

        cake.src = "cake2.webp";

        stage = 2;

        return;
    }


    /* =====================
       SECOND CUT
    ===================== */

    if (stage === 2) {

        cake.src = "cake3.webp";

        stage = 3;

        canCut = false;


        /* Message */

        setTimeout(function () {

            message.classList.add("show");

        }, 350);


        /* Fireworks */

        setTimeout(function () {

            startFireworks();

        }, 450);

    }

});


/* =========================
   FIREWORK CANVAS
========================= */

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener(
    "resize",
    resizeCanvas
);


/* =========================
   FIREWORKS
========================= */

function startFireworks() {

    canvas.style.display = "block";


    for (let i = 0; i < 20; i++) {

        setTimeout(
            firework,
            i * 250
        );

    }


    setTimeout(function () {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

        canvas.style.display = "none";

    }, 6500);

}


/* =========================
   SINGLE FIREWORK
========================= */

function firework() {

    const x =
        Math.random() * canvas.width;

    const y =
        Math.random() *
        canvas.height *
        0.6;

    const particles = [];


    for (let i = 0; i < 60; i++) {

        particles.push({

            x: x,

            y: y,

            dx:
                (Math.random() - 0.5) * 8,

            dy:
                (Math.random() - 0.5) * 8,

            life: 80,

            color:
                `hsl(${Math.random() * 360},100%,60%)`

        });

    }


    animateFirework(particles);

}


/* =========================
   ANIMATE FIREWORK
========================= */

function animateFirework(particles) {

    function draw() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        for (const p of particles) {

            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                3,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = p.color;

            ctx.fill();


            p.x += p.dx;
            p.y += p.dy;

            p.dy += 0.03;

            p.life--;

        }


        for (
            let i = particles.length - 1;
            i >= 0;
            i--
        ) {

            if (particles[i].life <= 0) {

                particles.splice(i, 1);

            }

        }


        if (particles.length) {

            requestAnimationFrame(draw);

        }

    }


    draw();

}
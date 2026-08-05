/* ===============================
   LEVEL 21
================================ */

const oldLevel =
    document.getElementById("oldLevel");

const updating =
    document.getElementById("updating");

const progressFill =
    document.getElementById("progressFill");

const progressPercent =
    document.getElementById("progressPercent");

const updateStatus =
    document.getElementById("updateStatus");

const finalScreen =
    document.getElementById("finalScreen");


let dragging = false;
let startX = 0;
let currentX = 0;
let finished = false;


/* ===============================
   DESKTOP
================================ */

oldLevel.addEventListener("mousedown", (e) => {

    if (finished) return;

    dragging = true;

    startX = e.clientX;

    oldLevel.classList.add("dragging");

});


document.addEventListener("mousemove", (e) => {

    if (!dragging || finished) return;

    currentX = e.clientX - startX;

    oldLevel.style.transform =
        `translate(calc(-50% + ${currentX}px), -50%) rotate(${currentX / 15}deg)`;

    if (Math.abs(currentX) > 170) {
        finishDrag();
    }

});


document.addEventListener("mouseup", () => {

    if (!dragging || finished) return;

    dragging = false;

    oldLevel.classList.remove("dragging");

    if (Math.abs(currentX) < 170) {

        oldLevel.style.transition =
            "transform .5s cubic-bezier(.2,.8,.2,1)";

        oldLevel.style.transform =
            "translate(-50%, -50%)";

        currentX = 0;

    }

});


/* ===============================
   MOBILE
================================ */

oldLevel.addEventListener("touchstart", (e) => {

    if (finished) return;

    dragging = true;

    startX =
        e.touches[0].clientX;

}, { passive: true });


oldLevel.addEventListener("touchmove", (e) => {

    if (!dragging || finished) return;

    currentX =
        e.touches[0].clientX - startX;

    oldLevel.style.transform =
        `translate(calc(-50% + ${currentX}px), -50%) rotate(${currentX / 15}deg)`;

    if (Math.abs(currentX) > 130) {
        finishDrag();
    }

}, { passive: true });


oldLevel.addEventListener("touchend", () => {

    if (!dragging || finished) return;

    dragging = false;

    if (Math.abs(currentX) < 130) {

        oldLevel.style.transition =
            "transform .5s cubic-bezier(.2,.8,.2,1)";

        oldLevel.style.transform =
            "translate(-50%, -50%)";

        currentX = 0;

    }

});


/* ===============================
   REMOVE 20
================================ */

function finishDrag() {

    if (finished) return;

    finished = true;
    dragging = false;

    oldLevel.classList.remove("dragging");

    const direction =
        currentX >= 0 ? 1 : -1;

    oldLevel.style.transition =
        "transform .7s cubic-bezier(.2,.8,.2,1), opacity .5s ease";

    oldLevel.style.transform =
        `translate(calc(-50% + ${direction * 120}vw), -50%) rotate(${direction * 25}deg)`;

    oldLevel.style.opacity = "0";


    /* START UPDATE */

    setTimeout(() => {

        startUpdate();

    }, 650);

}


/* ===============================
   SLOW UPDATE
================================ */

function startUpdate() {

    updating.classList.add("show");

    let progress = 0;

    const duration = 4500;

    const startTime = performance.now();


    function update(time) {

        const elapsed =
            time - startTime;

        progress =
            Math.min(
                elapsed / duration,
                1
            );


        /*
            Smooth progress
        */

        const percent =
            Math.floor(progress * 100);

        progressFill.style.width =
            percent + "%";

        progressPercent.textContent =
            percent + "%";


        /* Status messages */

        if (percent < 25) {

            updateStatus.textContent =
                "PREPARING NEW YEAR...";

        } else if (percent < 50) {

            updateStatus.textContent =
                "UPDATING AGE DATA...";

        } else if (percent < 75) {

            updateStatus.textContent =
                "INSTALLING LEVEL 21...";

        } else if (percent < 100) {

            updateStatus.textContent =
                "ALMOST READY...";

        } else {

            updateStatus.textContent =
                "UPDATE COMPLETE ✓";

        }


        if (progress < 1) {

            requestAnimationFrame(update);

        } else {

            revealLevel21();

        }

    }


    requestAnimationFrame(update);

}


/* ===============================
   REVEAL 21
================================ */

function revealLevel21() {

    setTimeout(() => {

        updating.classList.remove("show");

        setTimeout(() => {

            finalScreen.classList.add("show");

            createParticles();

        }, 600);

    }, 500);

}


/* ===============================
   PINK PARTICLES
================================ */

function createParticles() {

    const screen =
        document.querySelector(".game-screen");

    for (let i = 0; i < 35; i++) {

        const particle =
            document.createElement("span");

        particle.style.position =
            "absolute";

        particle.style.left =
            Math.random() * 100 + "%";

        particle.style.top =
            Math.random() * 100 + "%";

        particle.style.width =
            Math.random() * 3 + 1 + "px";

        particle.style.height =
            particle.style.width;

        particle.style.borderRadius =
            "50%";

        particle.style.background =
            "#ff4f91";

        particle.style.boxShadow =
            "0 0 10px #ff4f91";

        particle.style.pointerEvents =
            "none";

        particle.style.opacity =
            "0";

        particle.style.transition =
            "opacity 1.5s ease, transform 3s ease";

        screen.appendChild(particle);


        setTimeout(() => {

            particle.style.opacity =
                Math.random() * .7 + .2;

            particle.style.transform =
                `translate(
                    ${(Math.random() - .5) * 80}px,
                    ${(Math.random() - .5) * 80}px
                )`;

        }, i * 30);

    }

}
"use strict";

/* =========================
   UNLOCK TIME
   ========================= */

// Real birthday date:
 const unlockDate = new Date("August 10, 2026 00:00:00").getTime();

// Testing — 5 seconds:
//const unlockDate = Date.now() + 5000;


/* =========================
   ELEMENTS
   ========================= */

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const button = document.getElementById("lockBtn");
const subtitle = document.getElementById("subtitle");
const memoryBtn = document.getElementById("memoryBtn");


/* =========================
   STATE
   ========================= */

let unlocked = false;
let timer = null;


/* =========================
   COUNTDOWN
   ========================= */

function updateCountdown() {

    const remaining = unlockDate - Date.now();


    /* =========================
       TIME FINISHED
       ========================= */

    if (remaining <= 0) {

        unlocked = true;

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        subtitle.textContent =
            "The wait is over... Welcome to my little world. 💖";

        button.textContent =
            "❤️ Open My World";

        button.classList.add("unlocked");

        if (timer !== null) {
            clearInterval(timer);
            timer = null;
        }

        return;
    }


    /* =========================
       CALCULATE TIME
       ========================= */

    const totalSeconds = Math.ceil(
        remaining / 1000
    );

    const d = Math.floor(
        totalSeconds / 86400
    );

    const h = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const m = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const s = totalSeconds % 60;


    /* =========================
       DISPLAY
       ========================= */

    days.textContent =
        String(d).padStart(2, "0");

    hours.textContent =
        String(h).padStart(2, "0");

    minutes.textContent =
        String(m).padStart(2, "0");

    seconds.textContent =
        String(s).padStart(2, "0");
}


/* =========================
   START IMMEDIATELY
   ========================= */

updateCountdown();


/*
   100ms check.
   Isse 5 seconds khatam hote hi
   unlock state turant detect hogi.
*/

timer = setInterval(
    updateCountdown,
    100
);


/* =========================
   OPEN MY WORLD
   ========================= */

button.addEventListener(
    "click",
    function () {

        if (!unlocked) {

            alert(
                "🌸 Itni bhi kya jaldi hai madam? 😄❤️"
            );

            return;
        }


        window.location.href =
            "lock.html";
    }
);


/* =========================
   WHILE YOU WAIT
   ========================= */

memoryBtn.addEventListener(
    "click",
    function () {

        window.open(
            "https://drive.google.com/file/d/1DwGIuPO30U40Ft9sUtCwioVv2RDLmWg9/view?usp=drive_link",
            "_blank"
        );

    }
);

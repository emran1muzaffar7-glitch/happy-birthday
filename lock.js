"use strict";


/* =========================
   PASSWORD
   ========================= */

const correctPass = "0810";

let input = "";


/* =========================
   ELEMENTS
   ========================= */

const dots = [
    document.getElementById("dot1"),
    document.getElementById("dot2"),
    document.getElementById("dot3"),
    document.getElementById("dot4")
];

const message = document.getElementById("message");
const card = document.querySelector(".lock-card");
const title = document.getElementById("title");
const keys = document.querySelectorAll(".key");


/* =========================
   UPDATE DOTS
   ========================= */

function updateDots() {

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index < input.length
        );

    });

}


/* =========================
   RESET
   ========================= */

function reset() {

    input = "";

    updateDots();

}


/* =========================
   UNLOCK
   ========================= */

function unlock() {

    title.textContent = "UNLOCKED";

    title.style.color = "#6dff9f";

    title.style.textShadow =
        "0 0 25px #6dff9f";


    message.textContent =
        "❤️ Welcome ❤️";

    message.style.color =
        "#6dff9f";


    dots.forEach(dot => {

        dot.style.background = "#6dff9f";

        dot.style.boxShadow =
            "0 0 18px #6dff9f";

    });


    setTimeout(() => {

        window.location.replace("galaxy.html");

    }, 1200);
}


/* =========================
   WRONG PASSWORD
   ========================= */

function wrongPassword() {

    message.textContent =
        "❌ Incorrect Passcode";

    message.style.color =
        "#ff5b8a";


    card.classList.remove("shake");

    void card.offsetWidth;

    card.classList.add("shake");


    setTimeout(() => {

        card.classList.remove("shake");

    }, 320);


    reset();
}


/* =========================
   KEYPAD
   ========================= */

keys.forEach(key => {

    key.addEventListener("click", () => {

        const id = key.id;


        /* CLEAR */

        if (id === "clear") {

            if (input.length > 0) {

                input = input.slice(0, -1);

                message.textContent = "";

                updateDots();

            }

            return;
        }


        /* ENTER */

        if (id === "enter") {

            if (input.length !== 4) {

                message.textContent =
                    "❤️ Enter 4 digits";

                return;
            }


            if (input === correctPass) {

                unlock();

            } else {

                wrongPassword();

            }

            return;
        }


        /* NUMBER */

        if (input.length >= 4) {
            return;
        }


        const value =
            key.textContent.trim();


        if (/^[0-9]$/.test(value)) {

            input += value;

            message.textContent = "";

            updateDots();

        }

    });

});


/* =========================
   STARS
   ========================= */

const stars =
    document.querySelector(".stars");

const fragment =
    document.createDocumentFragment();


/*
   iPhone:
   32 stars

   Desktop:
   55 stars
*/

const starCount =
    window.innerWidth <= 600 ? 32 : 55;


for (let i = 0; i < starCount; i++) {

    const star =
        document.createElement("div");

    star.className = "star";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    star.style.opacity =
        .25 + Math.random() * .55;

    fragment.appendChild(star);
}


stars.appendChild(fragment);
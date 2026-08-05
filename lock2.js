"use strict";

const correctPass = "6669";
let input = "";

const card = document.querySelector(".lock-card");
const title = document.getElementById("title");
const message = document.getElementById("message");

const dots = [
    document.getElementById("dot1"),
    document.getElementById("dot2"),
    document.getElementById("dot3"),
    document.getElementById("dot4")
];

const keys = document.querySelectorAll(".key");


function updateDots() {

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index < input.length);
    });

}


function resetInput() {

    input = "";
    updateDots();

}


function unlock() {

    title.textContent = "UNLOCKED";

    title.style.color = "#6dff9f";
    title.style.textShadow = "0 0 25px #6dff9f";

    message.textContent = "❤️ Welcome ❤️";
    message.style.color = "#6dff9f";


    dots.forEach(dot => {

        dot.classList.remove("active");

        dot.style.background = "#6dff9f";
        dot.style.boxShadow = "0 0 18px #6dff9f";

    });


    setTimeout(() => {
        window.location.href = "book.html";
    }, 1200);

}


function wrongPassword() {

    message.textContent = "❌ Incorrect Passcode";
    message.style.color = "#ff5b8a";

    card.classList.remove("shake");

    void card.offsetWidth;

    card.classList.add("shake");

    setTimeout(() => {
        card.classList.remove("shake");
    }, 400);

    resetInput();

}


/* =========================
   KEYPAD
========================= */

keys.forEach(key => {

    key.addEventListener("click", function () {

        const id = this.id;
        const value = this.textContent.trim();


        /* CLEAR */

        if (id === "clear") {

            input = input.slice(0, -1);

            message.textContent = "";

            updateDots();

            return;
        }


        /* ENTER */

        if (id === "enter") {

            if (input.length !== 4) {

                message.textContent = "❤️ Enter 4 digits";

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

        if (
            /^[0-9]$/.test(value) &&
            input.length < 4
        ) {

            input += value;

            message.textContent = "";

            updateDots();

        }

    });

});


/* =========================
   STARS
========================= */

const stars = document.querySelector(".stars");
const fragment = document.createDocumentFragment();

for (let i = 0; i < 30; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    fragment.appendChild(star);
}

stars.appendChild(fragment);
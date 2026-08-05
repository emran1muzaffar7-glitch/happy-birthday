/*=========================
BOOK
=========================*/

const book = document.getElementById("book");
const cover = document.getElementById("cover");

const sheets = document.querySelectorAll(".sheet");

let opened = false;
let current = 0;

/*=========================
PARTICLES
=========================*/

const particles = document.querySelector(".particles");

for (let i = 0; i < 70; i++) {

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (5 + Math.random() * 5) + "s";
    p.style.animationDelay = Math.random() * 5 + "s";

    particles.appendChild(p);

}

/*=========================
OPEN / CLOSE COVER
=========================*/

cover.onclick = () => {

    if (!opened) {

        opened = true;

        book.classList.add("open");

        cover.style.zIndex = "1";

    }

    else {

        if (current !== 0) return;

        opened = false;

        book.classList.remove("open");

        cover.style.zIndex = "1000";

    }

};

/*=========================
NEXT PAGE
=========================*/

sheets.forEach((sheet, index) => {

    sheet.addEventListener("click", () => {

        if (!opened) return;

        if (index !== current) return;

        /* PAGE 14 FREEZE */

        if (index === 13) return;

        sheet.classList.add("flipped");

        sheet.style.zIndex = 2000 + index;

        current++;

    });

});

/*=========================
BACK
=========================*/

document.addEventListener("keydown", (e) => {

    if (e.key !== "ArrowLeft") return;

    if (current === 0) return;

    current--;

    sheets[current].classList.remove("flipped");

    sheets[current].style.zIndex = 1400 - (current * 100);

});

/*=========================
MOBILE SWIPE
=========================*/

let startX = 0;

document.addEventListener("touchstart", (e) => {

    startX = e.touches[0].clientX;

});

document.addEventListener("touchend", (e) => {

    const endX = e.changedTouches[0].clientX;

    /* NEXT */

    if (startX - endX > 70) {

        if (current < 13) {

            sheets[current].click();

        }

    }

    /* BACK */

    if (endX - startX > 70) {

        if (current > 0) {

            current--;

            sheets[current].classList.remove("flipped");

            sheets[current].style.zIndex = 1400 - (current * 100);

        }

    }

});

/*=========================
RESET
=========================*/

document.addEventListener("keydown", (e) => {

    if (e.key !== "Escape") return;

    opened = false;

    current = 0;

    book.classList.remove("open");

    cover.style.zIndex = "1000";

    sheets.forEach((sheet, i) => {

        sheet.classList.remove("flipped");

        sheet.style.zIndex = 1400 - (i * 100);

    });

});
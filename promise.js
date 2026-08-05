/* =====================================================
   PROMISE.JS
   ===================================================== */


const openPromiseButton =
    document.getElementById("openPromiseButton");

const closePromiseButton =
    document.getElementById("closePromiseButton");

const closedPromise =
    document.getElementById("closedPromise");

const openPromise =
    document.getElementById("openPromise");


/* ================= OPEN PROMISE ================= */

openPromiseButton.addEventListener("click", () => {

    closedPromise.style.display = "none";

    openPromise.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* ================= CLOSE PROMISE ================= */

closePromiseButton.addEventListener("click", () => {

    openPromise.classList.remove("show");

    setTimeout(() => {

        closedPromise.style.display = "flex";

    }, 300);

});
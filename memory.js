/* =====================================================
   MEMORY.JS
   Our Memories ♡
   ===================================================== */


/* ================= PAGE LOADED ================= */

document.addEventListener("DOMContentLoaded", () => {

    const videos = document.querySelectorAll(".video-box video");


    /* =================================================
       VIDEO CONTROLS
       ================================================= */

    videos.forEach((video) => {

        /* ---------------------------------------------
           Jab ek video play ho,
           baaki videos automatically pause ho jayengi.
           --------------------------------------------- */

        video.addEventListener("play", () => {

            videos.forEach((otherVideo) => {

                if (otherVideo !== video) {
                    otherVideo.pause();
                }

            });

        });


        /* ---------------------------------------------
           Video khatam hone par beginning par
           automatically reset ho jayegi.
           --------------------------------------------- */

        video.addEventListener("ended", () => {

            video.currentTime = 0;

        });

    });


    /* =================================================
       VIDEO CARD CLICK
       ================================================= */

    document.querySelectorAll(".video-box").forEach((box) => {

        box.addEventListener("click", (event) => {

            /*
             Agar user actual video controls par click
             kare to browser ke controls ko kaam karne do.
            */

            if (event.target.tagName === "VIDEO") {
                return;
            }


            const video = box.querySelector("video");


            if (video.paused) {

                video.play();

            } else {

                video.pause();

            }

        });

    });


    /* =================================================
       SMOOTH PAGE LOAD
       ================================================= */

    document.body.classList.add("page-loaded");

});


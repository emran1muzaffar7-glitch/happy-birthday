/* ===============================
   BIRTHDAY.JS
   =============================== */

const birthdaySong =
    document.getElementById("birthdaySong");

if (birthdaySong) {
    birthdaySong.volume = 0.7;

    birthdaySong.play().catch(() => {});
}

/* =================================
   ELEMENTS
================================= */

const introScreen =
    document.getElementById("introScreen");

const introHeartButton =
    document.getElementById("introHeartButton");

const birthdayScreen =
    document.getElementById("birthdayScreen");

const letterRain =
    document.getElementById("letterRain");

const countdown =
    document.getElementById("countdown");

const birthdayBack =
    document.getElementById("birthdayBack");

const photoHeart =
    document.getElementById("photoHeart");



/* =================================
   YOUR PHOTOS
================================= */

const photos = [

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789598/IMG_5296_s619dt.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789598/IMG_7073_hmrgfu.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789597/IMG_0185_x1rq5e.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789597/IMG_3768_oej76d.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789595/IMG_6463_rzzxew.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789595/IMG_2853_na9dpe.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789595/IMG_1582_yljh6d.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789595/IMG_2731_brqoxf.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789593/IMG_6743_ykehyh.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789593/IMG_2383_eqrkue.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789591/IMG_2727_e1kis3.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789590/IMG_4461_kfnn4j.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789589/IMG_7075_n6epoa.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789588/IMG_6996_r8vfxw.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789588/IMG_4072_v393zu.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789588/IMG_3619_duoott.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789588/IMG_6816_t1inmw.png",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789585/bc4355cc-b2d7-454b-b1b6-744d2a5eecae_s3q8ql.jpg",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789585/fba90945-e72d-4629-9b2f-6ac1b61ffb0b_aexzuu.jpg",

    "https://res.cloudinary.com/z2esgj8k/image/upload/v1785789584/6ad97301-7bf6-4afa-88a2-89f2bc2a25b7_l49c34.jpg"

];

/* =================================
   PRELOAD ALL PHOTOS
   ================================= */

const preloadedPhotos = [];

photos.forEach((photo) => {

    const img = new Image();

    img.src = photo;

    preloadedPhotos.push(img);

});

/* =================================
   HEART CLICK
================================= */

let started = false;

introHeartButton.addEventListener("click", () => {

    if (started) return;

    started = true;




    
    /* Button press */

    introHeartButton.classList.add("clicked");


    /* Small pause so click feels physical */

    setTimeout(() => {

        introHeartButton.classList.remove(
            "clicked"
        );

        introHeartButton.classList.add(
            "zoom"
        );

    }, 180);


    /*
        Heart zoom ke saath
        birthday screen prepare
    */

    setTimeout(() => {

        introScreen.classList.add(
            "finished"
        );

        birthdayScreen.classList.add(
            "show"
        );

        startBirthdaySequence();

    }, 1450);

    
});



/* =================================
   BIRTHDAY SEQUENCE
================================= */

function startBirthdaySequence() {

    /* Start letter rain */

    startLetterRain();


    /* Immediately countdown */

    startCountdown();

}



/* =================================
   LETTER RAIN
================================= */

const rainCharacters =
    "HAPPYBIRTHDAYTOYOUMERIJAAN♡♥";


let rainInterval = null;


function createRainLetter() {

    const letter =
        document.createElement("span");

    letter.className =
        "rain-letter";


    /* Random letter */

    letter.textContent =
        rainCharacters[
            Math.floor(
                Math.random() *
                rainCharacters.length
            )
        ];


    /* Random horizontal position */

    letter.style.left =
        Math.random() * 100 + "%";


    /* Random size */

    const size =
        Math.random() * 18 + 9;

    letter.style.fontSize =
        size + "px";


    /* Different pink shades */

    const pinks = [

        "#ff3f87",
        "#ff4f91",
        "#ff6da5",
        "#ff82b5",
        "#ff9ac4",
        "#e92772"

    ];

    letter.style.color =
        pinks[
            Math.floor(
                Math.random() *
                pinks.length
            )
        ];


    /* Random transparency */

    letter.style.opacity =
        Math.random() * 0.7 + 0.3;


    /* Random falling speed */

    const duration =
        Math.random() * 3 + 3;

    letter.style.animationDuration =
        duration + "s";


    /* Slight sideways position */

    letter.style.marginLeft =
        (Math.random() * 30 - 15) + "px";


    letterRain.appendChild(letter);


    /* Remove after falling */

    setTimeout(() => {

        letter.remove();

    }, duration * 1000 + 500);

}



function startLetterRain() {

    if (rainInterval) return;


    rainInterval = setInterval(() => {

        createRainLetter();
        createRainLetter();
        createRainLetter();
        createRainLetter();

    }, 100);

}



/* =================================
   STOP LETTER RAIN
================================= */

function stopLetterRain() {

    if (rainInterval) {

        clearInterval(rainInterval);

        rainInterval = null;

    }


    const letters =
        document.querySelectorAll(
            ".rain-letter"
        );


    letters.forEach(letter => {

        letter.style.transition =
            "opacity 1.5s ease";

        letter.style.opacity =
            "0";

    });

}



/* =================================
   COUNTDOWN
================================= */

function startCountdown() {

    const numbers = [

        "3",
        "2",
        "1"

    ];


    let index = 0;


    function showNumber() {

        if (
            index >=
            numbers.length
        ) {

            countdown.textContent =
                "";

            showBirthdayWords();

            return;

        }


        countdown.textContent =
            numbers[index];


        countdown.classList.remove(
            "show"
        );


        /* Restart CSS animation */

        void countdown.offsetWidth;


        countdown.classList.add(
            "show"
        );


        index++;


        setTimeout(
            showNumber,
            1000
        );

    }


    showNumber();

}



/* =================================
   BIRTHDAY WORDS
================================= */

function showBirthdayWords() {

    const words =
        document.querySelectorAll(
            ".birthday-word"
        );


    let index = 0;


    function showNextWord() {

        if (
            index >=
            words.length
        ) {

            /*
                Words finish hone ke
                baad rain stop
            */

            setTimeout(() => {

                stopLetterRain();


                /*
                    Rain disappear hone
                    ke baad photo heart
                */

                setTimeout(() => {

                    createPhotoHeart();

                }, 1500);

            }, 1000);


            return;

        }


        const word =
            words[index];


        word.classList.remove(
            "hide"
        );


        word.classList.add(
            "show"
        );


        /*
            Word visible
        */

        setTimeout(() => {

            word.classList.remove(
                "show"
            );

            word.classList.add(
                "hide"
            );

        }, 1700);


        index++;


        setTimeout(
            showNextWord,
            2000
        );

    }


    showNextWord();

}



/* =================================
   HEART POSITION
================================= */

function getHeartPosition(
    index,
    total
) {

    const t =
        (Math.PI * 2 * index) /
        total;


    /*
        Heart equation
    */

    const x =
        16 *
        Math.pow(
            Math.sin(t),
            3
        );


    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);


    return {

        x: x * 2.2,

        y: -y * 2.2

    };

}



/* =================================
   CREATE PHOTO HEART
================================= */

function createPhotoHeart() {

    photoHeart.innerHTML = "";


    photoHeart.classList.add(
        "show"
    );


    const total =
        photos.length;


    photos.forEach(
        (photo, index) => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "heart-photo";


            const image =
                document.createElement(
                    "img"
                );


            image.src =
                photo;


            image.alt =
                "Memory";


            card.appendChild(
                image
            );


            photoHeart.appendChild(
                card
            );


            /*
                Start position
                random
            */

            card.style.left =
                Math.random() * 100 +
                "%";


            card.style.top =
                Math.random() * 100 +
                "%";


            /*
                Final heart position
            */

            const position =
                getHeartPosition(
                    index,
                    total
                );


            const finalX =
                50 +
                position.x;


            const finalY =
                50 +
                position.y;


            /*
                Slow motion
            */

            setTimeout(() => {

                card.style.left =
                    finalX + "%";


                card.style.top =
                    finalY + "%";


                card.classList.add(
                    "show"
                );

            }, 150 + index * 180);

        }
    );


    /*
        Back button after
        heart formation
    */

    const totalTime =
        1500 +
        photos.length * 180 +
        2800;


    setTimeout(() => {

        birthdayBack.classList.add(
            "show"
        );

    }, totalTime);

}
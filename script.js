const title = document.querySelector("h1");

const currentHour = new Date().getHours();

let greeting;

if (currentHour >= 5 && currentHour < 12) {
    greeting = "Good Morning";
} else if (currentHour >= 12 && currentHour < 17) {
    greeting = "Good Afternoon";
} else if (currentHour >= 17 && currentHour < 21) {
    greeting = "Good Evening";
} else {
    greeting = "Welcome";
}

title.textContent = `${greeting} — Welcome to Ritesh Manhar's Portfolio`;


document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


const aboutCard = document.querySelector(".about-card");

function revealOnScroll() {

    const cardPosition = aboutCard.getBoundingClientRect().top;

    const screenPosition = window.innerHeight - 100;

    if (cardPosition < screenPosition) {

        aboutCard.classList.add("show");

    }

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

const buttons = document.querySelectorAll(".social-btn");

buttons.forEach(button => {

    button.addEventListener("mousemove", function (event) {

        const rect = button.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;

        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;

        const rotateY = ((x - centerX) / centerX) * 8;

        button.style.transform =
            `perspective(500px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-5px)`;

    });


    button.addEventListener("mouseleave", function () {

        button.style.transform =
            "perspective(500px) rotateX(0deg) rotateY(0deg)";

    });

});


const profile = document.querySelector(".profile-circle");

profile.addEventListener("mousemove", function (event) {

    const rect = profile.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    const rotateX =
        ((y - rect.height / 2) / rect.height) * -10;

    const rotateY =
        ((x - rect.width / 2) / rect.width) * 10;

    profile.style.transform =
        `perspective(600px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(1.03)`;

});


profile.addEventListener("mouseleave", function () {

    profile.style.transform =
        "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";

});

const phrases = [
    "IT student",
    "Web Developer",
    "Competitive Programmer",
    "Open Source Enthusiast",
    "DATA Science"
];

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;


const tagline = document.createElement("div");

tagline.className = "typing-text";

document.querySelector("h1").after(tagline);


function typeEffect() {

    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {

        tagline.textContent =
            currentPhrase.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentPhrase.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        tagline.textContent =
            currentPhrase.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            phraseIndex++;

            if (phraseIndex >= phrases.length) {
                phraseIndex = 0;
            }

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}

typeEffect();


const year = new Date().getFullYear();

const yearElement = document.querySelector("#current-year");

if (yearElement) {

    yearElement.textContent = year;

}

console.log(
    "Welcome to Ritesh Manhar's Portfolio 🚀"
);

console.log(
    "Built with HTML, CSS and JavaScript."
);
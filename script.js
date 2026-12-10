//Welkom alert
alert("Welkom op mijn website!");

// Cookies
alert("Deze website maakt gebruik van cookies om uw ervaring te verbeteren. Door verder te gaan, gaat u akkoord met ons gebruik van cookies.");

if (confirm("wilt u doorgaan?")) {
    alert("bedankt voor het accepteren van de cookies!");
} else {
    alert("U heeft de cookies niet geaccepteerd.");
}

// Cookie consent 
let cookieToestemming = confirm("Wil je cookies accepteren?");

if (cookieToestemming) {
    document.cookie = "cookies=true; path=/";
} else {
    document.cookie = "cookies=false; path=/";
}

// Dark en light mode
let darkModeKnop = document.getElementById("darkModeButton");

darkModeKnop.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeKnop.textContent = "Light Mode";
    } else {
        darkModeKnop.textContent = "Dark Mode";
    }

});

const DateTimeRightNow = new Date();
const currentHour = DateTimeRightNow.getHours();
let greetingMessage = document.getElementById("Tijden");

console.log(DateTimeRightNow);
console.log(currentHour);

if (currentHour >= 6 && currentHour < 12) {
    greetingMessage.textContent = "Goedemorgen!";
}

if (currentHour >= 12 && currentHour < 18) {
    greetingMessage.textContent = "Goedemiddag!";
}

if (currentHour >= 18 && currentHour < 24) {
    greetingMessage.textContent = "Goedenavond!";
}

if (currentHour >= 0 && currentHour < 6) {
    greetingMessage.textContent = "Goede nacht!";
}

// Countdown to birthday
let countDownHTMLTarget = document.getElementById("Countdown");

setInterval(() => {
    // Runs every 1s without freezing the page
    let jarig = new Date("2027-11-17T00:00:00");
    let dateTimeRightNow = new Date();

    const differenceBetweenDates = jarig - dateTimeRightNow;

    const days = Math.floor(differenceBetweenDates / (1000 * 60 * 60 * 24));
    const hours = Math.floor((differenceBetweenDates % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((differenceBetweenDates % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((differenceBetweenDates % (1000 * 60)) / 1000);

    countDownHTMLTarget.innerHTML =
    String(days) + 'd ' +
    String(hours) + 'h ' +
    String(minutes) + 'm ' +
    String(seconds) + 's ';
}, 1000);

// Hamburger menu

let hamburgerKnop = document.getElementById("hamburgerMenuKnop");
let hamburgerMenu = document.getElementById("hamburgerNavMenu");

if (hamburgerKnop && hamburgerMenu) {

    hamburgerKnop.addEventListener("click", function() {

        hamburgerMenu.classList.toggle("menu-open");

        if (hamburgerMenu.classList.contains("menu-open")) {
            hamburgerKnop.textContent = "×";
            hamburgerKnop.setAttribute("aria-expanded", "true");
        } else {
            hamburgerKnop.textContent = "☰";
            hamburgerKnop.setAttribute("aria-expanded", "false");
        }

    });

}

hamburgerKnop.classList.toggle("menu-actief");

const afbeelding = document.getElementById("Napoleon");

afbeelding.addEventListener("hover", function() {
    console.log("Je hebt over de afbeelding van Napoleon gehooverd!");
});

afbeelding.addEventListener("click", function() {
    alert("Je hebt op de afbeelding van Napoleon geklikt!");
});

afbeelding.addEventListener("mouseover", function() {
    console.log("Je hebt over de afbeelding van Napoleon gehooverd!");
});

afbeelding.addEventListener("mouseout", function() {
    console.log("Je hebt de afbeelding van Napoleon verlaten!");
});
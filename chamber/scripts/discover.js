import { places } from "../data/discover.mjs";

const placesGrid = document.querySelector("#places-grid");
const menuToggle = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const dayInMilliseconds = 24 * 60 * 60 * 1000;
const lastVisitKey = "cape-town-discover-last-visit";

function displayPlaces() {
    places.forEach((place, index) => {
        const card = document.createElement("article");
        card.className = `place-card place-${index + 1}`;

        const heading = document.createElement("h2");
        heading.textContent = place.name;

        const figure = document.createElement("figure");
        const image = document.createElement("img");
        image.src = place.image;
        image.alt = place.imageAlt;
        image.width = 300;
        image.height = 200;
        image.loading = "lazy";
        figure.append(image);

        const address = document.createElement("address");
        address.textContent = place.address;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = "Learn More";
        button.setAttribute("aria-label", `Learn more about ${place.name}`);
        button.addEventListener("click", () => {
            window.open(place.moreInfo, "_blank", "noopener,noreferrer");
        });

        card.append(heading, figure, address, description, button);
        placesGrid.append(card);
    });
}

function displayVisitMessage() {
    const visitMessage = document.querySelector("#visit-message");
    const previousVisit = Number(localStorage.getItem(lastVisitKey));
    const elapsed = Date.now() - previousVisit;

    if (!previousVisit || !Number.isFinite(previousVisit)) {
        visitMessage.textContent = "Welcome! Let us know if you have any questions.";
    } else if (elapsed < dayInMilliseconds) {
        visitMessage.textContent = "Back so soon! Awesome!";
    } else {
        const days = Math.floor(elapsed / dayInMilliseconds);
        visitMessage.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    }

    localStorage.setItem(lastVisitKey, String(Date.now()));
}

menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.innerHTML = isOpen ? "&#10005;" : "&#9776;";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = document.lastModified;

displayPlaces();
displayVisitMessage();

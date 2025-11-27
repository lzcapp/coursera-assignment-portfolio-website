/* =========================
   NAVIGATION MENU TOGGLE
   ========================= */

// Toggle mobile menu visibility
function toggleMenu() {
    const nav = document.querySelector("nav ul");
    nav.classList.toggle("open");
}

// Attach toggle event to a hamburger icon if one exists
const hamburger = document.querySelector(".hamburger");
if (hamburger) {
    hamburger.addEventListener("click", toggleMenu);
}

/* =========================
   SMOOTH SCROLLING
   ========================= */

const navLinks = document.querySelectorAll("nav a[href^='#']");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

/* =========================
   PROJECT FILTERING
   ========================= */

// Example: filterProjects("web") will show only .project[data-category="web"]
function filterProjects(category) {
    const projects = document.querySelectorAll("#projects article");

    projects.forEach(project => {
        const projectCategory = project.dataset.category;

        if (category === "all" || category === projectCategory) {
            project.style.display = "block";
        } else {
            project.style.display = "none";
        }
    });
}

/* =========================
   LIGHTBOX / MODAL VIEW FOR IMAGES
   ========================= */

const projectImages = document.querySelectorAll("#projects img");

// Create a modal structure dynamically
const modal = document.createElement("div");
modal.id = "lightbox-modal";
modal.style.display = "none";
modal.innerHTML = `
    <div id="modal-overlay"></div>
    <img id="modal-image" alt="Expanded project image">
`;
document.body.appendChild(modal);

const modalImage = document.getElementById("modal-image");
const modalOverlay = document.getElementById("modal-overlay");

// Open modal when clicking project images
projectImages.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImage.src = img.src;
        modalImage.alt = img.alt;
    });
});

// Close modal when clicking overlay
modalOverlay.addEventListener("click", () => {
    modal.style.display = "none";
});

/* =========================
   CONTACT FORM VALIDATION
   ========================= */

const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// Create message area for feedback
const feedback = document.createElement("p");
feedback.id = "form-feedback";
feedback.style.color = "red";
form.appendChild(feedback);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let valid = true;
    feedback.textContent = "";

    // Name check
    if (nameInput.value.trim() === "") {
        valid = false;
        feedback.textContent += "Please enter your name. ";
    }

    // Email check
    if (!emailInput.value.includes("@")) {
        valid = false;
        feedback.textContent += "Please enter a valid email. ";
    }

    // Message check
    if (messageInput.value.trim().length < 10) {
        valid = false;
        feedback.textContent += "Message must be at least 10 characters. ";
    }

    if (valid) {
        feedback.style.color = "green";
        feedback.textContent = "Form submitted successfully!";
        form.reset();
    }
});

/* =========================
   DEBUGGING HELPERS
   ========================= */

console.log("JavaScript loaded successfully.");


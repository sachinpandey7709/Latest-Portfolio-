/* =====================================
   SACHIN KUMAR PANDEY PORTFOLIO
   JavaScript
===================================== */


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuBtn = document.getElementById("menu-btn");

const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".navbar a");


menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("show");

    const isOpen = navbar.classList.contains("show");

    menuBtn.setAttribute("aria-expanded", isOpen);

});


/* =====================================
   CLOSE MENU AFTER CLICK
===================================== */

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


/* =====================================
   SMOOTH SCROLLING
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

    anchor.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* =====================================
   CONTACT FORM VALIDATION
===================================== */

const contactForm = document.getElementById("contactForm");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const name = contactForm.querySelector('[name="name"]').value.trim();

    const email = contactForm.querySelector('[name="email"]').value.trim();

    const subject = contactForm.querySelector('[name="subject"]').value.trim();

    const message = contactForm.querySelector('[name="message"]').value.trim();


    if (!name || !email || !subject || !message) {

        alert("Please fill in all fields.");

        return;

    }


    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;

    }


    alert(

        "Thank you, " + name + "!\n\n" +

        "Your contact form is working correctly.\n\n" +

        "To receive messages, connect this form to an email service or backend."

    );


    contactForm.reset();

});


/* =====================================
   FOOTER AUTOMATIC YEAR
===================================== */

const footerText = document.querySelector(".footer-bottom p");

if (footerText) {

    footerText.innerHTML =

        "© " + new Date().getFullYear() +

        " Sachin Kumar Pandey. All Rights Reserved.";

}


/* =====================================
   CLOSE MENU WHEN CLICKING OUTSIDE
===================================== */

document.addEventListener("click", function (event) {

    if (

        !navbar.contains(event.target) &&

        !menuBtn.contains(event.target)

    ) {

        navbar.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");

    }

});


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(

    "%c Welcome to Sachin Kumar Pandey Portfolio! ",

    "background: #00e6c3; color: #003b35; font-size: 16px; font-weight: bold; padding: 10px;"

);

/* ================= CONTACT FORM ================= */

const contactForm = document.getElementById("contactForm");

const submitBtn = document.getElementById("submitBtn");

const formMessage = document.getElementById("formMessage");

const messageInput = document.getElementById("message");

const charCount = document.getElementById("charCount");


/* CHARACTER COUNTER */

messageInput.addEventListener("input", function () {

    charCount.textContent =
        messageInput.value.length + " / 1000";

});


/* FORM SUBMISSION */

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    submitBtn.disabled = true;

    submitBtn.textContent = "Sending...";

    formMessage.textContent = "";

    try {

        const formData = new FormData(contactForm);

        const response = await fetch(
            "https://api.web3forms.com/submit",
            {
                method: "POST",
                body: formData
            }
        );

        const result = await response.json();

        if (response.ok && result.success) {

            formMessage.textContent =
                "Thank you! Your message has been sent successfully.";

            contactForm.reset();

            charCount.textContent = "0 / 1000";

        } else {

            formMessage.textContent =
                result.message || "Message sending failed. Please try again.";

        }

    } catch (error) {

        formMessage.textContent =
            "Something went wrong. Please try again.";

    }

    submitBtn.disabled = false;

    submitBtn.textContent = "Send Message ↗";

});

// ==========================================
// LIVE MESSAGE CHARACTER COUNTER
// ==========================================

function initializeCharacterCounter() {

    const messageInput = document.getElementById("message");
    const charCount = document.getElementById("charCount");
    const contactForm = document.getElementById("contactForm");

    if (!messageInput || !charCount) {
        console.error("Message textarea or counter not found!");
        return;
    }

    // Update counter
    function updateCounter() {

        const length = messageInput.value.length;

        charCount.textContent = `${length} / 1000`;

    }

    // Typing and deleting
    messageInput.addEventListener("input", updateCounter);

    // Reset counter after form reset
    if (contactForm) {
        contactForm.addEventListener("reset", function () {
            setTimeout(updateCounter, 0);
        });
    }

    // Initial count
    updateCounter();
}

// Run after HTML loads
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCharacterCounter);
} else {
    initializeCharacterCounter();
}

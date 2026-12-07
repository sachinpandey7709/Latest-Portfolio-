/* =====================================
   SACHIN KUMAR PANDEY PORTFOLIO
   COMPLETE JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       1. MOBILE HAMBURGER NAVIGATION
    ===================================== */

    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");

    const navLinks = document.querySelectorAll(".navbar a");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", function () {

            navbar.classList.toggle("show");

            const isOpen = navbar.classList.contains("show");

            menuBtn.setAttribute("aria-expanded", isOpen);

        });


        // Close menu after clicking navigation link

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navbar.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");

            });

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {

                navbar.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");

            }

        });

    }


    /* =====================================
       2. ACTIVE NAVIGATION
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
       3. SMOOTH SCROLLING
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.getElementById(targetId.substring(1));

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
       4. CONTACT FORM ELEMENTS
    ===================================== */

    const contactForm = document.getElementById("contactForm");

    const submitBtn = document.getElementById("submitBtn");

    const formMessage = document.getElementById("formMessage");

    const messageInput = document.getElementById("message");

    const charCount = document.getElementById("charCount");


    /* =====================================
       5. MESSAGE CHARACTER COUNTER
    ===================================== */

    if (messageInput && charCount) {

        function updateCharacterCount() {

            charCount.textContent =
                messageInput.value.length + " / 1000";

        }

        messageInput.addEventListener("input", updateCharacterCount);

        // Update counter after form reset

        if (contactForm) {

            contactForm.addEventListener("reset", function () {

                setTimeout(updateCharacterCount, 0);

            });

        }

        updateCharacterCount();

    }


    /* =====================================
       6. CONTACT FORM - WEB3FORMS
    ===================================== */

    if (contactForm && submitBtn) {

        let isSubmitting = false;

        contactForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (isSubmitting) return;

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }

            const accessKey = contactForm.querySelector(
                'input[name="access_key"]'
            );

            if (!accessKey || !accessKey.value.trim()) {

                alert("Web3Forms Access Key is missing!");

                return;

            }

            isSubmitting = true;

            submitBtn.disabled = true;

            submitBtn.textContent = "Sending...";

            if (formMessage) {

                formMessage.textContent = "";

            }

            const nameInput = contactForm.querySelector('[name="name"]');

            const visitorName = nameInput.value.trim();

            try {

                const formData = new FormData(contactForm);

                const response = await fetch(
                    "https://api.web3forms.com/submit",
                    {
                        method: "POST",
                        body: formData,
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );

                const result = await response.json();

                if (response.ok && result.success) {

                    contactForm.reset();

                    if (window.Swal) {

                        await Swal.fire({

                            title: "Message Sent Successfully!",

                            text: "Thank you, " + visitorName +
                                "! Your message has been sent successfully.",

                            icon: "success",

                            confirmButtonText: "Great!"

                        });

                    } else if (formMessage) {

                        formMessage.textContent =
                            "Thank you! Your message has been sent successfully.";

                    }

                } else {

                    if (window.Swal) {

                        await Swal.fire({

                            title: "Message Failed!",

                            text: result.message || "Please try again.",

                            icon: "error"

                        });

                    } else if (formMessage) {

                        formMessage.textContent =
                            result.message || "Message sending failed.";

                    }

                }

            } catch (error) {

                console.error("Contact Form Error:", error);

                if (window.Swal) {

                    await Swal.fire({

                        title: "Network Error!",

                        text: "Please check your internet connection.",

                        icon: "error"

                    });

                } else if (formMessage) {

                    formMessage.textContent =
                        "Something went wrong. Please try again.";

                }

            } finally {

                isSubmitting = false;

                submitBtn.disabled = false;

                submitBtn.textContent = "Send Message ↗";

            }

        });

    }


    /* =====================================
       7. FOOTER AUTOMATIC YEAR
    ===================================== */

    const footerText = document.querySelector(".footer-bottom p");

    if (footerText) {

        footerText.textContent =
            "© " + new Date().getFullYear() +
            " Sachin Kumar Pandey. All Rights Reserved.";

    }


    /* =====================================
       8. CONSOLE MESSAGE
    ===================================== */

    console.log(
        "%c Welcome to Sachin Kumar Pandey Portfolio! ",
        "background: #00e6c3; color: #003b35; font-size: 16px; font-weight: bold; padding: 10px;"
    );

});


// Portfolio website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("Mayur Patil Portfolio Loaded Successfully!");

    // Smooth navigation
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener("click", function(event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});

// Portfolio website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    console.log("Mayur Patil Portfolio Loaded Successfully!");

    // Smooth navigation
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener("click", function(event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});



const closeBtn = document.getElementById("closePopup");
const modal = document.getElementById("contactModal");
const form = document.getElementById("contactForm");


closeBtn.addEventListener("click", function() {
    window.location.href="index.html";
});

// Close when clicking outside popup
modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        window.location.href="index.html";
    }

});


// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Your message has been submitted!");

    form.reset();

    window.location.href="index.html";

});

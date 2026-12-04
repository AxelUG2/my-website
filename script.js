// Email signup: validate the address and show a message on the page.

const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const message = document.getElementById("signup-message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = emailInput.value.trim();

    if (email === "" || !emailInput.checkValidity()) {

        message.textContent = "Please enter a valid email address.";
        message.className = "signup-message error";

        emailInput.focus();
        
        return;
    }

    message.textContent = "Thanks for subscribing, " + email + "!";
    message.className = "signup-message success!";
    form.reset();

});

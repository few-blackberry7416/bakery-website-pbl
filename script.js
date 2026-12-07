function showMessage() {
    document.getElementById("homeMessage").textContent =
        "Thank you for visiting Sweet Crumb Bakery!";
}

function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const result = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        result.textContent = "Please fill in all fields.";
        return false;
    }

    result.textContent = "Thank you! Your message has been received.";
    return false;
}
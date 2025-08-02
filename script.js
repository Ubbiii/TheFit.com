document.addEventListener("DOMContentLoaded", function () {
    function validateForm(event, formType) {
        event.preventDefault();
        let isValid = true;
        let form = document.querySelector(`.${formType}`);
        let email = form.querySelector('input[name="email"]');
        let password = form.querySelector('input[type="password"]');
        let nameField = form.querySelector('input[type="text"]');
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

        form.querySelectorAll(".error").forEach(el => el.remove());

        if (nameField && nameField.value.trim() === "") {
            showError(nameField, "Name is required.");
            isValid = false;
        }

        if (!emailRegex.test(email.value)) {
            showError(email, "Enter a valid email address.");
            isValid = false;
        }

        if (!passwordRegex.test(password.value)) {
            showError(password, "Password must be at least 6 characters and contain at least one letter and one number.");
            isValid = false;
        }

        if (isValid) {
            alert(`${formType === "sign-in-container" ? "Sign-in" : "Sign-up"} successful!`);
        }
    }

    function showError(input, message) {
        let error = document.createElement("p");
        error.className = "error";
        error.style.color = "red";
        error.style.fontSize = "12px";
        error.style.marginTop = "5px";
        error.textContent = message;
        input.parentNode.appendChild(error);
    }

    document.querySelector(".sign-in-container form").addEventListener("submit", (event) => validateForm(event, "sign-in-container"));
    document.querySelector(".sign-up-container form").addEventListener("submit", (event) => validateForm(event, "sign-up-container"));
});

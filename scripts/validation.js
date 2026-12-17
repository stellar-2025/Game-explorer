
export function setupValidation() {
    const form = document.getElementById("contact-form");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = form.elements["name"].value.trim();
        const email = form.elements["email"].value.trim();
        const message = form.elements["message"].value.trim();

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        let error = "";

        if (name.length < 3) {
            error = "Name must contain at least 3 characters.";
        } else if (!emailValid) {
            error = "Please enter a valid email address.";
        } else if (message.length < 10) {
            error = "Message must contain at least 10 characters.";
        }

        document.getElementById("form-error").textContent = error;

        if (!error) {
            alert("Your form is valid!");
            form.reset();
        }
    });
}

const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value;

    message.innerHTML = "";

    let errors = [];

    if (name.length < 3) {
        errors.push("Name must contain at least 3 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("Enter a valid email address.");
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        errors.push("Phone number must be exactly 10 digits.");
    }

    if (course === "") {
        errors.push("Please select a course.");
    }

    if (errors.length > 0) {
        const errorBox = document.createElement("div");
        errorBox.style.color = "red";

        errors.forEach(function(error) {
            const p = document.createElement("p");
            p.textContent = error;
            errorBox.appendChild(p);
        });

        message.appendChild(errorBox);
        return;
    }

    const successBox = document.createElement("div");
    successBox.style.color = "green";
    successBox.style.padding = "15px";

    const heading = document.createElement("h2");
    heading.textContent = "Registration Successful!";

    const nameText = document.createElement("p");
    nameText.textContent = "Welcome, " + name + "!";

    const courseText = document.createElement("p");
    courseText.textContent = "Course: " + course;

    successBox.appendChild(heading);
    successBox.appendChild(nameText);
    successBox.appendChild(courseText);

    message.appendChild(successBox);

    form.reset();
});
document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;
    const successMessage = document.getElementById("successMessage");
    successMessage.style.display = "none";
    successMessage.textContent = "";

    const fields = [{
            id: "fullName",
            regex: /^[A-Za-z\s]+$/,
            message: "Please enter a valid full name (letters and spaces only)."
        },
        {
            id: "email",
            regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Please enter a valid email address."
        },
        {
            id: "contact",
            regex: /^\d{10}$/,
            message: "Enter a valid 10-digit contact number."
        },
        {
            id: "password",
            regex: /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/,
            message: "Password must be at least 8 characters, include a number, special character, and uppercase letter."
        },
        {
            id: "city",
            regex: /^[A-Za-z\s]+$/,
            message: "Please enter a valid city name (letters only)."
        },
        {
            id: "country",
            regex: /^[A-Za-z\s]+$/,
            message: "Please enter a valid country name (letters only)."
        },
        {
            id: "zip",
            regex: /^\d{5}$/,
            message: "Enter a valid 5-digit ZIP code."
        }
    ];

    // Validate fields with regex
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const error = input.nextElementSibling;

        if (!field.regex.test(input.value.trim())) {
            error.textContent = field.message;
            isValid = false;
        } else {
            error.textContent = "";
        }
    });

    // Validate password match
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword");
    const confirmError = confirmPassword.nextElementSibling;
    if (confirmPassword.value !== password) {
        confirmError.textContent = "Passwords do not match.";
        isValid = false;
    } else {
        confirmError.textContent = "";
    }

    // Final success message
    if (isValid) {
        successMessage.textContent = "Form submitted successfully! ✅";
        successMessage.style.display = "block";
        this.reset();
    }
});
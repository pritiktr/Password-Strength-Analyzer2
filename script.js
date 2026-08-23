// Get HTML elements

const password = document.getElementById("password");

const toggleBtn = document.getElementById("toggleBtn");

const strengthText = document.getElementById("strengthText");

const strengthBar = document.getElementById("strengthBar");

const suggestion = document.getElementById("suggestion");

const suggestionText = document.getElementById("suggestionText");


// Password requirements

const lengthCheck = document.getElementById("length");

const uppercaseCheck = document.getElementById("uppercase");

const lowercaseCheck = document.getElementById("lowercase");

const numberCheck = document.getElementById("number");

const specialCheck = document.getElementById("special");

const commonCheck = document.getElementById("common");


// Common passwords

const commonPasswords = [
    "password",
    "123456",
    "12345678",
    "password123",
    "qwerty",
    "admin",
    "admin123",
    "welcome"
];


// Check password when user types

password.addEventListener("input", checkPassword);


// Main password checking function

function checkPassword() {

    const value = password.value;

    let score = 0;


    // -------------------------
    // Check Length
    // -------------------------

    if (value.length >= 8) {

        setValid(lengthCheck);

        score++;

    } else {

        setInvalid(lengthCheck);
    }


    // -------------------------
    // Check Uppercase
    // -------------------------

    if (/[A-Z]/.test(value)) {

        setValid(uppercaseCheck);

        score++;

    } else {

        setInvalid(uppercaseCheck);
    }


    // -------------------------
    // Check Lowercase
    // -------------------------

    if (/[a-z]/.test(value)) {

        setValid(lowercaseCheck);

        score++;

    } else {

        setInvalid(lowercaseCheck);
    }


    // -------------------------
    // Check Number
    // -------------------------

    if (/[0-9]/.test(value)) {

        setValid(numberCheck);

        score++;

    } else {

        setInvalid(numberCheck);
    }


    // -------------------------
    // Check Special Character
    // -------------------------

    if (/[^A-Za-z0-9]/.test(value)) {

        setValid(specialCheck);

        score++;

    } else {

        setInvalid(specialCheck);
    }


    // -------------------------
    // Check Common Password
    // -------------------------

    if (
        value.length > 0 &&
        !commonPasswords.includes(value.toLowerCase())
    ) {

        setValid(commonCheck);

        score++;

    } else {

        setInvalid(commonCheck);

        score = Math.max(0, score - 1);
    }


    // Update strength

    updateStrength(score, value);
}


// -------------------------
// Valid Requirement
// -------------------------

function setValid(element) {

    element.classList.remove("invalid");

    element.classList.add("valid");

    element.innerHTML = "✅ " + element.innerText.substring(2);
}


// -------------------------
// Invalid Requirement
// -------------------------

function setInvalid(element) {

    element.classList.remove("valid");

    element.classList.add("invalid");

    element.innerHTML = "❌ " + element.innerText.substring(2);
}


// -------------------------
// Update Password Strength
// -------------------------

function updateStrength(score, value) {

    // Empty password

    if (value.length === 0) {

        strengthText.innerText = "None";

        strengthText.style.color = "black";

        strengthBar.style.width = "0%";

        suggestionText.innerText =
            "Enter a password to get suggestions.";

        return;
    }


    // Weak password

    if (score <= 2) {

        strengthText.innerText = "Weak";

        strengthText.style.color = "red";

        strengthBar.style.width = "30%";

        strengthBar.style.background = "red";

        suggestionText.innerText =
            "Use at least 8 characters, uppercase and lowercase letters, numbers, and special characters.";
    }


    // Medium password

    else if (score <= 4) {

        strengthText.innerText = "Medium";

        strengthText.style.color = "orange";

        strengthBar.style.width = "65%";

        strengthBar.style.background = "orange";

        suggestionText.innerText =
            "Your password is fairly good. Make it longer and more unique for better security.";
    }


    // Strong password

    else {

        strengthText.innerText = "Strong";

        strengthText.style.color = "green";

        strengthBar.style.width = "100%";

        strengthBar.style.background = "green";

        suggestionText.innerText =
            "Excellent! Your password meets the basic strength requirements. Do not reuse it on other websites.";
    }
}


// -------------------------
// Show / Hide Password
// -------------------------

toggleBtn.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        toggleBtn.innerText = "Hide";

    } else {

        password.type = "password";

        toggleBtn.innerText = "Show";
    }

});
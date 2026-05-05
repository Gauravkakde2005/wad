// ==============================
// LOGIN FUNCTION
// ==============================
document.querySelector(".login-btn").addEventListener("click", function () {
    let email = document.querySelectorAll(".login-group input")[0].value;
    let password = document.querySelectorAll(".login-group input")[1].value;

    if (email === "" || password === "") {
        alert("Please enter Email and Password");
    } else {
        alert("Login Successful (Demo)");
    }
});


// ==============================
// SIGNUP FUNCTION
// ==============================
document.querySelector(".signup-btn").addEventListener("click", function () {

    let inputs = document.querySelectorAll(".signup-box input");

    let firstName = inputs[0].value;
    let lastName = inputs[1].value;
    let email = inputs[2].value;
    let reEmail = inputs[3].value;
    let password = inputs[4].value;
    let dob = inputs[5].value;

    let genderSelected = document.querySelector('input[name="g"]:checked');

    // VALIDATION
    if (firstName === "" || lastName === "") {
        alert("Enter your full name");
        return;
    }

    if (email === "" || reEmail === "") {
        alert("Enter email properly");
        return;
    }

    if (email !== reEmail) {
        alert("Emails do not match");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
    }

    if (dob === "") {
        alert("Select your date of birth");
        return;
    }

    if (!genderSelected) {
        alert("Select gender");
        return;
    }

    alert("Signup Successful (Demo)");
});


// ==============================
// EXTRA: Email Format Check
// ==============================
function isValidEmail(email) {
    return /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email);
}
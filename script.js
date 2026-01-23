/*const productNameInput = document.getElementById('product-name');
let totalPrice = 0;*/

const registrationFormEl = document.getElementById("registrationForm")                                     
const usernameEl = document.getElementById("username")
const emailEl = document.getElementById("email")
const passwordEl = document.getElementById("password")
const confirmPasswordEl = document.getElementById("confirmPassword")
const regbtnEl = document.getElementById("reg-btn")

const usernameErrorEl = document.getElementById("usernameError")
const emailErrorEl = document.getElementById("emailError")
const passwordErrorEl = document.getElementById("passwordError")
const confirmPasswordErrorEl = document.getElementById("confirmPasswordError")


let userNames = []

/* while this code appears to work, it's populating every username entered, rather than the very last one entered, which is what we need. COME BACK TO THIS*/
if(localStorage){
         localStorage.clear()
        let userName = JSON.parse(localStorage.getItem("userNames"))
        usernameEl.value = userName
   }

regbtnEl.addEventListener("click", function(event) {
    event.preventDefault(); // prevents form from submitting allowing array to populate in console
    userNames.push(usernameEl.value);
    console.log(userNames);
    localStorage.setItem("userNames", JSON.stringify(userNames) )

if (usernameEl.validity.valueMissing) {
  usernameErrorEl.textContent = "Username is required.";
} else if (usernameEl.validity.tooShort) {
  usernameErrorEl.textContent = "Username must be at least 3 characters.";
} else if (usernameEl.validity.tooLong) {
  usernameErrorEl.textContent = "Username must be no more than 20 characters.";
} else {
  usernameErrorEl.textContent = "";
}

if (emailEl.validity.valueMissing) {
  emailErrorEl.textContent = "Email is required.";
} else if (emailEl.validity.typeMismatch) {
  emailErrorEl.textContent = "Please enter a valid email address.";
} else {
  emailErrorEl.textContent = "";
}

if (passwordEl.validity.valueMissing) {
  passwordErrorEl.textContent = "Password is required.";
} else if (passwordEl.validity.tooShort) {
  passwordErrorEl.textContent = "Password must be at least 8 characters long.";
} else {
  passwordErrorEl.textContent = "";
}

if (confirmPasswordEl.validity.valueMissing) {
  confirmPasswordErrorEl.textContent = "Please confirm your password.";
} else if (confirmPasswordEl.value !== passwordEl.value) {
  confirmPasswordErrorEl.textContent = "Passwords do not match.";
} else {
  confirmPasswordErrorEl.textContent = "";
}


});


/*
if (usernameEl.validity.valueMissing) {
  usernameErrorEl.textContent = "Username is required.";
} else {
  usernameErrorEl.textContent = "";
}
*/





/*
if (usernameEl.validity.valueMissing) {
  usernameErrorEl.textContent = "Username is required.";
} else if (usernameEl.validity.tooShort) {
  usernameErrorEl.textContent = "Username must be at least 3 characters.";
} else if (usernameEl.validity.tooLong) {
  usernameErrorEl.textContent = "Username must be no more than 20 characters.";
} else {
  usernameErrorEl.textContent = "";
}
*/











/*
usernameEl.addEventListener("input", function() {
    if (usernameEl.validity.valueMissing) {
        usernameErrorEl.textContent = "Username is required";
    } else {
        usernameErrorEl.textContent = " "; 
    }
});
*/


/*
emailEl.addEventListener("input", function() {}
passwordEl.addEventListener("input", function() {}
confirmPasswordEl.addEventListener("input", function() {}
*/


/*
//let userName = " "
let userName = []
//console.log(userName)  
if (userName){
    //console.log(userName)
    //usernameEl.push(userName) //push only for arrays
    //usernameEl.innerHTML = userName
    usernameEl.value = userName
}
*/











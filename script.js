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



//let userNames = []
//Making Username persistent across browsers and sessions by saving username to Local Storage
/* while this code appears to work, it's populating every username entered, rather than the very last one entered, which is what we need. COME BACK TO THIS*/
if(localStorage){
        //localStorage.clear()
        //let userName = JSON.parse(localStorage.getItem("userNames"))
        let userName = localStorage.getItem("username")
        usernameEl.value = userName
        //usernameEl.innerHTML = userName
   }


// the submit form automatically!!!
registrationFormEl.addEventListener("submit", function (event) {
  event.preventDefault();

                                                //localStorage.setItem("userNames", JSON.stringify(userNames) )
                                                //localStorage.setItem("username", usernameEl.value);


  let formIsValid = true;
  let firstInvalidField = null;

  //Validating Username
if (usernameEl.validity.valueMissing) {
  usernameErrorEl.textContent = "Username is required.";
            formIsValid = false;
            firstInvalidField ??= usernameEl;
} else if (usernameEl.validity.tooShort) {
  usernameErrorEl.textContent = "Username must be at least 3 characters.";
            formIsValid = false;
            firstInvalidField ??= usernameEl;
} else if (usernameEl.validity.tooLong) {
  usernameErrorEl.textContent = "Username must be no more than 20 characters.";
            formIsValid = false;
            firstInvalidField ??= usernameEl;
} else {
  usernameErrorEl.textContent = "";
}

//Validating Email
if (emailEl.validity.valueMissing) {
  emailErrorEl.textContent = "Email is required.";
            formIsValid = false;
            firstInvalidField ??= emailEl;
} else if (emailEl.validity.typeMismatch) {
  emailErrorEl.textContent = "Please enter a valid email address.";
            formIsValid = false;
            firstInvalidField ??= emailEl;
} else {
  emailErrorEl.textContent = "";
}

//Validating Password
if (passwordEl.validity.valueMissing) {
  passwordErrorEl.textContent = "Password is required.";
             formIsValid = false;
            firstInvalidField ??= passwordEl;
} else if (passwordEl.validity.tooShort) {
  passwordErrorEl.textContent = "Password must be at least 8 characters long.";
             formIsValid = false;
            firstInvalidField ??= passwordEl;
} else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(passwordEl.value)) {
    passwordErrorEl.textContent =
      "Password must include at least 1 uppercase letter, 1 lowercase letter, and 1 number.";
    formIsValid = false;
    firstInvalidField ??= passwordEl;
}else {
  passwordErrorEl.textContent = "";
}

//Confirming Password
if (confirmPasswordEl.validity.valueMissing) {
  confirmPasswordErrorEl.textContent = "Please confirm your password.";
             formIsValid = false;
            firstInvalidField ??= confirmPasswordEl;
} else if (confirmPasswordEl.value !== passwordEl.value) {
  confirmPasswordErrorEl.textContent = "Passwords do not match.";
             formIsValid = false;
             firstInvalidField ??= confirmPasswordEl;
} else {
  confirmPasswordErrorEl.textContent = "";
}


// 
  if (!formIsValid) {
    firstInvalidField.focus();
    return;
  }

  //
  alert("Registration successful!");
  localStorage.setItem("username", usernameEl.value);
  registrationFormEl.reset();
})


//Uncomment this button event listener  and cooment out the form event listener if you wish the submit by Clicking the button.!!!
/*   
regbtnEl.addEventListener("click", function(event) {
    event.preventDefault(); // prevents form from submitting allowing array to populate in console
    userNames.push(usernameEl.value);
    console.log(userNames);
    localStorage.setItem("userNames", JSON.stringify(userNames) )


//Validating Username
if (usernameEl.validity.valueMissing) {
  usernameErrorEl.textContent = "Username is required.";
} else if (usernameEl.validity.tooShort) {
  usernameErrorEl.textContent = "Username must be at least 3 characters.";
} else if (usernameEl.validity.tooLong) {
  usernameErrorEl.textContent = "Username must be no more than 20 characters.";
} else {
  usernameErrorEl.textContent = "";
}

//Validating Email
if (emailEl.validity.valueMissing) {
  emailErrorEl.textContent = "Email is required.";
} else if (emailEl.validity.typeMismatch) {
  emailErrorEl.textContent = "Please enter a valid email address.";
} else {
  emailErrorEl.textContent = "";
}

//Validating Password
if (passwordEl.validity.valueMissing) {
  passwordErrorEl.textContent = "Password is required.";
} else if (passwordEl.validity.tooShort) {
  passwordErrorEl.textContent = "Password must be at least 8 characters long.";
} else {
  passwordErrorEl.textContent = "";
}

//Confirming Password
if (confirmPasswordEl.validity.valueMissing) {
  confirmPasswordErrorEl.textContent = "Please confirm your password.";
} else if (confirmPasswordEl.value !== passwordEl.value) {
  confirmPasswordErrorEl.textContent = "Passwords do not match.";
} else {
  confirmPasswordErrorEl.textContent = "";
}

});

*/









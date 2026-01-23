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

let userNames = []


/* while this code appears to work, it's populating every username entered, rather than the very last one entered, which is what we need. COME BACK TO THIS*/
if(localStorage){
        //localStorage.clear()
        let userName = JSON.parse(localStorage.getItem("userNames"))
        usernameEl.value = userName
   }

regbtnEl.addEventListener("click", function(event) {
    event.preventDefault(); // prevents form from submitting allowing array to populate in console
    userNames.push(usernameEl.value);
    console.log(userNames);
    localStorage.setItem("userNames", JSON.stringify(userNames) )
});











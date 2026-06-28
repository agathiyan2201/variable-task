let username = "admin";
let password = "1234";


let userNameInput = prompt("Enter Username:");
let passwordInput = prompt("Enter Password:");


if (userNameInput === username && passwordInput === password) {
    console.log("Login Successful");
} else {
    console.log("Invalid Credentials");
}
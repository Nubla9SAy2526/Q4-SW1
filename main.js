const u = "bonnienubla";
const p = "010511";

function login() {

    let usernameInput = document.getElementById("username").value;
    let passwordInput = document.getElementById("password").value;

    if (usernameInput === "bonnienubla" && passwordInput === "010511") {
        alert("Access granted!");
    }

    else{
        alert("Incorrect username or password.");
    }

}


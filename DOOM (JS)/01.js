let userLabel = document.getElementById("user1");
let passLabel = document.getElementById("pass1");
let user = document.getElementById("user");
let password = document.getElementById("password");
let btnLogin = document.getElementById("btn-login");

userLabel.textContent = "Ingrese su nombre de usuario:";
userLabel.style.color = "blue";

passLabel.textContent = "Ingrese su clave de acceso:";
passLabel.style.color = "crimson";

btnLogin.addEventListener("click", function() {
    alert("Hola " + user.value + ", tu contraseña es " + password.value);
});


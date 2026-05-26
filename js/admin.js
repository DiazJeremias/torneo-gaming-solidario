var urlParams = new URLSearchParams(window.location.search);
var username = urlParams.get("username");

document.addEventListener("DOMContentLoaded", function () {
  var welcomeElement = document.getElementById("bienvenida");

  if (username && welcomeElement) {
    welcomeElement.textContent = "Bienvenido/a " + username;
  } else if (welcomeElement) {
    welcomeElement.textContent = "Bienvenido/a Administrador/a";
  }
});

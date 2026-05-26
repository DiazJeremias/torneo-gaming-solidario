document
  .getElementById("login-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var loginMessage = document.getElementById("loginMessage");

    if (username == "mari" && password == "123") {
      var url = "admin.html?username=" + username;
      window.location.href = url;
    } else {
      alert("Credenciales inválidas");
    }
  });

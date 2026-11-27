document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("login").hidden = true;
    document.getElementById("registration").hidden = false;
});

document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const age = Number(document.getElementById("age").value);
    const phone = document.getElementById("phone").value;
    const result = document.getElementById("success");
    const isValid = age > 0 && age <= 30 && /^\d{10}$/.test(phone);

    result.textContent = isValid ? "Valid" : "Invalid";
    result.classList.toggle("invalid", !isValid);
});
// ================= ЭЛЕМЕНТЫ =================

const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const loginError = document.getElementById("loginError");

const loginButton = document.getElementById("loginButton");

const togglePassword = document.getElementById("togglePassword");


// ================= ПОКАЗ / СКРЫТИЕ ПАРОЛЯ =================

togglePassword.addEventListener("click", function () {

    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "Скрыть пароль" : "Показать пароль"
    );

});


// ================= СКРЫТИЕ ОШИБКИ =================

function hideError() {
    loginError.hidden = true;
}


// ================= ПОКАЗ ОШИБКИ =================

function showError(message = "Неверный email или пароль") {

    loginError.querySelector("span:last-child").textContent = message;

    loginError.hidden = false;

}


// ================= ИЗМЕНЕНИЕ ПОЛЕЙ =================

emailInput.addEventListener("input", hideError);
passwordInput.addEventListener("input", hideError);


// ================= АВТОРИЗАЦИЯ =================

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    hideError();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showError("Заполните все поля");
        return;
    }

    loginButton.disabled = true;
    loginButton.textContent = "Вход...";

    try {

        const response = await fetch("/api/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });

        const data = await response.json();

        if (!response.ok || data.success === false) {

            showError(data.message || "Неверный email или пароль");

            return;
        }

        // Успешный вход
        window.location.href = "index.html";

    } catch (error) {

        showError("Не удалось подключиться к серверу");

        console.error("Ошибка авторизации:", error);

    } finally {

        loginButton.disabled = false;
        loginButton.textContent = "Войти";

    }

});
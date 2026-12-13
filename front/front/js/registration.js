// ================= ЭЛЕМЕНТЫ =================

const registrationForm = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const passwordError = document.getElementById("passwordError");
const registrationError = document.getElementById("registrationError");

const registrationButton = document.getElementById("registrationButton");


// ================= ПОКАЗ / СКРЫТИЕ ПАРОЛЯ =================

document.querySelectorAll(".password-toggle").forEach(button => {

    button.addEventListener("click", function () {

        const target = document.getElementById(button.dataset.target);

        const isPassword = target.type === "password";

        target.type = isPassword ? "text" : "password";

        button.setAttribute(
            "aria-label",
            isPassword ? "Скрыть пароль" : "Показать пароль"
        );

    });

});


// ================= СКРЫТИЕ ОШИБКИ =================

function hidePasswordError() {

    passwordError.hidden = true;

    confirmPasswordInput.classList.remove("invalid");

}


// ================= ПРОВЕРКА СОВПАДЕНИЯ =================

function checkPasswords() {

    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (!confirmPassword) {
        hidePasswordError();
        return false;
    }

    if (password !== confirmPassword) {

        passwordError.hidden = false;

        confirmPasswordInput.classList.add("invalid");

        return false;
    }

    hidePasswordError();

    return true;
}


// ================= ОБРАБОТКА ИЗМЕНЕНИЯ ПОЛЕЙ =================

passwordInput.addEventListener("input", function () {

    registrationError.hidden = true;

    if (confirmPasswordInput.value) {
        checkPasswords();
    }

});

confirmPasswordInput.addEventListener("input", function () {

    registrationError.hidden = true;

    checkPasswords();

});

nameInput.addEventListener("input", function () {
    registrationError.hidden = true;
});

emailInput.addEventListener("input", function () {
    registrationError.hidden = true;
});


// ================= ОТПРАВКА ФОРМЫ =================

registrationForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    registrationError.hidden = true;

    // Проверяем совпадение паролей
    if (passwordInput.value !== confirmPasswordInput.value) {

        passwordError.hidden = false;

        confirmPasswordInput.classList.add("invalid");

        return;
    }

    hidePasswordError();

    // Проверяем длину пароля и цифру
    const password = passwordInput.value;

    if (password.length < 8 || !/\d/.test(password)) {

        registrationError.textContent =
            "Пароль должен содержать минимум 8 символов и хотя бы одну цифру";

        registrationError.hidden = false;

        return;
    }

    registrationButton.disabled = true;
    registrationButton.textContent = "Создание аккаунта...";

    try {

        // Здесь будет запрос к backend
        const response = await fetch("/api/auth/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                password: password
            })

        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {

            registrationError.textContent =
                data.detail || data.message || "Не удалось создать аккаунт";

            registrationError.hidden = false;

            return;
        }

        // После успешной регистрации переходим на вход
        window.location.href = "login.html";

    } catch (error) {

        registrationError.textContent =
            "Не удалось подключиться к серверу";

        registrationError.hidden = false;

        console.error(error);

    } finally {

        registrationButton.disabled = false;
        registrationButton.textContent = "Создать аккаунт";

    }

});
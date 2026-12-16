// Бургер-меню для мобильных устройств
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", function () {
  nav.classList.toggle("open");
});

// Закрываем меню после клика по любому пункту
const navLinks = document.querySelectorAll(".nav a");
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
  });
});

// ===== Валидация формы обратной связи =====
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("success");

// Регулярные выражения для проверки полей
const namePattern = /^[А-Яа-яЁёA-Za-z\-]{2,30}$/;
const phonePattern = /^[0-9\s\+\-\(\)]{10,18}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Показать ошибку под полем
function setError(inputId, errorId, text) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add("input-error");
  error.textContent = text;
}

// Убрать ошибку
function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove("input-error");
  error.textContent = "";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // отменяем стандартную отправку

  let isValid = true;
  successMsg.textContent = "";

  // 1. Имя
  const nameValue = document.getElementById("name").value.trim();
  if (nameValue === "") {
    setError("name", "error-name", "Введите имя");
    isValid = false;
  } else if (!namePattern.test(nameValue)) {
    setError("name", "error-name", "Имя должно состоять из букв (от 2 символов)");
    isValid = false;
  } else {
    clearError("name", "error-name");
  }

  // 2. Фамилия
  const surnameValue = document.getElementById("surname").value.trim();
  if (surnameValue === "") {
    setError("surname", "error-surname", "Введите фамилию");
    isValid = false;
  } else if (!namePattern.test(surnameValue)) {
    setError("surname", "error-surname", "Фамилия должна состоять из букв (от 2 символов)");
    isValid = false;
  } else {
    clearError("surname", "error-surname");
  }

  // 3. Телефон
  const phoneValue = document.getElementById("phone").value.trim();
  if (phoneValue === "") {
    setError("phone", "error-phone", "Введите номер телефона");
    isValid = false;
  } else if (!phonePattern.test(phoneValue)) {
    setError("phone", "error-phone", "Некорректный номер телефона");
    isValid = false;
  } else {
    clearError("phone", "error-phone");
  }

  // 4. Email
  const emailValue = document.getElementById("email").value.trim();
  if (emailValue === "") {
    setError("email", "error-email", "Введите электронную почту");
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    setError("email", "error-email", "Некорректный email (пример: army@mail.ru)");
    isValid = false;
  } else {
    clearError("email", "error-email");
  }

  // 5. Текст сообщения
  const messageValue = document.getElementById("message").value.trim();
  if (messageValue === "") {
    setError("message", "error-message", "Введите текст сообщения");
    isValid = false;
  } else if (messageValue.length < 5) {
    setError("message", "error-message", "Сообщение слишком короткое (минимум 5 символов)");
    isValid = false;
  } else {
    clearError("message", "error-message");
  }

  // Если все поля прошли проверку
  if (isValid) {
    successMsg.textContent = "Форма успешно отправлена! Спасибо, ARMY 💜";
    form.reset();
  }
});
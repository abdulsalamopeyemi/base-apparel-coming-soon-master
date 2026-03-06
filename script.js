const formElement = document.getElementById("login-form");
const submitBtn = document.querySelector(".submit-button");
const formMessage = document.querySelector(".form-message");
const errorImg = document.querySelector(".error-icon");
const userEmailField = document.querySelector(".input-element");


const pattern = {
  email: /^([\dA-Za-z\-\.]+)@[\dA-Za-z]{4,8}\.[a-z]{3,8}$/,
};

const validation = function (regex, input) {
  if (regex.test(input.value)) {
    input.classList.remove('invalid')
    input.classList.add("valid");
    errorImg.classList.remove("errors");
    formMessage.textContent = "Valid message";
    formMessage.classList.add("form-message-valid");
  } else {
    input.classList.remove('valid')
    input.classList.add("invalid");
    errorImg.classList.add("errors");
    formMessage.classList.add("errors");
  }
};


submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  userEmailField.value = ''
  userEmailField.classList.remove('valid')
  userEmailField.classList.remove('invalid')
  userEmailField.classList.add('errors')
  formMessage.textContent = '';
});

formElement.addEventListener("keyup", function (e) {
  if (e.target.attributes.type.value === "email") {
    validation(pattern[e.target.attributes.type.value], e.target);
  }
});

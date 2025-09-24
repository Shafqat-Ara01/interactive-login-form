const password = document.getElementById("password");
const notVisible = document.getElementById("not-visible");
const confirmPassword = document.getElementById("confirm-pass");
const hidden = document.getElementById("hidden");
const loginForm = document.querySelector("#loginForm");
const submissionMsg = document.querySelector(".submission-msg");
const inputs = document.querySelectorAll(".input");
const errorMsg = document.querySelectorAll(".error-msg span");

notVisible.addEventListener("click", () => {
  if (password.type === "password") {
    notVisible.classList.remove("fa-eye-slash");
    notVisible.classList.add("fa-eye");
    password.type = "text";
  } else {
    notVisible.classList.add("fa-eye-slash");
    notVisible.classList.remove("fa-eye");
    password.type = "password";
  }
});

hidden.addEventListener("click", () => {
  if (confirmPassword.type === "password") {
    hidden.classList.remove("fa-eye-slash");
    hidden.classList.add("fa-eye");
    confirmPassword.type = "text";
  } else {
    hidden.classList.add("fa-eye-slash");
    hidden.classList.remove("fa-eye");
    confirmPassword.type = "password";
  }
});

function loginMessage() {
  if (password.value !== confirmPassword.value) {
    submissionMsg.textContent = "Passwords do not match!";
    submissionMsg.style.color = "red";
  } else if (password.value === "" && confirmPassword.value === "") {
    submissionMsg.textContent = "Fill the form to submit the form!";
    submissionMsg.style.color = "red";
  } else {
    submissionMsg.textContent = "Login successful!";
    submissionMsg.style.color = "green";
  }
}

function errorMessag() {
  inputs.forEach((input, idx) => {
    if (input.value === "") {
      errorMsg[idx].textContent = "Input fields can't be empty.";
      errorMsg[idx].style.color = "red";
    } else {
      errorMsg[idx].textContent = "";
    }
  });
}

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginMessage();
  errorMessag();
});

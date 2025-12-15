const form = document.getElementById("regForm");
const submitBtn = document.getElementById("submitBtn");

const fields = ["fname", "email", "password", "confirmPassword"];

function showError(id, message) {
  let field = document.getElementById(id);
  let error = field.nextElementSibling;

  if (!error || !error.classList.contains("error")) {
    error = document.createElement("div");
    error.classList.add("error");
    field.parentNode.appendChild(error);
  }
  error.textContent = message;
}

function clearError(id) {
  let field = document.getElementById(id);
  let error = field.nextElementSibling;
  if (error && error.classList.contains("error")) {
    error.textContent = "";
  }
}

function validate() {
  let valid = true;

  const fname = document.getElementById("fname").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const country = document.getElementById("country").value;
  const terms = document.getElementById("terms").checked;
  const gender = document.querySelector('input[name="gender"]:checked');

  if (fname.length < 5) {
    showError("fname", "First name must be at least 5 characters");
    valid = false;
  } else clearError("fname");

  if (!email.includes("@")) {
    showError("email", "Email must contain @");
    valid = false;
  } else clearError("email");

  if (!(password.length >= 8 && /[A-Z]/.test(password))) {
    showError("password", "Password must be 8 characters and one uppercase");
    valid = false;
  } else clearError("password");

  if (confirmPassword !== password || confirmPassword === "") {
    showError("confirmPassword", "Passwords do not match");
    valid = false;
  } else clearError("confirmPassword");

  if (!gender) valid = false;
  if (country === "") valid = false;
  if (!terms) valid = false;

  submitBtn.disabled = !valid;
  return valid;
}

document.querySelectorAll("input, select").forEach((el) => {
  el.addEventListener("input", validate);
  el.addEventListener("change", validate);
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!validate()) return;

  const summary = document.getElementById("summary");
  summary.innerHTML = "";

  const div = document.createElement("div");
  div.classList.add("summary");
  div.innerHTML = `
      <h3>Registration Summary</h3>
      <p><strong>Name:</strong> ${fname.value} ${lname.value}</p>
      <p><strong>Email:</strong> ${email.value}</p>
      <p><strong>Country:</strong> ${country.value}</p>
      <p><strong>Gender:</strong> ${
        document.querySelector('input[name="gender"]:checked').value
      }</p>
    `;
  summary.appendChild(div);
});

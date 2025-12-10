const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const cpassword = document.getElementById("cpassword");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  validate();
});

function validate() {
  const nameVal = name.value.trim();
  const emailVal = email.value.trim();
  const passVal = password.value.trim();
  const cpassVal = cpassword.value.trim();

  // NAME
  if (nameVal === "") setError(name, "Name is required");
  else setSuccess(name);

  // EMAIL
  if (emailVal === "") setError(email, "Email is required");
  else if (!isEmail(emailVal)) setError(email, "Invalid email");
  else setSuccess(email);

  // PASSWORD
  if (passVal === "") setError(password, "Password is required");
  else if (passVal.length < 6) setError(password, "Minimum 6 characters");
  else setSuccess(password);

  // CONFIRM PASSWORD
  if (cpassVal === "") setError(cpassword, "Confirm your password");
  else if (cpassVal !== passVal) setError(cpassword, "Passwords do not match");
  else setSuccess(cpassword);
}

// Functions
function setError(input, message) {
  const box = input.parentElement;
  const small = box.querySelector("small");
  small.innerText = message;
  box.className = "input-box error";
}

function setSuccess(input) {
  const box = input.parentElement;
  box.className = "input-box success";
}

function isEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email);
}

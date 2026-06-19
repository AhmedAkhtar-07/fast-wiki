const form = document.querySelector("#waitlistForm");
const emailInput = document.querySelector("#email");
const button = document.querySelector(".btn");

form.addEventListener("submit", async function(e) {
  e.preventDefault();

  const email = emailInput.value.trim();

  if (email === "") {
    alert("Please enter your email");
    return;
  }

  button.textContent = "Submitting...";
  button.disabled = true;

  fetch("https://script.google.com/macros/s/AKfycbwC2fKZSocCQ3LD0jejW5YAhYWNgd8CBgvJIgSB_66YxcQa5GCGaUya-soKAewGvatDBQ/exec", {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify({ email: email })
  });

  button.textContent = "Joined!";
  form.reset();
});
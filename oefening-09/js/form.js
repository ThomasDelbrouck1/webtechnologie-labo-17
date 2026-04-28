const form = document.querySelector("#contactform");
const formMessage = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const message = document.querySelector("#message").value;
  const errors = [];

  if (name === "") {
    errors.push("The name field is empty! Please fill in a value.");
  }

  if (email === "") {
    errors.push("The email field is empty! Please fill in a value.");
  }

  if (message === "") {
    errors.push("The message field is empty! Please fill in a value.");
  }

  if (errors.length > 0) {
    formMessage.className = "error";
    formMessage.textContent = errors.join("\n");
    return;
  }

  formMessage.className = "success";
  formMessage.textContent = "We have received your message!";
  alert(
    `You have send a message.\n\nName: ${name}\n\nEmail: ${email}\n\nMessage: ${message}`
  );
});

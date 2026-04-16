const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const logginBtn = document.getElementById("login");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

logginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});

document.querySelectorAll(".toggle-password").forEach((icon) => {
  icon.addEventListener("click", () => {
    const input = icon.previousElementSibling;

    input.type = input.type === "password" ? "text" : "password";
  });
});

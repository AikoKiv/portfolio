const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");

  themeToggle.textContent =
    body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Editable About Me Section
const editBtn = document.getElementById("editBtn");
const aboutText = document.getElementById("aboutText");

editBtn.addEventListener("click", () => {
  if (aboutText.isContentEditable) {
    aboutText.contentEditable = "false";
    editBtn.textContent = "Edit";
  } else {
    aboutText.contentEditable = "true";
    aboutText.focus();
    editBtn.textContent = "Save";
  }
});

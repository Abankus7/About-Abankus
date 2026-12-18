// ===== 1. dark mode (it remembers your choice) =====
let themeBtn = document.getElementById("themeBtn");

// some browsers/apps block saving, so I use try so the button still works
function saveTheme(value) {
  try {
    localStorage.setItem("theme", value);
  } catch (error) {
    console.log("could not save theme");
  }
}

function getSavedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch (error) {
    return null;
  }
}

// when the page opens, check if dark mode was saved last time
if (getSavedTheme() == "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "Light mode";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeBtn.textContent = "Light mode";
    saveTheme("dark");
  } else {
    themeBtn.textContent = "Dark mode";
    saveTheme("light");
  }
});

// ===== 2. menu button (for phones) =====
let menuBtn = document.getElementById("menuBtn");
let nav = document.querySelector("nav");

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");

  if (nav.classList.contains("open")) {
    menuBtn.textContent = "✕ Close";
  } else {
    menuBtn.textContent = "☰ Menu";
  }
});

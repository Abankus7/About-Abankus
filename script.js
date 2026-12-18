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

// ===== 3. like button (only on the home page) =====
let likeBtn = document.getElementById("likeBtn");
let likes = 3; // mum, dad and myself
let liked = false;

if (likeBtn != null) {
  likeBtn.addEventListener("click", function () {
    if (liked == false) {
      likes = likes + 1;
      liked = true;
      likeBtn.textContent = "Liked · " + likes;
      likeBtn.classList.add("liked");
    } else {
      likes = likes - 1;
      liked = false;
      likeBtn.textContent = "Like the King · " + likes;
      likeBtn.classList.remove("liked");
    }
  });
}

// ===== 4. form validation (only on the contact page) =====
let form = document.querySelector("form");

if (form != null) {
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let formMsg = document.getElementById("formMsg");

    if (name == "") {
      formMsg.textContent = "You did not even put your name 😤";
      formMsg.className = "error";
    } else if (email.includes("@") == false || email.includes(".") == false) {
      formMsg.textContent = "That email does not look right. Even pigeons need a proper address.";
      formMsg.className = "error";
    } else if (message.length < 10) {
      formMsg.textContent = "Your message is too short. The King needs at least 10 letters.";
      formMsg.className = "error";
    } else {
      formMsg.textContent = "Thank you " + name + "! The King will reply in 3 to 400 business years 👑";
      formMsg.className = "success";
      form.reset();
    }
  });
}

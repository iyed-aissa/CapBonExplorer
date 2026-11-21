const modeButton = document.getElementById("modebtn");
const savedMode = localStorage.getItem("capbon-theme");

function applyTheme(isDark) {
  if (isDark) {
    document.body.classList.add("darkmode");
    document.documentElement.setAttribute("data-bs-theme", "dark");
    modeButton.textContent = "☀️";
  } else {
    document.body.classList.remove("darkmode");
    document.documentElement.setAttribute("data-bs-theme", "light");
    modeButton.textContent = "🌙";
  }
}

if (savedMode === "dark") {
  applyTheme(true);
} else {
  applyTheme(false);
}

modeButton.addEventListener("click", () => {
  if (document.body.classList.contains("darkmode")) {
    applyTheme(false);
    localStorage.setItem("capbon-theme", "light");
  } else {
    applyTheme(true);
    localStorage.setItem("capbon-theme", "dark");
  }
});

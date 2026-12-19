// Loads reusable page components and activates navigation/theme controls.
async function loadComponent(elementId, filePath) {
  const container = document.getElementById(elementId);
  if (!container) return;
  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error("Unable to load " + filePath);
    container.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

function setupDashboardTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  const savedTheme = localStorage.getItem("rabtech-theme");
  if (savedTheme === "dark") root.dataset.theme = "dark";

  function updateButton() {
    const isDark = root.dataset.theme === "dark";
    toggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }
  updateButton();

  toggle.addEventListener("click", () => {
    const isDark = root.dataset.theme !== "dark";
    if (isDark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
    localStorage.setItem("rabtech-theme", isDark ? "dark" : "light");
    updateButton();
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadComponent("header-placeholder", "components/header.html"),
    loadComponent("sidebar-placeholder", "components/sidebar.html"),
    loadComponent("footer-placeholder", "components/footer.html")
  ]);

  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".top-nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
  setupDashboardTheme();
});

// Page behavior: filters project cards by area and switches between light and dark themes.

document.querySelectorAll(".seg button").forEach((button) => {
  button.addEventListener("click", () => {
    const area = button.dataset.area;
    button.parentElement.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    document.querySelectorAll(".card[data-area]").forEach((card) => {
      card.hidden = area !== "all" && card.dataset.area !== area;
    });
  });
});

document.querySelector(".theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
});

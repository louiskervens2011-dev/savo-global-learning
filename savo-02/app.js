
document.addEventListener("DOMContentLoaded", () => {
  const exploreButton = document.getElementById("exploreButton");

  if (exploreButton) {
    exploreButton.addEventListener("click", () => {
      window.location.href = "dashboard.html";
    });
  }
});

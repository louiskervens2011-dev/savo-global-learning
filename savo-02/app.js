
/* SAVO 0.2 — APPLICATION */

document.addEventListener("DOMContentLoaded", () => {

  const exploreButton =
    document.getElementById("exploreButton");

  const features =
    document.getElementById("features");

  if (exploreButton && features) {
    exploreButton.addEventListener("click", () => {
      features.scrollIntoView({
        behavior: "smooth"
      });
    });
  }

});

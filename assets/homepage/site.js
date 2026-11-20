const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".work-media").forEach((figure) => {
  const image = figure.querySelector(".paper-animation");
  const button = figure.querySelector(".animation-toggle");
  if (!image || !button) return;

  const setPaused = (paused) => {
    image.src = paused ? image.dataset.static : image.dataset.motion;
    button.textContent = paused ? "Play" : "Pause";
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute("aria-label", `${paused ? "Play" : "Pause"} ${figure.classList.contains("tdv") ? "TDV" : "RoboDuet"} animation`);
  };

  setPaused(reducedMotion.matches);
  button.hidden = false;
  button.addEventListener("click", () => {
    setPaused(button.getAttribute("aria-pressed") !== "true");
  });
  reducedMotion.addEventListener("change", (event) => setPaused(event.matches));
});

(() => {
  "use strict";
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const samples = Array.from(document.querySelectorAll("[data-motion-sample]"), (container) => ({
    stage: container.querySelector(".art"),
    button: container.querySelector("[data-motion]"),
    timer: null
  }));
  function stop(sample) {
    clearTimeout(sample.timer);
    sample.timer = null;
    sample.stage.classList.remove("is-playing");
    sample.button.textContent = "Play preview";
    sample.button.setAttribute("aria-label", "Play " + sample.button.dataset.title + " preview");
  }
  function configure() {
    document.documentElement.classList.toggle("orch-motion-ready", !preference.matches);
    document.documentElement.classList.toggle("orch-motion-reduced", preference.matches);
    samples.forEach((sample) => {
      stop(sample);
      sample.button.hidden = preference.matches;
    });
  }
  samples.forEach((sample) => {
    sample.button.addEventListener("click", () => {
      if (preference.matches) return;
      if (sample.timer !== null) { stop(sample); return; }
      samples.forEach(stop);
      sample.stage.classList.add("is-playing");
      sample.button.textContent = "Stop preview";
      sample.button.setAttribute("aria-label", "Stop " + sample.button.dataset.title + " preview");
      sample.timer = window.setTimeout(() => stop(sample), 3000);
    });
  });
  preference.addEventListener("change", configure);
  configure();
})();

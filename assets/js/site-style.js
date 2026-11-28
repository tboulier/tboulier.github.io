(() => {
  const key = "tboulier-site-style";
  const root = document.documentElement;
  let journal = false;

  try {
    journal = window.localStorage.getItem(key) === "journal";
  } catch {
    // The control remains usable when storage is unavailable.
  }

  root.classList.toggle("journal-style", journal);

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("style-toggle");
    if (!button) return;

    function updateButton() {
      button.setAttribute("aria-pressed", String(journal));
      button.title = journal ? button.dataset.toModern : button.dataset.toJournal;
    }

    updateButton();
    button.hidden = false;
    button.addEventListener("click", () => {
      journal = !journal;
      root.classList.toggle("journal-style", journal);
      updateButton();
      try {
        window.localStorage.setItem(key, journal ? "journal" : "modern");
      } catch {
        // The selection still applies to the current page.
      }
    });
  });
})();

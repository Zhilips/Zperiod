// =============================================================================
// About Controller — credits page wiring
// =============================================================================

export function initAboutController(options = {}) {
  const { onOpenWelcome } = options;

  const openWelcomeBtn = document.getElementById("about-open-welcome");
  if (!openWelcomeBtn || typeof onOpenWelcome !== "function") return;

  openWelcomeBtn.addEventListener("click", () => {
    onOpenWelcome();
  });
}

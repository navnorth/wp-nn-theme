(function () {
  "use strict";

  /**
   * Update Ninja Forms required-field error messages.
   */
  function updateRequiredMessages() {
    const errorMessages = document.querySelectorAll(".nf-error-required-error");

    errorMessages.forEach(function (error) {
      const field = error.closest(".nf-field-container");

      if (!field) {
        return;
      }

      const label = field.querySelector(".nf-field-label label");

      if (!label) {
        return;
      }

      let fieldName = label.textContent.trim().replace(/\s*\*\s*$/, "");
      if (fieldName === "Full Name") {
        fieldName = "First Name";
      }
      const message = fieldName + " is required.";

      if (error.textContent.trim() !== message) {
        error.textContent = message;
      }
    });
  }

  /**
   * Observe changes because Ninja Forms dynamically
   * renders validation messages.
   */
  const observer = new MutationObserver(function () {
    updateRequiredMessages();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  // Handle errors already present on page load.
  updateRequiredMessages();
})();

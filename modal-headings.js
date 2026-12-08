(function () {
  /**
   * Dynamic heading handler:
   * 1. When opened via button: uses button context as the form heading
   *    ("Brochure" -> "Download Brochure", "Fees" -> "Get Fee Structure").
   * 2. When closing: waits until the modal has completely faded out (350ms) before
   *    resetting, so the user NEVER sees the heading flash/jump while the popup is closing!
   * 3. When opened via auto-popup: always shows the original static header.
   */

  let openedByButton = false;
  let resetButtonTimer = null;
  const observedModals = new WeakSet();

  function getHeadingEl(modal) {
    return modal
      ? modal.querySelector(
          "h3, h4, #popup-title, #modal-heading, #modal-title, #admission-modal-headline, #enq"
        )
      : null;
  }

  function getStaticHeading(modal) {
    if (!modal) return "Admission Enquiry";
    const heading = getHeadingEl(modal);
    if (!heading) return "Admission Enquiry";
    if (!heading.dataset.staticHeading) {
      heading.dataset.staticHeading = heading.innerHTML.trim();
    }
    return heading.dataset.staticHeading;
  }

  function resetToStaticHeading(modal) {
    if (!modal) return;
    const heading = getHeadingEl(modal);
    if (heading) {
      const original = heading.dataset.staticHeading || getStaticHeading(modal);
      if (original) {
        heading.innerHTML = original;
      }
    }
  }

  function getButtonHeading(trigger) {
    if (!trigger) return "Admission Enquiry";

    // 1. Explicit data attribute
    const explicit =
      trigger.dataset.modalHeading ||
      trigger.dataset.modalHeadline ||
      trigger.dataset.popupTitle ||
      trigger.getAttribute("data-popup-title");
    if (explicit) {
      return explicit.trim();
    }

    // 2. Clean button text context
    const textSource =
      trigger.closest(
        "button, a, .cssbuttons-io-button, .brocd, .appli, [data-bs-toggle='modal']"
      ) || trigger;
    const cleanText = (textSource.innerText || textSource.textContent || "")
      .replace(/\s+/g, " ")
      .trim();
    const lower = cleanText.toLowerCase();

    // 3. Short standalone brochure & fees buttons
    if (lower === "brochure") {
      return "Download Brochure";
    }
    if (
      lower === "fees" ||
      lower === "fee" ||
      lower === "fees structure" ||
      lower === "fee structure"
    ) {
      return "Get Fee Structure";
    }

    // 4. If button has text context, use it directly
    if (cleanText) {
      return cleanText;
    }

    // 5. If icon-only button, check onclick action or aria-label
    const onclickAttr = trigger.getAttribute("onclick") || "";
    if (/setDownloadBrochure/i.test(onclickAttr)) {
      return "Download Brochure";
    }
    if (/setFeeStructure/i.test(onclickAttr)) {
      return "Get Fee Structure";
    }

    return trigger.getAttribute("aria-label") || "Admission Enquiry";
  }

  function observeModal(modal) {
    if (!modal || observedModals.has(modal)) return;
    observedModals.add(modal);

    // Save initial static heading
    getStaticHeading(modal);

    const observer = new MutationObserver(function () {
      const isHidden =
        modal.classList.contains("hidden") ||
        modal.style.display === "none" ||
        (!modal.classList.contains("show") && modal.classList.contains("modal")) ||
        (window.getComputedStyle && window.getComputedStyle(modal).display === "none");

      if (isHidden) {
        // Modal is completely closed and hidden -> safely reset heading without visible flicker
        resetToStaticHeading(modal);
      } else {
        // Modal opened -> if not opened by button (i.e. auto-popup), ensure static header
        if (!openedByButton) {
          resetToStaticHeading(modal);
        }
      }
    });

    observer.observe(modal, {
      attributes: true,
      attributeFilter: ["class", "style"]
    });
  }

  function init() {
    const modals = document.querySelectorAll(
      "#admission-modal, #popup-form, #exampleModal, #exampleModal1, [role='dialog'], .modal"
    );
    modals.forEach(observeModal);
  }

  // Intercept button click to set dynamic heading
  document.addEventListener(
    "click",
    function (event) {
      if (!(event.target instanceof Element)) {
        return;
      }

      const trigger = event.target.closest(
        ".open-modal-btn, .open-modal, [data-bs-toggle='modal'], [data-bs-target]"
      );
      if (!trigger) {
        return;
      }

      // Mark that this open is from an intentional button click
      openedByButton = true;
      if (resetButtonTimer) clearTimeout(resetButtonTimer);
      resetButtonTimer = setTimeout(function () {
        openedByButton = false;
      }, 700);

      // Identify the target modal
      let modal;
      if (trigger.matches(".open-modal")) {
        modal = document.getElementById("popup-form");
      } else if (trigger.hasAttribute("data-bs-target")) {
        const target = trigger.getAttribute("data-bs-target");
        if (target && target.startsWith("#")) {
          modal = document.getElementById(target.slice(1));
        }
      } else if (trigger.matches("[data-bs-toggle='modal']")) {
        const target = trigger.getAttribute("data-bs-target");
        if (target && target.startsWith("#")) {
          modal = document.getElementById(target.slice(1));
        } else {
          modal = document.querySelector("#exampleModal, #admission-modal");
        }
      } else {
        modal =
          document.getElementById("admission-modal") ||
          document.getElementById("exampleModal");
      }

      if (modal) {
        observeModal(modal);
        const heading = getHeadingEl(modal);
        if (heading) {
          // Save original static heading if not already saved
          if (!heading.dataset.staticHeading) {
            heading.dataset.staticHeading = heading.innerHTML.trim();
          }
          heading.textContent = getButtonHeading(trigger);
        }
      }
    },
    true
  );

  // When close button or backdrop is clicked, wait until the 300ms fade-out transition finishes
  // before resetting the heading, so the user NEVER sees the text jump while closing
  document.addEventListener(
    "click",
    function (event) {
      if (!(event.target instanceof Element)) return;

      const isClose = event.target.closest(
        "#close-modal-btn, #modal-backdrop, [data-bs-dismiss='modal'], .close-modal, .btn-close"
      );
      if (isClose) {
        setTimeout(function () {
          const modals = document.querySelectorAll(
            "#admission-modal, #popup-form, #exampleModal, #exampleModal1, [role='dialog'], .modal"
          );
          modals.forEach(resetToStaticHeading);
        }, 350);
      }
    },
    true
  );

  // Also delayed reset on Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setTimeout(function () {
        const modals = document.querySelectorAll(
          "#admission-modal, #popup-form, #exampleModal, #exampleModal1, [role='dialog'], .modal"
        );
        modals.forEach(resetToStaticHeading);
      }, 350);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

import { CLINIC_CONFIG } from "./data.js";

export function initBooking({ getEstimateSummary }) {
  const datesContainer = document.getElementById("booking-dates");
  const slotsContainer = document.getElementById("booking-slots");
  const summarySlotEl = document.getElementById("summary-slot");
  const form = document.getElementById("booking-form");
  const nameInput = document.getElementById("patient-name");
  const phoneInput = document.getElementById("patient-phone");
  const noteInput = document.getElementById("patient-note");
  const errorEl = document.getElementById("booking-error");
  const copyBtn = document.getElementById("copy-summary-btn");

  let selectedDate = null;
  let selectedSlot = null;

  function showError(message) {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  }

  function clearError() {
    if (!errorEl) return;
    errorEl.textContent = "";
    errorEl.classList.add("hidden");
  }

  function setPressed(container, selector, activeBtn) {
    container?.querySelectorAll(selector).forEach((btn) => {
      btn.setAttribute("aria-pressed", btn === activeBtn ? "true" : "false");
    });
  }

  function updateSlotSummary() {
    if (!summarySlotEl) return;

    if (selectedDate && selectedSlot) {
      summarySlotEl.textContent = `${selectedDate} • ${selectedSlot}`;
    } else if (selectedDate) {
      summarySlotEl.textContent = `${selectedDate} • Pick a time`;
    } else if (selectedSlot) {
      summarySlotEl.textContent = `Pick a day • ${selectedSlot}`;
    } else {
      summarySlotEl.textContent = "Select a day & time";
    }
  }

  function buildMessage() {
    const estimate = getEstimateSummary();
    const name = nameInput?.value.trim();
    const phone = phoneInput?.value.trim();
    const note = noteInput?.value.trim();

    const lines = [
      `Hi ${CLINIC_CONFIG.name}, I'd like to book an appointment.`,
      "",
    ];

    if (name) lines.push(`Name: ${name}`);
    if (phone) lines.push(`Phone: ${phone}`);

    const slotText =
      selectedDate && selectedSlot
        ? `${selectedDate} at ${selectedSlot}`
        : selectedDate || selectedSlot || "Not selected yet";
    lines.push(`Preferred Slot: ${slotText}`);

    lines.push(
      `Interested In: ${
        estimate.items.length > 0
          ? estimate.items.join(", ")
          : "General Consultation"
      }`,
    );

    if (estimate.count > 0) {
      lines.push(`Estimated Range: ${estimate.rangeText}`);
    }

    if (note) lines.push(`Note: ${note}`);

    lines.push("", "Please confirm if this slot is available.");
    return lines.join("\n");
  }

  datesContainer?.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-date-value]");
    if (!btn) return;

    selectedDate = btn.getAttribute("data-date-value");
    setPressed(datesContainer, "button[data-date-value]", btn);
    updateSlotSummary();
    clearError();
  });

  slotsContainer?.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-slot-value]");
    if (!btn) return;

    selectedSlot = btn.getAttribute("data-slot-value");
    setPressed(slotsContainer, "button[data-slot-value]", btn);
    updateSlotSummary();
    clearError();
  });

  [nameInput, phoneInput].forEach((input) => {
    input?.addEventListener("input", clearError);
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();

    const name = nameInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const digitsOnly = phone.replace(/\D/g, "");

    if (!selectedDate) {
      showError("Please pick a preferred day from step 2.");
      datesContainer?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (!selectedSlot) {
      showError("Please pick an available time slot from step 2.");
      slotsContainer?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (name.length < 2) {
      showError("Please enter your full name.");
      nameInput?.focus();
      return;
    }

    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      showError("Please enter a valid WhatsApp or mobile number.");
      phoneInput?.focus();
      return;
    }

    const message = buildMessage();
    const waUrl = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyBtn?.addEventListener("click", async () => {
    const text = buildMessage();
    const originalLabel = copyBtn.textContent;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      copyBtn.textContent = "Copied to clipboard!";
      setTimeout(() => {
        copyBtn.textContent = originalLabel;
      }, 2000);
    } catch {
      showError(
        "Could not copy automatically. Please try sending on WhatsApp instead.",
      );
    }
  });

  updateSlotSummary();
}

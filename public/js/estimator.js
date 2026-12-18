import { TREATMENTS, ESTIMATOR_ADDONS, formatCurrency } from "./data.js";

export function initEstimator() {
  const treatmentsContainer = document.getElementById(
    "estimator-treatments-list",
  );
  const addonsContainer = document.getElementById("estimator-addons-list");
  const clearBtn = document.getElementById("clear-estimate-btn");
  const totalEl = document.getElementById("estimate-total");
  const countEl = document.getElementById("estimate-count");
  const summaryTreatmentsEl = document.getElementById("summary-treatments");

  const treatmentMap = new Map(TREATMENTS.map((item) => [item.id, item]));
  const addonMap = new Map(ESTIMATOR_ADDONS.map((item) => [item.id, item]));

  const selectedTreatments = new Set();
  const selectedAddons = new Set();

  function getSummary() {
    let minTotal = 0;
    let maxTotal = 0;
    const items = [];

    selectedTreatments.forEach((id) => {
      const treatment = treatmentMap.get(id);
      if (!treatment) return;
      minTotal += treatment.minPrice;
      maxTotal += treatment.maxPrice;
      items.push(treatment.name);
    });

    selectedAddons.forEach((id) => {
      const addon = addonMap.get(id);
      if (!addon) return;
      minTotal += addon.price;
      maxTotal += addon.price;
      items.push(addon.label);
    });

    let rangeText = formatCurrency(0);
    if (minTotal > 0 || maxTotal > 0) {
      rangeText =
        minTotal === maxTotal
          ? formatCurrency(minTotal)
          : `${formatCurrency(minTotal)} – ${formatCurrency(maxTotal)}`;
    }

    return {
      minTotal,
      maxTotal,
      rangeText,
      items,
      count: items.length,
    };
  }

  function updateUI() {
    const summary = getSummary();

    if (totalEl) totalEl.textContent = summary.rangeText;
    if (countEl) countEl.textContent = `${summary.count} selected`;
    if (summaryTreatmentsEl) {
      summaryTreatmentsEl.textContent =
        summary.items.length > 0
          ? summary.items.join(", ")
          : "None selected yet";
    }
  }

  // Sync with any boxes already checked (e.g., browser restoring form state on refresh)
  function syncFromDom() {
    selectedTreatments.clear();
    selectedAddons.clear();

    treatmentsContainer
      ?.querySelectorAll('input[name="treatment"]:checked')
      .forEach((input) => selectedTreatments.add(input.value));

    addonsContainer
      ?.querySelectorAll('input[name="addon"]:checked')
      .forEach((input) => selectedAddons.add(input.value));

    updateUI();
  }

  function reset() {
    treatmentsContainer
      ?.querySelectorAll('input[name="treatment"]')
      .forEach((input) => {
        input.checked = false;
      });

    addonsContainer
      ?.querySelectorAll('input[name="addon"]')
      .forEach((input) => {
        input.checked = false;
      });

    syncFromDom();
  }

  treatmentsContainer?.addEventListener("change", (event) => {
    if (event.target.matches('input[name="treatment"]')) {
      syncFromDom();
    }
  });

  addonsContainer?.addEventListener("change", (event) => {
    if (event.target.matches('input[name="addon"]')) {
      syncFromDom();
    }
  });

  clearBtn?.addEventListener("click", reset);

  // Hook for "Select for Estimate →" buttons on the Treatment cards
  window.addEventListener("aura:select-treatment", (event) => {
    const treatmentId = event.detail?.treatmentId;
    if (!treatmentId || !treatmentsContainer) return;

    const input = treatmentsContainer.querySelector(
      `input[name="treatment"][value="${CSS.escape(treatmentId)}"]`,
    );
    if (!input) return;

    input.checked = true;
    syncFromDom();

    const card = input.closest("[data-treatment-card]");
    if (card) {
      card.classList.add("ring-2", "ring-brand", "ring-offset-1");
      setTimeout(() => {
        card.classList.remove("ring-2", "ring-brand", "ring-offset-1");
      }, 1200);
    }
  });

  syncFromDom();
  return { getSummary, reset };
}

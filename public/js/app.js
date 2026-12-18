import {
  CLINIC_CONFIG,
  TREATMENTS,
  ESTIMATOR_ADDONS,
  TIME_SLOTS,
  DOCTORS,
  REVIEWS,
  formatCurrency,
} from "./data.js";
import { initEstimator } from "./estimator.js";
import { initBooking } from "./booking.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getInitials(fullName) {
  return fullName
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function initClinicLinks() {
  const quickMessage = `Hi ${CLINIC_CONFIG.name}, I'd like to book a dental consultation. Could you share available slots?`;
  const waUrl = `https://wa.me/${CLINIC_CONFIG.whatsappNumber}?text=${encodeURIComponent(quickMessage)}`;

  document.querySelectorAll("[data-whatsapp-quick]").forEach((el) => {
    el.setAttribute("href", waUrl);
  });

  document.querySelectorAll("[data-clinic-phone]").forEach((el) => {
    el.setAttribute("href", `tel:${CLINIC_CONFIG.phoneHref}`);
    el.textContent = `Call ${CLINIC_CONFIG.phoneDisplay}`;
  });

  document.querySelectorAll("[data-clinic-map]").forEach((el) => {
    el.setAttribute("href", CLINIC_CONFIG.mapUrl);
  });

  const mappings = [
    ["[data-clinic-name]", CLINIC_CONFIG.name],
    ["[data-clinic-address]", CLINIC_CONFIG.address],
    ["[data-footer-address]", CLINIC_CONFIG.address],
    ["[data-clinic-hours]", CLINIC_CONFIG.hours],
    ["[data-clinic-hours-card]", CLINIC_CONFIG.hours],
    ["[data-footer-hours]", CLINIC_CONFIG.hours],
    ["[data-clinic-rating]", CLINIC_CONFIG.googleRating],
    ["[data-clinic-reviews]", CLINIC_CONFIG.reviewCount],
  ];

  mappings.forEach(([selector, text]) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = text;
  });
}

function renderTreatments() {
  const grid = document.getElementById("treatments-grid");
  if (!grid) return;

  grid.innerHTML = TREATMENTS.map((item) => {
    const badgeClasses = item.popular
      ? "bg-brand-soft text-brand border border-teal-200"
      : "bg-slate-100 text-slate-600";

    return `
      <article class="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
        <div>
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${badgeClasses}">
              ${escapeHtml(item.tag)}
            </span>
            <span class="text-xs font-medium text-slate-500">
              ⏱ ${escapeHtml(item.duration)}
            </span>
          </div>

          <h3 class="mt-4 text-lg font-bold text-ink">
            ${escapeHtml(item.name)}
          </h3>

          <p class="mt-2 text-sm leading-relaxed text-slate-600">
            ${escapeHtml(item.shortDesc)}
          </p>
        </div>

        <div class="mt-6 border-t border-slate-100 pt-4">
          <div class="flex items-baseline justify-between">
            <span class="text-xs font-medium text-slate-500">Estimated range</span>
            <span class="text-base font-extrabold text-ink">
              ${escapeHtml(formatCurrency(item.minPrice))} – ${escapeHtml(formatCurrency(item.maxPrice))}
            </span>
          </div>

          <button
            type="button"
            data-select-treatment="${escapeHtml(item.id)}"
            class="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-brand-soft/70 px-4 py-2.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Select for Estimate
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `;
  }).join("");

  grid.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-select-treatment]");
    if (!btn) return;

    const treatmentId = btn.getAttribute("data-select-treatment");
    document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });

    window.dispatchEvent(
      new CustomEvent("aura:select-treatment", { detail: { treatmentId } }),
    );
  });
}

function renderEstimatorControls() {
  const treatmentsContainer = document.getElementById(
    "estimator-treatments-list",
  );
  if (treatmentsContainer) {
    treatmentsContainer.innerHTML = TREATMENTS.map(
      (item) => `
        <label
          data-treatment-card="${escapeHtml(item.id)}"
          class="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 transition hover:border-brand/50 has-[:checked]:border-brand has-[:checked]:bg-brand-soft/50"
        >
          <input
            type="checkbox"
            name="treatment"
            value="${escapeHtml(item.id)}"
            class="mt-0.5 h-4 w-4 rounded border-slate-300 accent-teal-700"
          />
          <div class="min-w-0 flex-1">
            <span class="block text-sm font-bold text-ink">${escapeHtml(item.name)}</span>
            <span class="mt-0.5 block text-xs font-medium text-slate-500">
              ${escapeHtml(formatCurrency(item.minPrice))} – ${escapeHtml(formatCurrency(item.maxPrice))}
            </span>
          </div>
        </label>
      `,
    ).join("");
  }

  const addonsContainer = document.getElementById("estimator-addons-list");
  if (addonsContainer) {
    addonsContainer.innerHTML = ESTIMATOR_ADDONS.map(
      (addon) => `
        <label class="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-3 transition hover:border-brand/40 has-[:checked]:border-brand has-[:checked]:bg-brand-soft/50">
          <span class="flex items-center gap-2.5">
            <input
              type="checkbox"
              name="addon"
              value="${escapeHtml(addon.id)}"
              class="h-4 w-4 rounded border-slate-300 accent-teal-700"
            />
            <span class="text-xs font-semibold text-ink">${escapeHtml(addon.label)}</span>
          </span>
          <span class="shrink-0 text-xs font-bold text-brand">+${escapeHtml(formatCurrency(addon.price))}</span>
        </label>
      `,
    ).join("");
  }
}

function renderBookingPickerShell() {
  const datesContainer = document.getElementById("booking-dates");
  if (datesContainer) {
    const days = [];
    const cursor = new Date();
    const dayFmt = new Intl.DateTimeFormat("en-IN", { weekday: "short" });
    const dateFmt = new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
    });

    while (days.length < 6) {
      if (cursor.getDay() !== 0) {
        const iso = cursor.toISOString().slice(0, 10);
        const isToday = days.length === 0 && new Date().getDay() !== 0;
        const labelTop = isToday ? "Today" : dayFmt.format(cursor);
        const labelBottom = dateFmt.format(cursor);
        days.push({
          iso,
          labelTop,
          labelBottom,
          fullLabel: `${labelTop}, ${labelBottom}`,
        });
      }
      cursor.setDate(cursor.getDate() + 1);
    }

    datesContainer.innerHTML = days
      .map(
        (d) => `
          <button
            type="button"
            data-date-value="${escapeHtml(d.fullLabel)}"
            data-date-iso="${escapeHtml(d.iso)}"
            aria-pressed="false"
            class="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white px-2 py-2.5 text-center transition hover:border-brand/50 aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
          >
            <span class="text-[11px] font-semibold opacity-80">${escapeHtml(d.labelTop)}</span>
            <span class="mt-0.5 text-xs font-extrabold">${escapeHtml(d.labelBottom)}</span>
          </button>
        `,
      )
      .join("");
  }

  const slotsContainer = document.getElementById("booking-slots");
  if (slotsContainer) {
    const periods = [
      ["Morning", TIME_SLOTS.morning],
      ["Afternoon", TIME_SLOTS.afternoon],
      ["Evening", TIME_SLOTS.evening],
    ];

    slotsContainer.innerHTML = periods
      .map(
        ([periodLabel, slots]) => `
          <div>
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400">${escapeHtml(periodLabel)}</p>
            <div class="mt-2 grid grid-cols-3 gap-2">
              ${slots
                .map(
                  (slot) => `
                    <button
                      type="button"
                      data-slot-value="${escapeHtml(slot)}"
                      aria-pressed="false"
                      class="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-ink transition hover:border-brand/50 aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
                    >
                      ${escapeHtml(slot)}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
        `,
      )
      .join("");
  }
}

function renderDoctors() {
  const grid = document.getElementById("doctors-grid");
  if (!grid) return;

  grid.innerHTML = DOCTORS.map((doc) => {
    const initials = getInitials(doc.name);
    const badges = doc.highlights
      .map(
        (tag) => `
          <span class="inline-flex items-center rounded-lg bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
            ✓ ${escapeHtml(tag)}
          </span>
        `,
      )
      .join("");

    return `
      <article class="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div>
          <div class="flex items-start gap-4">
            <div
              class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-teal-600 text-lg font-extrabold text-white shadow-xs"
              aria-hidden="true"
            >
              ${escapeHtml(initials)}
            </div>
            <div>
              <h3 class="text-xl font-extrabold text-ink">${escapeHtml(doc.name)}</h3>
              <p class="text-sm font-semibold text-brand">${escapeHtml(doc.role)}</p>
              <p class="mt-1 text-xs font-medium text-slate-500">${escapeHtml(doc.credentials)}</p>
            </div>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-slate-600">
            ${escapeHtml(doc.bio)}
          </p>
        </div>

        <div class="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          ${badges}
        </div>
      </article>
    `;
  }).join("");
}

function renderReviews() {
  const grid = document.getElementById("reviews-grid");
  if (!grid) return;

  grid.innerHTML = REVIEWS.map((review) => {
    const stars = "★".repeat(review.rating);
    const initials = getInitials(review.name);

    return `
      <article class="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-sm tracking-wide text-amber-500" aria-label="${review.rating} out of 5 stars">
              ${stars}
            </span>
            <span class="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
              ${escapeHtml(review.treatment)}
            </span>
          </div>

          <p class="mt-4 text-sm leading-relaxed text-slate-700">
            “${escapeHtml(review.quote)}”
          </p>
        </div>

        <div class="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand"
            aria-hidden="true"
          >
            ${escapeHtml(initials)}
          </span>
          <div>
            <p class="text-sm font-bold text-ink">${escapeHtml(review.name)}</p>
            <p class="text-xs text-slate-500">Verified Google Review</p>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");

  if (!toggleBtn || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    mobileMenu.classList.toggle("hidden", !isOpen);
    iconOpen?.classList.toggle("hidden", isOpen);
    iconClose?.classList.toggle("hidden", !isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!currentlyOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggleBtn.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

function initHeroImageFallback() {
  const heroImg = document.getElementById("hero-photo");
  const fallback = document.getElementById("hero-photo-fallback");
  if (!heroImg || !fallback) return;

  const showFallback = () => {
    heroImg.classList.add("hidden");
    fallback.classList.remove("hidden");
    fallback.classList.add("flex");
  };

  heroImg.addEventListener("error", showFallback);
  if (heroImg.complete && heroImg.naturalWidth === 0) {
    showFallback();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initClinicLinks();
  renderTreatments();
  renderEstimatorControls();
  renderBookingPickerShell();
  const estimator = initEstimator();
  initBooking({ getEstimateSummary: estimator.getSummary });
  renderDoctors();
  renderReviews();
  initMobileMenu();
  initHeroImageFallback();
});

import { checkHealth, enrichDrugs, fetchDrug } from "./api.js";

const form = document.getElementById("enrich-form");
const input = document.getElementById("drugbank-ids");
const status = document.getElementById("form-status");
const resultsTable = document.getElementById("results-table");
const resultsCount = document.getElementById("results-count");
const resetButton = document.getElementById("reset-button");
const healthStatus = document.getElementById("health-status");

const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

let latestResults = [];

function setStatus(message, isError = false) {
  status.textContent = message;
  status.style.color = isError ? "#a33a2c" : "#0b3944";
}

function setResultsCount(count) {
  resultsCount.textContent =
    count > 0 ? `${count} result${count > 1 ? "s" : ""}` : "No results";
}

function parseNames(value) {
  return value
    .split(/[\s,]+/)
    .map((id) => id.trim())
    .filter(Boolean);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderBadges(item) {
  const badges = [
    {
      label: `Reimbursement: ${item.reimbursement_readiness?.reimbursement_ready ?? "Unclear"}`,
      tone:
        item.reimbursement_readiness?.reimbursement_ready === "Yes"
          ? "good"
          : "bad",
    },
    {
      label: `Admin burden: ${item.administrative_burden?.admin_friction_level ?? "Unclear"}`,
      tone: "warn",
    },
    {
      label: `Public access: ${item.government_scheme_eligibility?.public_access_feasibility ?? "Unclear"}`,
      tone:
        item.government_scheme_eligibility?.public_access_feasibility === "High"
          ? "good"
          : item.government_scheme_eligibility?.public_access_feasibility ===
              "Medium"
            ? "warn"
            : "bad",
    },
    {
      label: `Affordability: ${item.price_affordability?.affordability_level ?? "Unclear"}`,
      tone:
        item.price_affordability?.affordability_level === "High"
          ? "good"
          : item.price_affordability?.affordability_level === "Medium"
            ? "warn"
            : "bad",
    },
  ];

  return badges
    .map(
      (badge) =>
        `<span class="badge badge--${badge.tone}">${escapeHtml(badge.label)}</span>`,
    )
    .join("");
}

function renderResults(data) {
  if (!data.length) {
    resultsTable.innerHTML =
      '<p class="notice">No results yet. Submit drug names to view administrative insights.</p>';
    return;
  }

  const cards = data
    .map((item) => {
      const displayName = item.drug_name || item.input_name || "Unknown drug";
      const summary =
        item.executive_summary?.admin_summary_text ||
        item.reimbursement_readiness?.reimbursement_summary ||
        "No summary available.";

      return `
        <article class="result-card">
          <div class="result-card__header">
            <div>
              <h3>${escapeHtml(displayName)}</h3>
              <p class="muted">Administrative intelligence overview</p>
            </div>
            <button class="secondary" data-detail="${escapeHtml(item.input_name || displayName)}">View brief</button>
          </div>
          <div class="badge-row">${renderBadges(item)}</div>
          <p class="result-summary">${escapeHtml(summary)}</p>
        </article>
      `;
    })
    .join("");

  resultsTable.innerHTML = `<div class="card-grid">${cards}</div>`;

  resultsTable.querySelectorAll("button[data-detail]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.detail));
  });
}

function renderSection(title, bodyHtml) {
  return `
    <section class="detail-section">
      <h4>${escapeHtml(title)}</h4>
      ${bodyHtml}
    </section>
  `;
}

function renderKeyValues(rows) {
  return rows
    .map(
      ([label, value]) => `
        <div class="detail-row">
          <div class="detail-label">${escapeHtml(label)}</div>
          <div>${escapeHtml(value ?? "Unclear")}</div>
        </div>
      `,
    )
    .join("");
}

function renderList(items) {
  if (!items || !items.length) {
    return '<p class="muted">None indicated.</p>';
  }

  return `
    <ul class="list">
      ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function renderParagraphs(text) {
  if (!text) {
    return '<p class="muted">Summary unavailable.</p>';
  }
  return text
    .split(/\n\n+/)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join("");
}

function openModal(drugName) {
  modal.setAttribute("aria-hidden", "false");
  modalBody.innerHTML = '<p class="notice">Loading details...</p>';

  fetchDrug(drugName)
    .then((data) => {
      const overview = data.administrative_access_overview || {};
      const reimbursement = data.reimbursement_readiness || {};
      const schemes = data.government_scheme_eligibility || {};
      const regulatory = data.regulatory_restrictions || {};
      const burden = data.administrative_burden || {};
      const affordability = data.price_affordability || {};
      const executive = data.executive_summary || {};

      const sections = [
        renderSection(
          "Administrative Access Overview",
          `<div class="detail-grid">${renderKeyValues([
            ["Market presence", overview.market_presence],
            ["Approval body", overview.approval_body],
            ["Price positioning", overview.price_positioning],
            ["Key insight", overview.key_insight],
          ])}</div>`,
        ),
        renderSection(
          "Reimbursement Readiness",
          `<div class="detail-grid">${renderKeyValues([
            ["Reimbursement ready", reimbursement.reimbursement_ready],
            ["Summary", reimbursement.reimbursement_summary],
          ])}</div>
          <div class="detail-sublist">
            <p class="muted">Blockers</p>
            ${renderList(reimbursement.reimbursement_blockers)}
          </div>`,
        ),
        renderSection(
          "Government Scheme Eligibility",
          `<div class="detail-grid">${renderKeyValues([
            ["Public access feasibility", schemes.public_access_feasibility],
            ["Summary", schemes.scheme_summary],
          ])}</div>
          <div class="detail-sublist">
            <p class="muted">Applicable schemes</p>
            ${renderList(schemes.applicable_schemes)}
          </div>`,
        ),
        renderSection(
          "Regulatory Restrictions",
          `<div class="detail-grid">${renderKeyValues([
            ["Who can prescribe", regulatory.who_can_prescribe],
            [
              "Special authorization required",
              regulatory.special_authorization_required,
            ],
            ["Compliance note", regulatory.compliance_risk_note],
          ])}</div>`,
        ),
        renderSection(
          "Administrative Burden",
          `<div class="detail-grid">${renderKeyValues([
            ["Admin friction level", burden.admin_friction_level],
            ["Reason", burden.admin_friction_reason],
          ])}</div>`,
        ),
        renderSection(
          "Price and Affordability",
          `<div class="detail-grid">${renderKeyValues([
            ["Affordability level", affordability.affordability_level],
            ["Price control status", affordability.price_control_status],
            ["Summary", affordability.affordability_summary],
          ])}</div>`,
        ),
        renderSection(
          "Executive Summary",
          renderParagraphs(executive.admin_summary_text),
        ),
      ];

      const advanced = `
        <div class="advanced-toggle">
          <button class="secondary" type="button" id="advanced-toggle">Show advanced</button>
          <div id="advanced-panel" class="advanced-panel is-hidden">
            <div class="detail-grid">${renderKeyValues([
              ["DrugBank ID", data.drugbank_id],
            ])}</div>
          </div>
        </div>
      `;

      modalBody.innerHTML = `<div class="detail-stack">${sections.join("")}${advanced}</div>`;

      const toggle = document.getElementById("advanced-toggle");
      const panel = document.getElementById("advanced-panel");
      if (toggle && panel) {
        toggle.addEventListener("click", () => {
          const isHidden = panel.classList.contains("is-hidden");
          panel.classList.toggle("is-hidden", !isHidden);
          toggle.textContent = isHidden ? "Hide advanced" : "Show advanced";
        });
      }
    })
    .catch((error) => {
      modalBody.innerHTML = `<p class=\"notice\">${error.message}</p>`;
    });
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
}

modal.addEventListener("click", (event) => {
  if (event.target && event.target.dataset.close) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
    closeModal();
  }
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const ids = parseNames(input.value);

  if (!ids.length) {
    setStatus("Please enter at least one drug name.", true);
    return;
  }

  setStatus("Enriching drug names...");
  form.querySelector('button[type="submit"]').disabled = true;

  try {
    const response = await enrichDrugs(ids);
    latestResults = response.data || [];
    renderResults(latestResults);
    setResultsCount(latestResults.length);
    setStatus("Enrichment complete.");
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    form.querySelector('button[type="submit"]').disabled = false;
  }
});

resetButton.addEventListener("click", () => {
  input.value = "";
  latestResults = [];
  renderResults([]);
  setResultsCount(0);
  setStatus("");
});

async function initHealth() {
  try {
    const response = await checkHealth();
    const statusText = response.status === "ok" ? "Online" : "Degraded";
    healthStatus.innerHTML = `<span class=\"status\"><span class=\"status-dot\"></span>${statusText}</span>`;
  } catch (error) {
    healthStatus.textContent = "Unavailable";
  }
}

renderResults([]);
setResultsCount(0);
initHealth();

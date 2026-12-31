const CATEGORY_MODIFIERS = {
  reaction: "summary-item--reaction",
  memory: "summary-item--memory",
  verbal: "summary-item--verbal",
  visual: "summary-item--visual",
};

function createSummaryItem({ category, score, icon }) {
  const item = document.createElement("li");
  const modifier = CATEGORY_MODIFIERS[category.toLowerCase()];
  item.className = modifier ? `summary-item ${modifier}` : "summary-item";

  const categoryGroup = document.createElement("div");
  categoryGroup.className = "summary-category";

  const img = document.createElement("img");
  img.className = "summary-icon";
  img.src = icon;
  img.alt = "";
  img.width = 20;
  img.height = 20;
  img.setAttribute("aria-hidden", "true");

  const label = document.createElement("span");
  label.textContent = category;

  categoryGroup.append(img, label);

  const scoreGroup = document.createElement("p");
  scoreGroup.className = "summary-score";

  const value = document.createElement("span");
  value.textContent = String(score);

  const separator = document.createElement("span");
  separator.className = "summary-score-max";
  separator.textContent = "/ 100";

  scoreGroup.append(value, separator);

  item.append(categoryGroup, scoreGroup);
  return item;
}

function updateTotalScore(items) {
  const totalScoreEl = document.getElementById("total-score");
  const badgeEl = document.querySelector(".score-badge");
  if (!totalScoreEl || items.length === 0) return;

  const average = Math.round(
    items.reduce((sum, entry) => sum + Number(entry.score), 0) / items.length
  );

  totalScoreEl.textContent = String(average);
  if (badgeEl) {
    badgeEl.setAttribute("aria-label", `Score ${average} out of 100`);
  }
}

function renderError(container) {
  const errorEl = document.createElement("li");
  errorEl.className = "summary-error";
  errorEl.textContent =
    "Unable to load summary data. Please serve this page over HTTP (for example, Live Server).";
  container.replaceChildren(errorEl);
}

async function loadSummary() {
  const listEl = document.getElementById("summary-list");
  if (!listEl) return;

  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: failed to fetch data.json`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Invalid data format in data.json");
    }

    const fragment = document.createDocumentFragment();
    data.forEach((entry) => {
      fragment.append(createSummaryItem(entry));
    });

    listEl.replaceChildren(fragment);
    updateTotalScore(data);
  } catch (error) {
    console.error("Failed to load results summary:", error);
    renderError(listEl);
  }
}

document.addEventListener("DOMContentLoaded", loadSummary);

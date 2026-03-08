export function renderDatasetSelector(selectEl, datasets, activeId) {
  selectEl.replaceChildren();
  datasets.forEach((dataset) => {
    const option = document.createElement("option");
    option.value = dataset.id;
    option.selected = dataset.id === activeId;
    option.textContent = dataset.label;
    selectEl.appendChild(option);
  });
}

export function renderDatasetMeta(dataset, descriptionEl, sourceEl) {
  descriptionEl.textContent = dataset.description;

  const provenance = dataset.provenance || {};
  const fallbackLabel = provenance.fallbackUsed ? "Fallback sample records included." : "No fallback sample records used.";
  sourceEl.textContent =
    `Source note: ${provenance.sourceStatus || "Unknown status"}. ${fallbackLabel} ${provenance.notes || ""}`;
}

export function renderSummary(summaryEl, summaryText) {
  summaryEl.textContent = summaryText;
}

export function renderInsightCards(containerEl, cards) {
  containerEl.replaceChildren();
  cards.forEach((card) => {
    const article = document.createElement("article");
    article.className = "insight-card";

    const title = document.createElement("h3");
    title.textContent = card.title;

    const evidence = document.createElement("p");
    evidence.className = "evidence";
    evidence.textContent = card.evidence;

    const implication = document.createElement("p");
    implication.textContent = card.implication;

    article.append(title, evidence, implication);
    containerEl.appendChild(article);
  });
}

export function renderWhy(whyEl, text) {
  whyEl.textContent = text;
}

export function renderAskResponse(responseEl, qaResult) {
  responseEl.replaceChildren();

  const answer = document.createElement("p");
  if (!qaResult.supported) {
    answer.className = "fallback";
  }
  answer.textContent = qaResult.answer;
  responseEl.appendChild(answer);

  const evidenceList = document.createElement("ul");
  (qaResult.evidence || []).forEach((line) => {
    const item = document.createElement("li");
    item.textContent = line;
    evidenceList.appendChild(item);
  });
  responseEl.appendChild(evidenceList);
}

export function renderMessageCard(containerEl, titleText, evidenceText, bodyText) {
  containerEl.replaceChildren();

  const article = document.createElement("article");
  article.className = "insight-card";

  const title = document.createElement("h3");
  title.textContent = titleText;

  const evidence = document.createElement("p");
  evidence.className = "evidence";
  evidence.textContent = evidenceText;

  const body = document.createElement("p");
  body.textContent = bodyText;

  article.append(title, evidence, body);
  containerEl.appendChild(article);
}

export function renderAskMessage(responseEl, message, isFallback = false) {
  responseEl.replaceChildren();
  const paragraph = document.createElement("p");
  if (isFallback) {
    paragraph.className = "fallback";
  }
  paragraph.textContent = message;
  responseEl.appendChild(paragraph);
}

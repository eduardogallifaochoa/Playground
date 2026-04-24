import { getAvailableDatasets, loadDataset } from "./src/dataAdapter.js";
import { generateInsights } from "./src/insightEngine.js";
import { answerQuestion } from "./src/qaEngine.js";
import {
  renderAskMessage,
  renderAskResponse,
  renderDatasetMeta,
  renderDatasetSelector,
  renderInsightCards,
  renderMessageCard,
  renderSummary,
  renderWhy
} from "./src/ui.js";

const state = {
  selectedDatasetId: "service_requests_311",
  dataset: null,
  insights: null,
  latestRequestId: 0
};

const elements = {
  appShell: document.getElementById("appShell"),
  datasetSelector: document.getElementById("datasetSelector"),
  datasetDescription: document.getElementById("datasetDescription"),
  sourceNote: document.getElementById("sourceNote"),
  summaryText: document.getElementById("summaryText"),
  insightCards: document.getElementById("insightCards"),
  whyText: document.getElementById("whyText"),
  askForm: document.getElementById("askForm"),
  askInput: document.getElementById("askInput"),
  askResponse: document.getElementById("askResponse"),
  promptRow: document.getElementById("promptRow")
};

function setBusy(isBusy) {
  elements.appShell.setAttribute("aria-busy", isBusy ? "true" : "false");
}

function setControlsEnabled(isEnabled) {
  elements.datasetSelector.disabled = !isEnabled;
  setAskEnabled(isEnabled);
}

function setAskEnabled(isEnabled) {
  elements.askInput.disabled = !isEnabled;

  const askButton = elements.askForm.querySelector("button[type='submit']");
  if (askButton) {
    askButton.disabled = !isEnabled;
  }

  const promptButtons = elements.promptRow.querySelectorAll("button[data-question]");
  promptButtons.forEach((button) => {
    button.disabled = !isEnabled;
  });
}

function renderAll() {
  renderDatasetMeta(state.dataset, elements.datasetDescription, elements.sourceNote);
  renderSummary(elements.summaryText, state.insights.summary);
  renderInsightCards(elements.insightCards, state.insights.insightCards);
  renderWhy(elements.whyText, state.insights.whyItMatters);
}

function setLoadingState() {
  setBusy(true);
  setControlsEnabled(false);
  elements.summaryText.textContent = "Loading this dataset...";
  renderMessageCard(
    elements.insightCards,
    "Loading insights",
    "Reading local city service records.",
    "Insight cards will appear in a moment."
  );
  elements.whyText.textContent = "Preparing context so this data is easy to understand.";
  renderAskMessage(elements.askResponse, "Ask Montgomery will be available once loading finishes.");
}

function setEmptyDataState() {
  setBusy(false);
  elements.datasetSelector.disabled = false;
  setAskEnabled(false);
  elements.summaryText.textContent = "This dataset has no records to summarize right now.";
  renderMessageCard(
    elements.insightCards,
    "No records available",
    "No usable records were found in this file.",
    "Try the other dataset for now."
  );
  elements.whyText.textContent =
    "Showing empty states clearly helps avoid misleading conclusions.";
  renderAskMessage(
    elements.askResponse,
    "This dataset is currently empty, so Ask Montgomery is disabled. Switch datasets to continue.",
    true
  );
}

function setErrorState(message) {
  setBusy(false);
  setControlsEnabled(true);
  state.dataset = null;
  state.insights = null;
  elements.summaryText.textContent = "Unable to load this dataset.";
  renderMessageCard(
    elements.insightCards,
    "Dataset unavailable",
    "This file could not be read correctly.",
    "Please retry or switch to the other dataset."
  );
  elements.whyText.textContent = "Reliable civic insight starts with reliable data loading.";
  renderAskMessage(elements.askResponse, message, true);
}

async function refreshDashboard(datasetId) {
  state.latestRequestId += 1;
  const requestId = state.latestRequestId;
  setLoadingState();

  try {
    const dataset = await loadDataset(datasetId);
    const insights = generateInsights(dataset);
    if (requestId !== state.latestRequestId) return;

    state.selectedDatasetId = datasetId;
    state.dataset = dataset;
    state.insights = insights;

    if (!Array.isArray(dataset.records) || dataset.records.length === 0) {
      setEmptyDataState();
      return;
    }

    setBusy(false);
    setControlsEnabled(true);
    renderAll();
    renderAskMessage(elements.askResponse, "Ask a question below or use one of the quick prompts.");
  } catch (error) {
    if (requestId !== state.latestRequestId) return;
    setErrorState(error.message);
  }
}

function wireEvents() {
  elements.datasetSelector.addEventListener("change", (event) => {
    refreshDashboard(event.target.value);
  });

  elements.askForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = elements.askInput.value;
    const result = answerQuestion(question, state.dataset, state.insights);
    renderAskResponse(elements.askResponse, result);
  });

  elements.promptRow.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (!target.matches("button[data-question]")) return;

    const question = target.getAttribute("data-question") || "";
    elements.askInput.value = question;
    const result = answerQuestion(question, state.dataset, state.insights);
    renderAskResponse(elements.askResponse, result);
  });
}

async function init() {
  const datasets = getAvailableDatasets();
  renderDatasetSelector(elements.datasetSelector, datasets, state.selectedDatasetId);
  wireEvents();
  await refreshDashboard(state.selectedDatasetId);
}

init();

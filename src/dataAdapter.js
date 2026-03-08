const DATASET_PATHS = {
  service_requests_311: "./data/service-requests-311.json",
  sanitation_operations: "./data/sanitation-operations.json"
};

function safeNumber(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function percent(part, whole) {
  if (!whole) return 0;
  return (part / whole) * 100;
}

function summarize311(records) {
  const latest = records[records.length - 1] || {};
  const previous = records[records.length - 2] || latest;

  const totalRequests = records.reduce((sum, row) => sum + safeNumber(row.total_requests), 0);
  const closedRequests = records.reduce((sum, row) => sum + safeNumber(row.closed_requests), 0);
  const openRequests = Math.max(totalRequests - closedRequests, 0);
  const avgResolutionDays =
    records.reduce((sum, row) => sum + safeNumber(row.avg_resolution_days), 0) / Math.max(records.length, 1);
  const closeRate = percent(closedRequests, totalRequests);
  const requestTrendDelta = safeNumber(latest.total_requests) - safeNumber(previous.total_requests);

  return {
    totalRequests,
    closedRequests,
    openRequests,
    closeRate,
    avgResolutionDays,
    highPriorityRequests: safeNumber(latest.high_priority_requests),
    topIssueType: latest.top_issue_type || "Unavailable",
    oldestOpenRequestDays: safeNumber(latest.oldest_open_request_days),
    requestTrendDelta
  };
}

function summarizeSanitation(records) {
  const latest = records[records.length - 1] || {};
  const previous = records[records.length - 2] || latest;

  const routesScheduled = records.reduce((sum, row) => sum + safeNumber(row.routes_scheduled), 0);
  const routesCompleted = records.reduce((sum, row) => sum + safeNumber(row.routes_completed), 0);
  const completionRate = percent(routesCompleted, routesScheduled);
  const missedPickups = records.reduce((sum, row) => sum + safeNumber(row.missed_pickups), 0);
  const complaints = records.reduce((sum, row) => sum + safeNumber(row.resident_complaints), 0);
  const avgDelayHours =
    records.reduce((sum, row) => sum + safeNumber(row.avg_route_delay_hours), 0) / Math.max(records.length, 1);
  const delayTrendDelta = safeNumber(latest.avg_route_delay_hours) - safeNumber(previous.avg_route_delay_hours);

  return {
    routesScheduled,
    routesCompleted,
    completionRate,
    missedPickups,
    complaints,
    avgDelayHours,
    mostAffectedService: latest.most_affected_service || "Unavailable",
    delayTrendDelta
  };
}

function normalizeDataset(raw) {
  const records = Array.isArray(raw.records) ? raw.records : [];
  const base = {
    id: raw.id || "unknown_dataset",
    title: raw.title || "Untitled dataset",
    category: raw.category || "City Services",
    description: raw.description || "No description provided.",
    period: raw.period || "Unspecified period",
    provenance: raw.provenance || {
      derivedFrom: "Unknown",
      sourceStatus: "Unknown",
      fallbackUsed: true,
      notes: "No source details provided."
    },
    records
  };

  if (base.id === "service_requests_311") {
    return {
      ...base,
      metrics: summarize311(records)
    };
  }

  if (base.id === "sanitation_operations") {
    return {
      ...base,
      metrics: summarizeSanitation(records)
    };
  }

  return {
    ...base,
    metrics: {}
  };
}

export async function loadDataset(datasetId) {
  const path = DATASET_PATHS[datasetId];
  if (!path) {
    throw new Error(`Unsupported dataset id: ${datasetId}`);
  }

  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load dataset: ${datasetId}`);
  }

  const raw = await response.json();
  return normalizeDataset(raw);
}

export function getAvailableDatasets() {
  return [
    { id: "service_requests_311", label: "311 Service Requests" },
    { id: "sanitation_operations", label: "Sanitation Operations" }
  ];
}

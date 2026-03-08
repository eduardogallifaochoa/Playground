function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}

function formatNumber(value) {
  return Intl.NumberFormat("en-US").format(Math.round(value));
}

function build311Insights(metrics, period) {
  const summary =
    `During ${period}, Montgomery logged ${formatNumber(metrics.totalRequests)} total 311 requests. ` +
    `${formatPercent(metrics.closeRate)} were closed, while average resolution time was ${metrics.avgResolutionDays.toFixed(1)} days.`;

  const trendDirection = metrics.requestTrendDelta > 0 ? "increased" : metrics.requestTrendDelta < 0 ? "decreased" : "stayed flat";
  const deltaAbs = Math.abs(metrics.requestTrendDelta);

  return {
    summary,
    insightCards: [
      {
        title: "Service demand signal",
        evidence: `${formatNumber(metrics.totalRequests)} requests in period; month-over-month volume ${trendDirection} by ${formatNumber(deltaAbs)}.`,
        implication: "Request volume pressure remains visible and should be tracked week to week."
      },
      {
        title: "Response throughput",
        evidence: `${formatPercent(metrics.closeRate)} closure rate with ${formatNumber(metrics.openRequests)} requests still open.`,
        implication: "Backlog management can improve citizen confidence when issue resolution is delayed."
      },
      {
        title: "Priority issue focus",
        evidence: `Top issue type: ${metrics.topIssueType}; oldest open request is ${formatNumber(metrics.oldestOpenRequestDays)} days.`,
        implication: "Targeted action on recurring issue types can reduce long-tail unresolved cases."
      }
    ],
    whyItMatters:
      "When city services are easier to understand, residents can set clearer expectations and city teams can communicate where response capacity is tight."
  };
}

function buildSanitationInsights(metrics, period) {
  const summary =
    `During ${period}, sanitation teams completed ${formatNumber(metrics.routesCompleted)} of ${formatNumber(metrics.routesScheduled)} scheduled routes. ` +
    `Average route delay was ${metrics.avgDelayHours.toFixed(1)} hours.`;

  const delayDirection = metrics.delayTrendDelta > 0 ? "increased" : metrics.delayTrendDelta < 0 ? "decreased" : "was unchanged";
  const delayAbs = Math.abs(metrics.delayTrendDelta);

  return {
    summary,
    insightCards: [
      {
        title: "Operations completion",
        evidence: `${formatPercent(metrics.completionRate)} route completion across the selected period.`,
        implication: "Even small completion gaps can drive service inconsistency for households."
      },
      {
        title: "Missed pickup pressure",
        evidence: `${formatNumber(metrics.missedPickups)} missed pickups and ${formatNumber(metrics.complaints)} resident complaints.`,
        implication: "Reducing missed pickups is likely the fastest way to lower resident frustration."
      },
      {
        title: "Delay trend",
        evidence: `Average route delay ${delayDirection} by ${delayAbs.toFixed(1)} hours; most affected service: ${metrics.mostAffectedService}.`,
        implication: "Route-level adjustments should prioritize services showing repeated delays."
      }
    ],
    whyItMatters:
      "Sanitation reliability affects trust in local government because it is one of the most visible and frequent city services residents experience."
  };
}

export function generateInsights(normalizedData) {
  if (!normalizedData || !normalizedData.id || !normalizedData.metrics) {
    return {
      summary: "Dataset details are not available.",
      insightCards: [
        { title: "Data unavailable", evidence: "No usable metrics found.", implication: "Load a supported dataset." },
        { title: "Data unavailable", evidence: "No usable metrics found.", implication: "Load a supported dataset." },
        { title: "Data unavailable", evidence: "No usable metrics found.", implication: "Load a supported dataset." }
      ],
      whyItMatters: "Clear data access helps residents and city staff align on facts."
    };
  }

  if (normalizedData.id === "service_requests_311") {
    return build311Insights(normalizedData.metrics, normalizedData.period);
  }

  if (normalizedData.id === "sanitation_operations") {
    return buildSanitationInsights(normalizedData.metrics, normalizedData.period);
  }

  return {
    summary: "No insight template is configured for this dataset.",
    insightCards: [
      { title: "Unsupported dataset", evidence: "No deterministic rule found.", implication: "Use one of the two core datasets." },
      { title: "Unsupported dataset", evidence: "No deterministic rule found.", implication: "Use one of the two core datasets." },
      { title: "Unsupported dataset", evidence: "No deterministic rule found.", implication: "Use one of the two core datasets." }
    ],
    whyItMatters: "A focused MVP keeps insights consistent and understandable."
  };
}

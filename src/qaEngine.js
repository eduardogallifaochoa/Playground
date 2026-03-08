function formatPercent(value) {
  return `${value.toFixed(1)}%`;
}

function formatNumber(value) {
  return Intl.NumberFormat("en-US").format(Math.round(value));
}

function detectIntent(question) {
  const q = question.toLowerCase();

  if (q.includes("main concern") || q.includes("main issue") || q.includes("problem")) return "main_concerns";
  if (q.includes("delay") || q.includes("slow") || q.includes("late")) return "service_delays";
  if (q.includes("improve") || q.includes("worse") || q.includes("trend") || q.includes("change")) return "improved_or_worsened";
  if (q.includes("focus") || q.includes("priorit") || q.includes("leader") || q.includes("next")) return "leader_focus";

  return "unsupported";
}

function answerFor311(intent, data, insightOutput) {
  const m = data.metrics;
  if (intent === "main_concerns") {
    return {
      supported: true,
      answer: `The biggest concern is service backlog pressure: ${formatNumber(m.openRequests)} requests remain open, and ${m.topIssueType} is the top recurring issue.`,
      evidence: [
        `${formatPercent(m.closeRate)} closure rate`,
        `${m.avgResolutionDays.toFixed(1)} average resolution days`,
        `${formatNumber(m.oldestOpenRequestDays)} days for the oldest open request`
      ]
    };
  }
  if (intent === "service_delays") {
    return {
      supported: true,
      answer: `Resolution speed is currently moderate: average resolution is ${m.avgResolutionDays.toFixed(1)} days, with long-tail tickets still open.`,
      evidence: [
        `${m.avgResolutionDays.toFixed(1)} average resolution days`,
        `${formatNumber(m.oldestOpenRequestDays)} days oldest open request`
      ]
    };
  }
  if (intent === "improved_or_worsened") {
    const direction = m.requestTrendDelta > 0 ? "up" : m.requestTrendDelta < 0 ? "down" : "flat";
    return {
      supported: true,
      answer: `Request volume is ${direction} compared with the prior month. The current pattern suggests demand has not yet stabilized.`,
      evidence: [
        `${formatNumber(m.requestTrendDelta)} request month-over-month delta`,
        insightOutput.insightCards[0].evidence
      ]
    };
  }
  if (intent === "leader_focus") {
    return {
      supported: true,
      answer: `City leaders should prioritize the recurring top issue and reduce long-open requests to improve service trust.`,
      evidence: [
        `Top issue: ${m.topIssueType}`,
        `${formatNumber(m.openRequests)} open requests`,
        `${formatNumber(m.highPriorityRequests)} high-priority requests in latest month`
      ]
    };
  }
  return null;
}

function answerForSanitation(intent, data, insightOutput) {
  const m = data.metrics;
  if (intent === "main_concerns") {
    return {
      supported: true,
      answer: `The main concerns are missed pickups and route delays, which are directly tied to resident complaints.`,
      evidence: [
        `${formatNumber(m.missedPickups)} missed pickups`,
        `${formatNumber(m.complaints)} complaints`,
        `${m.avgDelayHours.toFixed(1)} average delay hours`
      ]
    };
  }
  if (intent === "service_delays") {
    return {
      supported: true,
      answer: `Current sanitation delays average ${m.avgDelayHours.toFixed(1)} hours. ${m.mostAffectedService} has the highest recent disruption.`,
      evidence: [
        `${m.avgDelayHours.toFixed(1)} average delay hours`,
        `Most affected service: ${m.mostAffectedService}`
      ]
    };
  }
  if (intent === "improved_or_worsened") {
    const direction = m.delayTrendDelta > 0 ? "worsened" : m.delayTrendDelta < 0 ? "improved" : "stayed stable";
    return {
      supported: true,
      answer: `Route timing has ${direction} in the latest week-to-week view.`,
      evidence: [
        `${m.delayTrendDelta.toFixed(1)} hour delay trend delta`,
        insightOutput.insightCards[2].evidence
      ]
    };
  }
  if (intent === "leader_focus") {
    return {
      supported: true,
      answer: `Leadership focus should be route consistency and faster recovery from missed pickups, especially in ${m.mostAffectedService}.`,
      evidence: [
        `${formatPercent(m.completionRate)} completion rate`,
        `${formatNumber(m.missedPickups)} missed pickups`
      ]
    };
  }
  return null;
}

export function answerQuestion(question, normalizedData, insightOutput) {
  const clean = (question || "").trim();
  if (!normalizedData || !normalizedData.id || !insightOutput || !Array.isArray(insightOutput.insightCards)) {
    return {
      supported: false,
      answer: "Dataset context is still loading. Please try again in a moment.",
      evidence: ["Wait for the dashboard summary and insight cards to finish loading."]
    };
  }

  if (!clean) {
    return {
      supported: false,
      answer: "Please ask a short question about concerns, delays, trends, or priorities.",
      evidence: ["Try a prompt button to see supported question types."]
    };
  }

  const intent = detectIntent(clean);
  let response = null;

  if (normalizedData.id === "service_requests_311") {
    response = answerFor311(intent, normalizedData, insightOutput);
  } else if (normalizedData.id === "sanitation_operations") {
    response = answerForSanitation(intent, normalizedData, insightOutput);
  }

  if (response) {
    return response;
  }

  return {
    supported: false,
    answer:
      "This MVP supports a limited set of deterministic questions. Ask about main concerns, service delays, what changed, or leader focus.",
    evidence: [
      "Examples: 'What are the main concerns?'",
      "Examples: 'Are delays getting better or worse?'",
      "Examples: 'What should city leaders focus on next?'"
    ]
  };
}

/**
 * Builds a chronological event timeline from log entries.
 * Filters out common noise and keeps errors, warnings, and system lifecycle events.
 * Limits size to prevent frontend rendering lag.
 * 
 * @param {Array<{timestamp: string, level: string, message: string}>} entries - Parsed log entries
 * @param {number} maxEvents - Max number of events to return (default: 100)
 * @returns {Array<{time: string, level: string, event: string}>} Array of timeline events
 */
function buildTimeline(entries, maxEvents = 100) {
  if (!entries || !Array.isArray(entries)) return [];

  // Lifecycle keywords to preserve in the timeline
  const lifecycleKeywords = /\b(start|started|stop|stopped|shutdown|boot|initialize|initializing|initialized|connecting|connected|disconnected|recovery|recovered|failed|fatal|critical|timeout|restart|reboot|complete)\b/i;

  const timelineEntries = entries
    .filter(entry => {
      // Always include errors and warnings
      if (entry.level === "ERROR" || entry.level === "WARN") return true;
      // Include lifecycle events
      return lifecycleKeywords.test(entry.message);
    })
    .map(entry => ({
      time: entry.timestamp || "Unknown Time",
      level: entry.level,
      event: entry.message
    }));

  if (timelineEntries.length <= maxEvents) {
    return timelineEntries;
  }

  // If too many events, keep the start and end of the timeline to capture initial booting and ultimate crash state
  const half = Math.floor(maxEvents / 2);
  const firstHalf = timelineEntries.slice(0, half);
  const lastHalf = timelineEntries.slice(-half);
  
  return [
    ...firstHalf,
    {
      time: "...",
      level: "INFO",
      event: `[Omitted ${timelineEntries.length - maxEvents} intermediate events for readability]`
    },
    ...lastHalf
  ];
}

module.exports = {
  buildTimeline
};

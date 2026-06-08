/**
 * Groups and counts occurrences of error and warning messages.
 * 
 * @param {Array<{timestamp: string, level: string, message: string}>} entries - Parsed log entries
 * @returns {Array<{message: string, level: string, count: number}>} Array of grouped events sorted by count descending
 */
function detectDuplicates(entries) {
  if (!entries || !Array.isArray(entries)) return [];

  const groups = {};

  entries.forEach(entry => {
    // We mainly group errors and warnings to focus on issues
    if (entry.level !== "ERROR" && entry.level !== "WARN") return;

    const key = `${entry.level}|${entry.message}`;
    if (!groups[key]) {
      groups[key] = {
        message: entry.message,
        level: entry.level,
        count: 0
      };
    }
    groups[key].count++;
  });

  // Convert map to array and sort by occurrence count descending
  return Object.values(groups).sort((a, b) => b.count - a.count);
}

module.exports = {
  detectDuplicates
};

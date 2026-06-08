/**
 * Generates an AI-ready compressed Markdown report from parsed and grouped log components.
 * 
 * @param {{INFO: number, WARN: number, ERROR: number}} stats - Counts of logs per severity level
 * @param {Array<{message: string, level: string, count: number}>} topErrors - List of duplicate errors/warnings
 * @param {Array<{time: string, level: string, event: string}>} timeline - Timeline of key events
 * @returns {string} Formatted markdown report
 */
function generateMarkdown(stats, topErrors, timeline) {
  let md = "# Log Summary\n\n";

  // 1. Statistics Section
  md += "## Statistics\n\n";
  md += `Errors: ${stats.ERROR || 0}\n\n`;
  md += `Warnings: ${stats.WARN || 0}\n\n`;
  if (stats.INFO !== undefined) {
    md += `Info: ${stats.INFO || 0}\n\n`;
  }

  // 2. Top Errors Section
  md += "## Top Errors\n\n";
  if (topErrors && topErrors.length > 0) {
    // Limit to top 15 errors to keep token footprint optimized
    const limit = Math.min(topErrors.length, 15);
    for (let i = 0; i < limit; i++) {
      const err = topErrors[i];
      md += `${err.message}\n\n`;
      md += `Occurrences: ${err.count}\n\n`;
    }
  } else {
    md += "No critical errors found.\n\n";
  }

  // 3. Timeline Section
  md += "## Timeline\n\n";
  if (timeline && timeline.length > 0) {
    timeline.forEach(item => {
      md += `${item.time} ${item.event}\n\n`;
    });
  } else {
    md += "No timeline events detected.\n\n";
  }

  return md.trim();
}

module.exports = {
  generateMarkdown
};

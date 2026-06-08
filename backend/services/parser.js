/**
 * Parses raw log content into structured entries.
 * Supports formats with dates, times, standard severity levels, and cleans up formatting artifacts.
 * 
 * @param {string} content - Raw log file content
 * @returns {Array<{timestamp: string, level: string, message: string}>} Array of parsed log objects
 */
function parseLogs(content) {
  if (!content) return [];

  const lines = content.split(/\r?\n/);
  const parsedEntries = [];
  let lastTimestamp = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    // 1. Extract Timestamp
    // Matches YYYY-MM-DD HH:mm:ss, YYYY-MM-DDTHH:mm:ssZ, YYYY-MM-DD, HH:mm:ss, HH:mm
    const timestampRegex = /(\d{4}-\d{2}-\d{2}[T\s]\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?|\d{4}-\d{2}-\d{2}|\b\d{2}:\d{2}:\d{2}\b|\b\d{2}:\d{2}\b)/;
    const tsMatch = line.match(timestampRegex);
    let timestamp = tsMatch ? tsMatch[0] : lastTimestamp;
    if (tsMatch) {
      lastTimestamp = tsMatch[0]; // Update state for lines lacking a timestamp
    }

    // 2. Extract Log Level
    const levelRegex = /\b(DEBUG|INFO|WARN|WARNING|ERROR|FATAL|CRITICAL|SUCCESS|ERR)\b/i;
    const levelMatch = line.match(levelRegex);
    let level = "INFO";
    if (levelMatch) {
      const rawLevel = levelMatch[1].toUpperCase();
      if (rawLevel === "WARNING") {
        level = "WARN";
      } else if (rawLevel === "CRITICAL" || rawLevel === "FATAL" || rawLevel === "ERR") {
        level = "ERROR";
      } else {
        level = rawLevel;
      }
    } else {
      // Fallback: Check for raw stack trace exceptions (e.g., TypeError:, ReferenceError:) on non-trace detail lines
      const isStackTraceLine = /^\s*at\s+/i.test(line);
      if (!isStackTraceLine) {
        const exceptionRegex = /\b(\w*Error|\w*Exception|FATAL|FAIL|FAILED)\b/i;
        if (exceptionRegex.test(line)) {
          level = "ERROR";
        }
      }
    }

    // 3. Extract and Clean Message
    let message = line;
    if (tsMatch) {
      message = message.replace(tsMatch[0], "");
    }
    if (levelMatch) {
      // Escape special characters in the matched level to create a safe regex
      const escapedLevel = levelMatch[1].replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      // Matches bracketed levels like [INFO], levels with trailing colons like INFO:, or standalone words
      const levelRemovalRegex = new RegExp(`\\[\\s*${escapedLevel}\\s*\\]|\\b${escapedLevel}\\b:?`, 'i');
      message = message.replace(levelRemovalRegex, "");
    }

    // Strip remaining noise like empty brackets and then clear boundary colons, dashes, etc.
    message = message.replace(/\[\s*\]|\(\s*\)/g, "");
    message = message.replace(/^[\s\-:,\/\\\u2013\u2014]+|[\s\-:,\/\\\u2013\u2014]+$/g, "").trim();

    // Fallback if the clean message ends up empty
    if (!message) {
      message = line;
    }

    parsedEntries.push({
      timestamp,
      level,
      message
    });
  }

  return parsedEntries;
}

module.exports = {
  parseLogs
};

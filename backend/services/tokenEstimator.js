/**
 * Estimates token counts using character-length-based approximation and calculates percentage savings.
 * 
 * @param {string} originalText - Original log content
 * @param {string} optimizedText - Generated markdown content
 * @returns {{original: number, optimized: number, savings: number}} Token usage statistics
 */
function estimateTokens(originalText, optimizedText) {
  const original = Math.max(0, Math.ceil((originalText || "").length / 4));
  const optimized = Math.max(0, Math.ceil((optimizedText || "").length / 4));
  
  let savings = 0;
  if (original > 0) {
    savings = ((original - optimized) / original) * 100;
    // Format to 1 decimal place, cap at 0 minimum and 100 maximum
    savings = parseFloat(Math.max(0, Math.min(100, savings)).toFixed(1));
  }
  
  return {
    original,
    optimized,
    savings
  };
}

module.exports = {
  estimateTokens
};

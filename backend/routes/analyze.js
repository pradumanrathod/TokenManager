const express = require("express");
const router = express.Router();
const multer = require("multer");
const parser = require("../services/parser");
const duplicateDetector = require("../services/duplicateDetector");
const timelineBuilder = require("../services/timelineBuilder");
const tokenEstimator = require("../services/tokenEstimator");
const markdownGenerator = require("../services/markdownGenerator");

// Set up multer memory storage for in-memory file processing
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 20 * 1024 * 1024 } // 20 MB size limit
});

router.post("/", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded. Please select a valid log file." });
    }

    // Convert file buffer to string
    const rawContent = req.file.buffer.toString("utf8");

    if (!rawContent.trim()) {
      return res.status(400).json({ error: "The uploaded file is empty." });
    }

    // Step 1 & 2: Parse raw log into entries
    const entries = parser.parseLogs(rawContent);

    // Step 3: Count severity totals dynamically
    const stats = { INFO: 0, WARN: 0, ERROR: 0 };
    entries.forEach(entry => {
      const lvl = entry.level;
      stats[lvl] = (stats[lvl] || 0) + 1;
    });

    // Step 4: Group and count duplicate errors/warnings
    const topErrors = duplicateDetector.detectDuplicates(entries);

    // Step 5: Build event timeline
    const timeline = timelineBuilder.buildTimeline(entries);

    // Step 6: Generate optimized markdown report
    const markdown = markdownGenerator.generateMarkdown(stats, topErrors, timeline);

    // Step 7: Estimate token counts and savings
    const tokenMetrics = tokenEstimator.estimateTokens(rawContent, markdown);

    // Step 8: Return JSON Response
    return res.json({
      success: true,
      filename: req.file.originalname,
      totalLines: entries.length,
      stats,
      topErrors,
      timeline,
      markdown,
      tokenMetrics
    });
  } catch (error) {
    console.error("Error processing log file:", error);
    return res.status(500).json({ error: "Internal server error during log processing." });
  }
});

module.exports = router;

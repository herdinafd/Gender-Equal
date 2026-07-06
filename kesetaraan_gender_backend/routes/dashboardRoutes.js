const express = require("express");
const router = express.Router();

const {
  getDashboard,
  updateHero,
  updateQuiz,
  updatePreview,
  updateHighlight,
  updateCTAFull,
  updateFooter
} = require("../controllers/dashboardController");

/* =========================
   GET
========================= */
router.get("/", getDashboard);

/* =========================
   PUT PER SECTION
========================= */
router.put("/hero", updateHero);
router.put("/quiz", updateQuiz);
router.put("/preview", updatePreview);
router.put("/cta-full", updateCTAFull);
router.put("/highlight", updateHighlight);
router.put("/footer", updateFooter);

module.exports = router;
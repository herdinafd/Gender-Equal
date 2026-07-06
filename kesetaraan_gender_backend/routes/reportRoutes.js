const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET semua laporan
router.get("/", (req, res) => {
  db.query("SELECT * FROM reports ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// TAMBAH laporan
router.post("/", (req, res) => {
  const { title, description, file } = req.body;

  const sql = "INSERT INTO reports (title, description, file) VALUES (?, ?, ?)";

  db.query(sql, [title, description, file], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Report added" });
  });
});

// DELETE laporan
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM reports WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Report deleted" });
  });
});

module.exports = router;
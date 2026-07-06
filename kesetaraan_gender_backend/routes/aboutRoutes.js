const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET about
router.get("/", (req, res) => {
  db.query("SELECT * FROM about LIMIT 1", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
});

// UPDATE about (admin)
router.put("/", (req, res) => {
  const { title, content, image } = req.body;

  const sql = `
    UPDATE about 
    SET title=?, content=?, image=? 
    WHERE id=1
  `;

  db.query(sql, [title, content, image], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "About updated" });
  });
});

module.exports = router;
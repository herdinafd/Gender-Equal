const db = require("../config/db");

// ambil CTA
exports.getCTA = (req, res) => {
  db.query("SELECT * FROM cta LIMIT 1", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};

// update CTA (admin)
exports.updateCTA = (req, res) => {
  const { title, description, button_text } = req.body;

  const sql = `
    UPDATE cta 
    SET title=?, description=?, button_text=?
    WHERE id=1
  `;

  db.query(sql, [title, description, button_text], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "CTA updated" });
  });
};
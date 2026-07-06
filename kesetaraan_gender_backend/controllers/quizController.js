const db = require("../config/db");

// simpan hasil quiz
exports.saveResult = (req, res) => {
  const { user_id, score } = req.body;

  const sql = "INSERT INTO quiz_results (user_id, score) VALUES (?, ?)";

  db.query(sql, [user_id, score], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Quiz saved" });
  });
};

// ambil hasil user
exports.getUserResult = (req, res) => {
  const { user_id } = req.params;

  db.query("SELECT * FROM quiz_results WHERE user_id = ?", [user_id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
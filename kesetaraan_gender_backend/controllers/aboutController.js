const db = require("../config/db");

exports.getAbout = (req, res) => {
  db.query("SELECT * FROM about LIMIT 1", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};
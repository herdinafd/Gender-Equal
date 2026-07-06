const db = require("../config/db");

exports.getReports = (req, res) => {
  db.query("SELECT * FROM reports", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};
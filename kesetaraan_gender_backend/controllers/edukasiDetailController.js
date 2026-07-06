const db = require('../config/db');

exports.getEdukasiDetail = (req, res) => {
  const { id } = req.params;

  db.query('SELECT * FROM edukasi_detail WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result[0]);
  });
};
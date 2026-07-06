const db = require("../config/db");

exports.getProgram = (req, res) => {
  db.query(
    "SELECT * FROM programs ORDER BY id ASC",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

exports.createProgram = (req, res) => {
  const { title, description } = req.body;

  const sql =
    "INSERT INTO programs (title, description) VALUES (?, ?)";

  db.query(
    sql,
    [title, description],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Program berhasil ditambahkan",
      });
    }
  );
};

exports.updateProgram = (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;

  const sql =
    "UPDATE programs SET title=?, description=? WHERE id=?";

  db.query(
    sql,
    [title, description, id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Program berhasil diupdate",
      });
    }
  );
};

exports.deleteProgram = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM programs WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Program berhasil dihapus",
      });
    }
  );
};
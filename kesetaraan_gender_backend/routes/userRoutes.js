const express = require("express");
const router = express.Router();

const db = require("../config/db");
const verifyToken = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

/* =====================================
   USER ACTIVITY
===================================== */

router.get(
  "/activity",
  verifyToken,
  userController.getUserActivity
);

/* =====================================
   GET ALL USER
===================================== */

router.get("/", (req, res) => {

  db.query(
    "SELECT id, name, email, role FROM users",
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json({
        data: result
      });

    }
  );

});

/* =====================================
   GET USER BY ID
===================================== */

router.get("/:id", (req, res) => {

  const { id } = req.params;

  db.query(
    "SELECT id,name,email,role FROM users WHERE id=?",
    [id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result[0]);

    }
  );

});

/* =====================================
   UPDATE USER
===================================== */

router.put("/:id", (req, res) => {

  const { id } = req.params;

  const { name, email, role } = req.body;

  db.query(
    "UPDATE users SET name=?,email=?,role=? WHERE id=?",
    [name, email, role, id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: "User updated"
      });

    }
  );

});

/* =====================================
   DELETE USER
===================================== */

router.delete("/:id", (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM users WHERE id=?",
    [id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: "User deleted"
      });

    }
  );

});

module.exports = router;
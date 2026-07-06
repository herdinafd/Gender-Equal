const db = require("../config/db");

/* =========================
   GET DASHBOARD
========================= */
exports.getDashboard = (req, res) => {
  db.query("SELECT * FROM dashboard_content LIMIT 1", (err, result) => {
    if (err) return res.status(500).json({ error: err });

    const content = result[0];

    db.query("SELECT COUNT(*) as total FROM users", (err2, users) => {
      db.query("SELECT COUNT(*) as total FROM articles", (err3, articles) => {
        db.query("SELECT IFNULL(SUM(amount),0) as total FROM donations", (err4, donations) => {

          res.json({
            content,
            stats: {
              users: users[0].total,
              artikel: articles[0].total,
              donasi: donations[0].total
            }
          });

        });
      });
    });
  });
};

/* =========================
   UPDATE HERO
========================= */
exports.updateHero = (req, res) => {
  const { hero_title, hero_desc, hero_image } = req.body;

  const sql = `
    UPDATE dashboard_content 
    SET hero_title=?, hero_desc=?, hero_image=? 
    WHERE id=1
  `;

  db.query(sql, [hero_title, hero_desc, hero_image], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Hero updated" });
  });
};

/* =========================
   UPDATE QUIZ
========================= */
exports.updateQuiz = (req, res) => {
  const { quiz_title, quiz_button } = req.body;

  const sql = `
    UPDATE dashboard_content 
    SET quiz_title=?, quiz_button=? 
    WHERE id=1
  `;

  db.query(sql, [quiz_title, quiz_button], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Quiz updated" });
  });
};

/* =========================
   UPDATE PREVIEW
========================= */
exports.updatePreview = (req, res) => {
  const { preview_title, preview_button } = req.body;

  const sql = `
    UPDATE dashboard_content 
    SET preview_title=?, preview_button=? 
    WHERE id=1
  `;

  db.query(sql, [preview_title, preview_button], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Preview updated" });
  });
};

/* =========================
   UPDATE HIGHLIGHT
========================= */
exports.updateHighlight = (req, res) => {
  const { highlight_title, highlight_image, btn1, btn2 } = req.body;

  const sql = `
    UPDATE dashboard_content 
    SET highlight_title=?, highlight_image=?, btn1=?, btn2=? 
    WHERE id=1
  `;

  db.query(sql, [highlight_title, highlight_image, btn1, btn2], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Highlight updated" });
  });
};

/* =========================
   UPDATE CTA (UPGRADE)
========================= */
exports.updateCTAFull = (req, res) => {
  const { cta_title, cta_desc, btn1, btn2 } = req.body;

  const sql = `
    UPDATE dashboard_content 
    SET cta_title=?, cta_desc=?, btn1=?, btn2=? 
    WHERE id=1
  `;

  db.query(sql, [cta_title, cta_desc, btn1, btn2], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "CTA updated" });
  });
};

/* =========================
   UPDATE FOOTER
========================= */
exports.updateFooter = (req, res) => {
  const { facebook, instagram, twitter, youtube, copyright } = req.body;

  const sql = `
    UPDATE dashboard_content 
    SET facebook=?, instagram=?, twitter=?, youtube=?, copyright=? 
    WHERE id=1
  `;

  db.query(sql, [facebook, instagram, twitter, youtube, copyright], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Footer updated" });
  });
};
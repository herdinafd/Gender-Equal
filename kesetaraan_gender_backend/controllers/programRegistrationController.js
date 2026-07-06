const db = require("../config/db");

exports.joinProgram = (req, res) => {

    const userId = req.user.id;

    const { programId } = req.body;

    const sql = `
        INSERT INTO program_registrations
        (
            user_id,
            program_id
        )
        VALUES
        (
            ?, ?
        )
    `;

    db.query(
        sql,
        [userId, programId],
        (err) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message:"Berhasil mengikuti program"
            });

        }
    );

};
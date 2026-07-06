const db = require("../config/db");

const addActivity = (
    type,
    title,
    description,
    icon,
    color
) => {

    return new Promise((resolve, reject) => {

        const sql = `
            INSERT INTO activity_logs
            (type, title, description, icon, color)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                type,
                title,
                description,
                icon,
                color
            ],
            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }
        );

    });

};

module.exports = addActivity;
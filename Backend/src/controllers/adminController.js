const db = require("../config/db")

exports.approveTeacher =
(
    req,
    res
) => {

    const { id } = req.params

    const sql = `
    UPDATE users
    SET status='approved'
    WHERE id=?
    `

    db.query(
        sql,
        [id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message:
                "Teacher approved"
            })

        }
    )

}
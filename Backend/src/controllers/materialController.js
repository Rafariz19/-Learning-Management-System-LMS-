const db = require("../config/db")
const path = require("path")

exports.uploadMaterial = (
    req,
    res
) => {

    const {
        title,
        class_id
    } = req.body

    const teacher_id = req.user.id

    const file_url = req.file.filename

    const sql = `
    INSERT INTO materials
    (
        title,
        file_url,
        class_id,
        teacher_id
    )
    VALUES (?, ?, ?, ?)
    `

    db.query(
        sql,
        [
            title,
            file_url,
            class_id,
            teacher_id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Gagal menambahkan material",
                    error: err.message
                })
            }

            res.status(201).json({
                success: true,
                message: "Material berhasil ditambahkan",
                data: {
                    id: result.insertId,
                    title,
                    file_url
                }
            })
        }
    )

}

exports.getMaterialsByClass = ( req, res) => {
    const class_id = req.params.classId

    // const sql = `
    // SELECT *
    // FROM materials
    // WHERE class_id = ?
    // ORDER BY uploaded_at DESC
    // `

    const sql = `
        SELECT
            m.id,
            m.title,
            m.file_url,
            m.uploaded_at,
            c.class_name,
            u.name AS teacher_name
        FROM materials m
        JOIN classes c
            ON m.class_id = c.id
        JOIN users u
            ON m.teacher_id = u.id
        WHERE m.class_id = ?
        ORDER BY m.uploaded_at DESC
        `

    db.query(
        sql,
        [class_id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json(result)

        }
    )
}

exports.downloadMaterial = (
    req,
    res
) => {

    const filePath = path.join(
        __dirname,
        "../../uploads",
        req.params.filename
    )

    res.download(filePath)

}
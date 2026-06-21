const db = require("../config/db")

exports.createClass = (
    req,
    res
) => {

    const {
        class_name,
        description
    } = req.body

    const teacher_id = req.user.id

    const sql = `
    INSERT INTO classes
    (
        class_name,
        description,
        teacher_id
    )
    VALUES (?, ?, ?)
    `

    db.query(
        sql,
        [
            class_name,
            description,
            teacher_id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.status(201).json({
                message: "Class created"
            })

        }
    )

}

exports.getClasses = (
    req,
    res
) => {

    let sql = ""

    if (req.user.role === "teacher") {

        sql = `
        SELECT *
        FROM classes
        WHERE teacher_id = ?
        `

        db.query(
            sql,
            [req.user.id],
            (err, result) => {

                if (err) {
                    return res.status(500).json(err)
                }

                res.json(result)
            }
        )

    }

    else {

        sql = `
        SELECT *
        FROM classes
        `

        db.query(
            sql,
            (err, result) => {

                if (err) {
                    return res.status(500).json(err)
                }

                res.json(result)
            }
        )

    }

}

exports.updateClass = (
    req,
    res
) => {

    const { id } = req.params

    const {
        class_name,
        description
    } = req.body

    const sql = `
    UPDATE classes
    SET
        class_name=?,
        description=?
    WHERE id=?
    AND teacher_id=?
    `

    db.query(
        sql,
        [
            class_name,
            description,
            id,
            req.user.id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "Class updated"
            })

        }
    )

}

exports.deleteClass = (
    req,
    res
) => {

    const { id } = req.params

    const sql = `
    DELETE FROM classes
    WHERE id=?
    AND teacher_id=?
    `

    db.query(
        sql,
        [
            id,
            req.user.id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "Class deleted"
            })

        }
    )

}

exports.joinClass = (
    req,
    res
) => {

    const student_id = req.user.id
    const class_id = req.params.id

    const sql = `
    INSERT INTO enrollments
    (
        student_id,
        class_id
    )
    VALUES (?, ?)
    `

    db.query(
        sql,
        [
            student_id,
            class_id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.status(201).json({
                message: "Joined class successfully"
            })

        }
    )

}

exports.leaveClass = (
    req, res
) => { 
    const student_id = req.user.id
    const class_id = req.params.id

    const sql = `
    DELETE FROM enrollments
    WHERE student_id = ?
    AND class_id = ?
    `

    db.query(
        sql,
        [
            student_id,
            class_id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err)
            }

            res.status(201).json({
                message: "leave class successfully"
            })
        }
    )
}

exports.getClassStudents = (
    req,
    res
) => {

    const class_id = req.params.id

    const sql = `
    SELECT
        users.id,
        users.name,
        users.email
    FROM enrollments
    JOIN users
        ON enrollments.student_id = users.id
    WHERE enrollments.class_id = ?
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
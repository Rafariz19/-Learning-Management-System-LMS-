const db = require("../config/db")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

require("dotenv").config()

exports.register = async (req, res) => {

    try {

        const { name, email, password, role } = req.body

        const hashedPassword = await bcrypt.hash(password, 10)

        const allowedRoles = [
                "student",
                "teacher"
            ]
            
            if (!allowedRoles.includes(role)) {
                return res.status(400).json({
                    message: "Invalid role"
                })
            }

        let status = "approved"

            if (role === "teacher") {
                status = "pending"
            }

        const sql = `
            INSERT INTO users (name, email, password, role, status)
            VALUES (?, ?, ?, ?, ?)
        `
        db.query(
            sql,
            [name, email, hashedPassword, role, status],
            (err, result) => {

                if (err) {
                    return res.status(500).json(err)
                }


                res.status(201).json({
                    message: "User registered successfully"
                })

            }
        )

    } catch (error) {

        res.status(500).json(error)

    }

}

exports.login = (req, res) => {

    const { email, password } = req.body

    const sql = `
        SELECT * FROM users WHERE email = ?
    `

    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const user = result[0]

        const isMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            })
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
                status: user.status
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        )

        res.json({
            message: "Login successful",
            token
        })

    })

}


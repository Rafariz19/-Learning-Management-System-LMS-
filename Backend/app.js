const express = require("express")
const cors = require("cors") //dipakai supaya backend mengizinkan frontend dari domain/port lain mengakses API.

const db = require("./src/config/db")
const app = express() 
const authRoutes = require("./src/routes/authRoutes")
const {
    verifyToken,
    checkRole
} = require("./src/middleware/authMiddleware")
const classRoutes = require("./src/routes/classRoutes")
const adminRoutes = require("./src/routes/adminRoutes")
const materialRoutes =
    require("./src/routes/materialRoutes")
const path = require("path")


app.use(cors())
app.use(express.json())
app.use("/api/auth", authRoutes)
app.use("/api/classes", classRoutes)
app.use("/api/admin", adminRoutes)
app.use(
    "/api/materials",
    materialRoutes
)
app.use("/uploads", (req, res, next) => {
    console.log("UPLOAD HIT:", req.url)
    next()
})
app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "uploads")  // __dirname = lokasi file saat ini, path.join = membentuk path absolut yang aman (selalu mengarah ke folder yang benar)
    )
)

app.get("/test-upload", (req, res) => {
    res.sendFile(
        require("path").join(
            __dirname,
            "uploads",
            "1780239278072-Modul 1.pdf"
        )
    )
})

app.get("/", (req, res) => {
    res.send("Haaloooooo")
})

app.get("/users", verifyToken, (req, res) => {

    db.query("SELECT * FROM users", (err, result) => {

        if (err) {
            return res.status(500).json(err)
        }

        res.json(result)

    })

})

app.get(
    "/admin",
    verifyToken,
    checkRole("admin"),
    (req, res) => {

        res.send("Welcome Admin")

    }
)


module.exports = app
const express = require("express")
const router = express.Router()

const {
    approveTeacher
} = require("../controllers/adminController")

const {
    verifyToken,
    checkRole
} = require("../middleware/authMiddleware")

router.put(
    "/approve-teacher/:id",
    verifyToken,
    checkRole("admin"),
    approveTeacher
)

router.get("/", (req, res) => {
    res.send("Admin Route Works")
})

module.exports = router
const express = require("express")
const router = express.Router()

const {
    uploadMaterial,
    getMaterialsByClass
} = require("../controllers/materialController")

const {
    verifyToken,
    checkRole
} = require("../middleware/authMiddleware")

const teacherApproved =
    require("../middleware/teacherMiddleware")

const upload =
    require("../middleware/uploadMiddleware")

router.post(
    "/",
    verifyToken,
    checkRole("teacher"),
    teacherApproved,
    upload.single("file"),
    uploadMaterial
)

router.get(
    "/class/:classId",
    verifyToken,
    getMaterialsByClass
)

module.exports = router
const express = require("express")
const router = express.Router()

const {
    verifyToken,
    checkRole
} = require("../middleware/authMiddleware")

const teacherApproved = require("../middleware/teacherMiddleware")

const {
    createClass,
    getClasses,
    updateClass,
    deleteClass,
    joinClass,
    leaveClass,
    getClassStudents
} = require("../controllers/classController")


router.post(
    "/",
    verifyToken,
    checkRole("teacher"),
    teacherApproved,
    createClass
)

router.get(
    "/",
    verifyToken,
    getClasses
)

router.put(
    "/:id",
    verifyToken,
    checkRole("teacher"),
    teacherApproved,
    updateClass
)

router.delete(
    "/:id",
    verifyToken,
    checkRole("teacher"),
    teacherApproved,
    deleteClass
)

router.post(
    "/:id/join",
    verifyToken,
    checkRole("student"),
    joinClass
)

router.post(
    "/:id/leave",
    verifyToken,
    checkRole("student"),
    leaveClass
)

router.get(
    "/:id/students",
    verifyToken,
    checkRole("teacher"),
    teacherApproved,
    getClassStudents
)

module.exports = router
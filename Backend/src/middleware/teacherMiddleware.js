const teacherApproved = (
    req,
    res,
    next
) => {

    if (
        req.user.role === "teacher" &&
        req.user.status !== "approved"
    ) {

        return res.status(403).json({
            message:
            "Teacher account is waiting for approval"
        })

    }

    next()
}

module.exports = teacherApproved
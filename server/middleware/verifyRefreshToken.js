const jwt = require("jsonwebtoken");
const verifyRefreshToken = (req, res, next) => {
    try {
        const { refreshToken } = req.cookies
        const { user } = jwt.verify(refreshToken, "REFRESH_SECRET_KEY")
        res.locals.user = user
        next()
    } catch (error) {
        console.log("INVALID REFRESH TOKEN");
        res.status(401).end()
    }
}
module.exports = verifyRefreshToken;
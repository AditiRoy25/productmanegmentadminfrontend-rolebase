const jwt = require("jsonwebtoken");

const AuthCheck = (req, res, next) => {

    try {

        const token =
            req.cookies.token ||
            req.headers.authorization;

        if (!token) {

            return res.status(401).json({
                success: false,
                message: "Token required"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }
};

module.exports = AuthCheck;
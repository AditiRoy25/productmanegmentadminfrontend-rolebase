const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const httpStatusCode = require(
    "../utils/httpStatusCode"
);

class AdminAuthController {

    // =========================
    // ADMIN LOGIN
    // =========================
    async adminLogin(req, res) {

        try {

            const {
                email,
                password
            } = req.body;

            // validation
            if (!email || !password) {

                return res.status(
                    httpStatusCode.BAD_REQUEST
                ).json({

                    success: false,

                    message:
                        "Email and password are required"
                });
            }

            // find admin
            const admin = await User.findOne({

                email,

                role: "admin"
            });

            if (!admin) {

                return res.status(
                    httpStatusCode.NOT_FOUND
                ).json({

                    success: false,

                    message: "Admin not found"
                });
            }

            // password compare
            const isMatch = await bcrypt.compare(
                password,
                admin.password
            );

            if (!isMatch) {

                return res.status(
                    httpStatusCode.BAD_REQUEST
                ).json({

                    success: false,

                    message: "Invalid credentials"
                });
            }

            // token generate
            const token = jwt.sign({

                id: admin._id,

                name: admin.name,

                email: admin.email,

                role: admin.role,

                image: admin.image

            },
                process.env.JWT_SECRET,
                {
                    expiresIn: "1d"
                }
            );

            // set cookie
            res.cookie("token", token, {

                httpOnly: true,

                secure: false,

                maxAge:
                    24 * 60 * 60 * 1000
            });

            // response
            return res.status(
                httpStatusCode.OK
            ).json({

                success: true,

                message:
                    "Admin login successful",

                admin: {

                    id: admin._id,

                    name: admin.name,

                    email: admin.email,

                    role: admin.role,

                    image: admin.image
                },

                token
            });

        } catch (error) {

            console.log(error.message);

            return res.status(
                httpStatusCode.SERVER_ERROR
            ).json({

                success: false,

                message: error.message
            });
        }
    }

    // =========================
    // ADMIN DASHBOARD
    // =========================
    async adminDashboard(req, res) {

        try {

            return res.status(
                httpStatusCode.OK
            ).json({

                success: true,

                message:
                    "Welcome Admin Dashboard",

                admin: req.user
            });

        } catch (error) {

            console.log(error.message);

            return res.status(
                httpStatusCode.SERVER_ERROR
            ).json({

                success: false,

                message: error.message
            });
        }
    }

    // =========================
    // ADMIN PROFILE
    // =========================
    async adminProfile(req, res) {

        try {

            const admin =
                await User.findById(
                    req.user.id
                ).select("-password");

            if (!admin) {

                return res.status(
                    httpStatusCode.NOT_FOUND
                ).json({

                    success: false,

                    message: "Admin not found"
                });
            }

            return res.status(
                httpStatusCode.OK
            ).json({

                success: true,

                data: admin
            });

        } catch (error) {

            console.log(error.message);

            return res.status(
                httpStatusCode.SERVER_ERROR
            ).json({

                success: false,

                message: error.message
            });
        }
    }

    // =========================
    // ADMIN LOGOUT
    // =========================
    async adminLogout(req, res) {

        try {

            res.clearCookie("token");

            return res.status(
                httpStatusCode.OK
            ).json({

                success: true,

                message:
                    "Admin logout successful"
            });

        } catch (error) {

            console.log(error.message);

            return res.status(
                httpStatusCode.SERVER_ERROR
            ).json({

                success: false,

                message: error.message
            });
        }
    }
}

module.exports =
    new AdminAuthController();
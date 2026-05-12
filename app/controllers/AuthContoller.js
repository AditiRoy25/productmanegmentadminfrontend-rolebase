const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class AuthController {

    // REGISTER
    async register(req, res) {

    try {

        const {
            name,
            email,
            phone,
            password
        } = req.body;

        if (
            !name ||
            !email ||
            !phone ||
            !password
        ) {

            return res.send(
                "All fields required"
            );
        }

        const existUser =
            await User.findOne({ email });

        if (existUser) {

    return res.render(
        "userUI/register",
        {
            error: "User already exists"
        }
    );
}
        const hashPassword =
            await bcrypt.hash(password, 10);

        const userdata = new User({

            name,

            email,

            phone,

            password: hashPassword,

            image: req.file
    ? req.file.path.replace(/\\/g, "/")
    : "",

            // role: "user"

role:
    email === process.env.ADMIN_EMAIL
        ? "admin"
        : "user"



        });

// 5. Why Image Path Fix?
// তোমার image path ছিল:
// uploads\\users\\pic1.jpg
// এটা Windows path।
// Browser বুঝে না।
// Browser URL needs:
// uploads/users/pic1.jpg
// তাই replace করেছি
// req.file.path.replace(/\\/g, "/")




        await userdata.save();

        // REDIRECT
        return res.redirect("/login");

    } catch (error) {

        console.log(error.message);

        return res.send(
            "Server Error"
        );
    }
}

// Full Flow
// Login
// User Login
//    ↓
// JWT Generate
//    ↓
// Cookie Set
//    ↓
// Middleware Reads Cookie
//    ↓
// res.locals.user
//    ↓
// Navbar Changes



    // LOGIN
    async login(req, res) {

    try {

        const {
            email,
            password
        } = req.body;

        if (!email || !password) {

            return res.render(
                "userUI/login",
                {
                    error:
                        "All fields are required"
                }
            );
        }

        const existingUser =
            await User.findOne({ email });

        if (!existingUser) {

            return res.render(
                "userUI/login",
                {
                    error:
                        "User not found"
                }
            );
        }

        const isMatch =
            await bcrypt.compare(
                password,
                existingUser.password
            );

        if (!isMatch) {

            return res.render(
                "userUI/login",
                {
                    error:
                        "Invalid credentials"
                }
            );
        }

        // TOKEN
        const token = jwt.sign({

            id: existingUser._id,

            name: existingUser.name,

            email: existingUser.email,

            role: existingUser.role,

            image: existingUser.image

        },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // COOKIE
        res.cookie("token", token, {

            httpOnly: true,

            secure: false,

            maxAge:
                24 * 60 * 60 * 1000
        });

        // REDIRECT
        return res.redirect("/");

    } catch (error) {

        console.log(error.message);

        return res.render(
            "userUI/login",
            {
                error: "Server Error"
            }
        );
    }
}
    // DASHBOARD
    async dashboard(req, res) {

        try {

            return res.status(200).json({

                success: true,

                message: "Welcome User Dashboard",

                data: req.user
            });

        } catch (error) {

            return res.status(500).json({

                success: false,

                message: error.message
            });
        }
    }

    // LOGOUT
    async logout(req, res) {

        try {

            res.clearCookie("token");
            return res.redirect("/login");

            // return res.status(200).json({

            //     success: true,

            //     message: "Logout successful"
            // });

        } catch (error) {

           console.log(error.message);

        return res.send(
            "Server Error"
        );
    }
        }
    }


module.exports = new AuthController();
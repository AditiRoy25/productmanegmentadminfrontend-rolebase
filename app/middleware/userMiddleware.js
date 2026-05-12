const jwt = require("jsonwebtoken");

const UserMiddleware = (req, res, next) => {

    const token = req.cookies.token;
console.log("TOKEN:", token);
    if (token) {

        try {

            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET
            );

            console.log("decoded",decoded)
// req.user
// Backend use।
// res.locals.user
// Frontend EJS use।
            // ALL EJS FILE ACCESS
            res.locals.user = decoded;

//   কারণ EJS এর সব page এ automatically logged-in user access করতে চাই।
//    Without This

// প্রতিটা route এ manually user পাঠাতে হতো:

// res.render("home", {
//    user:req.user
// })

// সব route এ বারবার লিখতে হতো।

// With res.locals

// একবার middleware এ set করলেই:

// res.locals.user = decoded;

// এখন সব EJS page এ automatically:

// <%= user.name %>

// access করতে পারবে।

        } catch (error) {

            res.locals.user = null;
        }

    } else {

        res.locals.user = null;
    }

    next();
};

module.exports = UserMiddleware;




// 2. Why UserMiddleware?
// Middleware কী করে?

// Request আসলে:

// Browser
//    ↓
// Middleware
//    ↓
// Route
//    ↓
// Controller
//    ↓
// View
// UserMiddleware কাজ

// এটা check করে:

// req.cookies.token

// token আছে কি না।

// যদি token থাকে
// jwt.verify()

// করে user বের করে।

// তারপর
// res.locals.user = decoded

// এ save করে।
const express = require("express");

const router = express.Router();

const ViewController = require("../controllers/ViewController");

// HOME
router.get("/", ViewController.home);

// LOGIN PAGE
router.get("/login", ViewController.login);

// REGISTER PAGE
router.get("/register", ViewController.register);

// PRODUCTS PAGE
router.get("/products", ViewController.products);

// PRODUCT DETAILS PAGE
router.get("/products/:id", ViewController.productDetails);

router.get(
    "/create-product",
    (req, res) => {

        if (!res.locals.user || res.locals.user.role !== "admin") {
            return res.redirect("/login");
        }

        res.render(
            "userUI/createProduct",
            {
                error: req.query.error || null,
                success: req.query.success || null
            }
        );
    }
);

module.exports = router;

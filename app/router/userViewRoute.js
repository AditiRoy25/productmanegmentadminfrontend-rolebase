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

        res.render(
            "userUI/createProduct"
        );
    }
);

module.exports = router;

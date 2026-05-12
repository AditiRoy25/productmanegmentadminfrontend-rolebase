const Product = require("../models/product");

class ViewController {

    // HOME PAGE
    async home(req, res) {

        try {

            const products = await Product.find({

                status: "active",

                isDeleted: false

            }).sort({ createdAt: -1 });

            res.render("userUI/home", {
                products
            });

        } catch (error) {

            console.log(error.message);

            res.status(500).send("Server Error");
        }
    }

    // LOGIN PAGE
    login(req, res) {

        res.render("userUI/login");
    }

    // REGISTER PAGE
    register(req, res) {

        res.render("userUI/register");
    }

    // PRODUCTS PAGE
    async products(req, res) {

        try {

            const products = await Product.find({

                status: "active",

                isDeleted: false

            });

            res.render("userUI/products", {
                products
            });

        } catch (error) {

            console.log(error.message);

            res.status(500).send("Server Error");
        }
    }

    // PRODUCT DETAILS PAGE
    async productDetails(req, res) {

        try {

            const product = await Product.findById(
                req.params.id
            );

            if (!product) {

                return res.status(404).send(
                    "Product not found"
                );
            }

            res.render("userUI/productDetails", {
                product
            });

        } catch (error) {

            console.log(error.message);

            res.status(500).send("Server Error");
        }
    }
}

module.exports = new ViewController();
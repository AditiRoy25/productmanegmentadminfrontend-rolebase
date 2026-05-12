
const express = require("express");

const router = express.Router();

const ProductController = require(
    "../controllers/ProductController"
);

const upload = require(
    "../utils/fileUpload"
);

const AuthCheck = require(
    "../middleware/auth"
);

const RoleCheck = require(
    "../middleware/roleMiddleware"
);

// CREATE PRODUCT
router.post(
    "/create",

    AuthCheck,

    RoleCheck("admin"),

    upload.single("image"),

    ProductController.createProduct
);

// GET PRODUCTS
router.get(
    "/",

    ProductController.getProducts
);

// SINGLE PRODUCT
router.get(
    "/:id",

    ProductController.getProductById
);

// UPDATE PRODUCT
router.put(
    "/update/:id",

    AuthCheck,

    RoleCheck("admin"),

    upload.single("image"),

    ProductController.updateProduct
);

// DELETE PRODUCT
router.delete(
    "/delete/:id",

    AuthCheck,

    RoleCheck("admin"),

    ProductController.deleteProduct
);

// RESTORE PRODUCT
router.put(
    "/restore/:id",

    AuthCheck,

    RoleCheck("admin"),

    ProductController.restoreProduct
);

// TRASH
router.get(
    "/trash/all",

    AuthCheck,

    RoleCheck("admin"),

    ProductController.getTrash
);

// STATUS TOGGLE
router.put(
    "/status/:id",

    AuthCheck,

    RoleCheck("admin"),

    ProductController.toggleStatus
);



module.exports = router;






// const express = require("express");

// const router = express.Router();

// const Product = require("../models/product");

// const ProductController = require(
//     "../controllers/ProductController"
// );

// const AuthCheck = require(
//     "../middleware/auth"
// );

// const RoleCheck = require(
//     "../middleware/roleMiddleware"
// );

// const upload = require(
//     "../utils/fileUpload"
// );



// // =========================
// // USER PRODUCT ROUTES
// // =========================

// // ALL PRODUCTS
// router.get("/products", async (req, res) => {

//     try {

//         const products = await Product.find({

//             status: "active",

//             isDeleted: false
//         });

//         res.render("user/products", {
//             products
//         });

//     } catch (error) {

//         console.log(error.message);
//     }
// });



// // SINGLE PRODUCT
// router.get("/products/:id", async (req, res) => {

//     try {

//         const product = await Product.findById(
//             req.params.id
//         );

//         res.render("user/productDetails", {
//             product
//         });

//     } catch (error) {

//         console.log(error.message);
//     }
// });



// // =========================
// // ADMIN PRODUCT ROUTES
// // =========================

// // CREATE PRODUCT PAGE
// router.get(
//     "/admin/create-product",

//     AuthCheck,

//     RoleCheck("admin"),

//     (req, res) => {

//         res.render("admin/createProduct");
//     }
// );



// // CREATE PRODUCT
// router.post(
//     "/admin/create-product",

//     AuthCheck,

//     RoleCheck("admin"),

//     upload.single("image"),

//     ProductController.createProduct
// );



// // ADMIN PRODUCT LIST
// router.get(
//     "/admin/products",

//     AuthCheck,

//     RoleCheck("admin"),

//     async (req, res) => {

//         const products = await Product.find({
//             isDeleted: false
//         });

//         res.render("admin/products", {
//             products
//         });
//     }
// );



// // EDIT PRODUCT PAGE
// router.get(
//     "/admin/edit-product/:id",

//     AuthCheck,

//     RoleCheck("admin"),

//     async (req, res) => {

//         const product = await Product.findById(
//             req.params.id
//         );

//         res.render("admin/editProduct", {
//             product
//         });
//     }
// );



// // UPDATE PRODUCT
// router.post(
//     "/admin/update-product/:id",

//     AuthCheck,

//     RoleCheck("admin"),

//     upload.single("image"),

//     ProductController.updateProduct
// );



// // DELETE PRODUCT
// router.get(
//     "/admin/delete-product/:id",

//     AuthCheck,

//     RoleCheck("admin"),

//     ProductController.deleteProduct
// );



// // RESTORE PRODUCT
// router.get(
//     "/admin/restore-product/:id",

//     AuthCheck,

//     RoleCheck("admin"),

//     ProductController.restoreProduct
// );



// // TRASH PRODUCTS
// router.get(
//     "/admin/trash-products",

//     AuthCheck,

//     RoleCheck("admin"),

//     async (req, res) => {

//         const products = await Product.find({
//             isDeleted: true
//         });

//         res.render("admin/trashProducts", {
//             products
//         });
//     }
// );



// // TOGGLE STATUS
// router.get(
//     "/admin/status-product/:id",

//     AuthCheck,

//     RoleCheck("admin"),

//     ProductController.toggleStatus
// );



// module.exports = router;
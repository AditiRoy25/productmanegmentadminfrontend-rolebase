const express = require("express");

const router = express.Router();

const authRoute = require("./authRoute");

const adminRoute = require("./adminRoute");

const productRoute = require("./productRoute");

const userViewRoute = require("./userViewRoute");

const adminViewRoute = require("./adminViewRoute");

// API
router.use("/v1/auth", authRoute);

router.use("/v1/admin", adminRoute);

router.use("/api/products", productRoute);

// USER EJS
router.use("/", userViewRoute);

// ADMIN EJS
router.use("/admin", adminViewRoute);

module.exports = router;

// const express=require('express')

// const router=express.Router()

// const Authroute=require('./authRoute')
// const AdminRoute=require('../router/adminRoute')
// const userViewRoute=require('../router/userViewRoute')
// const ProductRoute=require('../router/productRoute')

// router.use(AdminRoute)
// router.use(Authroute)
// router.use(userViewRoute)
// router.use(ProductRoute)

// module.exports=router

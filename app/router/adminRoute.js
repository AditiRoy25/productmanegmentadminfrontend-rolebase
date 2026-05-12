const express = require("express");

const router = express.Router();

const AdminAuthController = require(
    "../controllers/AdminAuthController"
);

const AuthCheck = require(
    "../middleware/auth"
);

const RoleCheck = require(
    "../middleware/roleMiddleware"
);

router.post(
    "/login",

    AdminAuthController.adminLogin
);

router.get(
    "/dashboard",

    AuthCheck,

    RoleCheck("admin"),

    AdminAuthController.adminDashboard
);

router.get(
    "/logout",

    AuthCheck,

    RoleCheck("admin"),

    AdminAuthController.adminLogout
);

module.exports = router;
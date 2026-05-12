const express = require("express");

const router = express.Router();

const AdminViewController = require("../controllers/AdminViewController");

const AuthCheck = require("../middleware/auth");

const RoleCheck = require("../middleware/roleMiddleware");

// LOGIN PAGE
router.get("/login", AdminViewController.login);

// REGISTER PAGE
router.get("/register", AdminViewController.register);

// FORGOT PASSWORD
router.get("/forgot-password", AdminViewController.forgotPassword);

// DASHBOARD
router.get(
  "/dashboard",

  AuthCheck,

  RoleCheck("admin"),

  AdminViewController.dashboard,
);

// PRODUCT TABLE
router.get(
  "/products",

  AuthCheck,

  RoleCheck("admin"),

  AdminViewController.products,
);

// INACTIVE PRODUCTS
router.get(
  "/inactive",

  AuthCheck,

  RoleCheck("admin"),

  AdminViewController.inactive,
);

// TRASH PAGE
router.get(
  "/trash",

  AuthCheck,

  RoleCheck("admin"),

  AdminViewController.trash,
);

// EDIT PRODUCT PAGE
router.get(
  "/edit-product/:id",

  AuthCheck,

  RoleCheck("admin"),

  AdminViewController.editProduct,
);

// 404
router.get("/404", AdminViewController.notFound);

module.exports = router;

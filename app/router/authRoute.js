const express = require("express");

const router = express.Router();

const AuthController = require("../controllers/AuthContoller");

const upload = require("../utils/fileUpload");

const AuthCheck = require("../middleware/auth");

// REGISTER PAGE
router.get("/register", (req, res) => {
  res.render("user/register");
});

// LOGIN PAGE
router.get("/login", (req, res) => {
  res.render("user/login");
});

// REGISTER USER
router.post("/register", upload.single("image"), AuthController.register);

// LOGIN USER
router.post("/login", AuthController.login);

// USER DASHBOARD
router.get("/dashboard", AuthCheck, AuthController.dashboard);

// LOGOUT
router.get("/logout", AuthCheck, AuthController.logout);

module.exports = router;

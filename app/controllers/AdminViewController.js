const Product = require("../models/product");

class AdminViewController {
  // ADMIN DASHBOARD
  async dashboard(req, res) {
    try {
      const totalProducts = await Product.countDocuments();

      const activeProducts = await Product.countDocuments({
        status: "active",
      });

      const inactiveProducts = await Product.countDocuments({
        status: "inactive",
      });

      res.render("admin/index", {
        totalProducts,

        activeProducts,

        inactiveProducts,
      });
    } catch (error) {
      console.log(error.message);

      res.status(500).send("Server Error");
    }
  }

  // PRODUCT TABLE
  async products(req, res) {
    try {
      const products = await Product.find();

      res.render("admin/tables", {
        products,
      });
    } catch (error) {
      console.log(error.message);

      res.status(500).send("Server Error");
    }
  }

  // LOGIN PAGE
  login(req, res) {
    res.render("admin/login");
  }

  // REGISTER PAGE
  register(req, res) {
    res.render("admin/register");
  }

  // FORGOT PASSWORD
  forgotPassword(req, res) {
    res.render("admin/forgot-password");
  }

  // 404 PAGE
  notFound(req, res) {
    res.render("admin/404");
  }
}

module.exports = new AdminViewController();

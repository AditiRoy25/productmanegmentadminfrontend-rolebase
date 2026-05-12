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

        user: req.user,
      });
    } catch (error) {
      console.log(error.message);

      res.status(500).send("Server Error");
    }
  }

  // PRODUCT TABLE
  async products(req, res) {
    try {
      const products = await Product.find({ isDeleted: false });

      res.render("admin/tables", {
        products,
        user: req.user,
      });
    } catch (error) {
      console.log(error.message);

      res.status(500).send("Server Error");
    }
  }

  // INACTIVE PRODUCTS PAGE
  async inactive(req, res) {
    try {
      const products = await Product.find({ status: "inactive", isDeleted: false });

      res.render("admin/inactive", {
        products,
        user: req.user,
      });
    } catch (error) {
      console.log(error.message);

      res.status(500).send("Server Error");
    }
  }

  // TRASH PAGE
  async trash(req, res) {
    try {
      const products = await Product.find({ isDeleted: true });

      res.render("admin/trash", {
        products,
        user: req.user,
      });
    } catch (error) {
      console.log(error.message);

      res.status(500).send("Server Error");
    }
  }

  // EDIT PRODUCT PAGE
  async editProduct(req, res) {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).send("Product not found");
      }

      res.render("admin/edit-product", {
        product,
        user: req.user,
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

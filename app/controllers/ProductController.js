const Product = require("../models/product");
const cloudinary = require("../config/cloudinary");
const fs = require("fs");
const slugify = require("slugify");

class ProductController {

    // CREATE
    async createProduct(req, res) {

        try {

            let {
                Name,
                desc,
                price,
                size,
                color,
                category,
                stock,
                status
            } = req.body;

            if (!Name || !price || !size || !color) {
                return res.status(400).json({
                    success: false,
                    message: "Required fields missing"
                });
            }

            let imageUrl = "";

            // upload image
            if (req.file) {

                const result = await cloudinary.uploader.upload(
                    req.file.path,
                    {
                        folder: "products"
                    }
                );

                imageUrl = result.secure_url;

                // remove local image
                if (fs.existsSync(req.file.path)) {
                    fs.unlinkSync(req.file.path);
                }
            }

            // array handling
            if (!Array.isArray(size)) {
                size = [size];
            }

            if (!Array.isArray(color)) {
                color = [color];
            }

            const product = new Product({

                Name,

                slug: slugify(Name, {
                    lower: true
                }),

                desc,

                price,

                size,

                color,

                category,

                stock,

                status: status || "active",

                image: imageUrl,

                userId: req.user.id
            });

            const saved = await product.save();

            // res.status(201).json({
            //     success: true,
            //     message: "Product created successfully",
            //     data: saved
            // });

            return res.redirect("/products");

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // GET ALL PRODUCTS
    async getProducts(req, res) {

        try {

            const page = parseInt(req.query.page) || 1;

            const limit = parseInt(req.query.limit) || 5;

            const skip = (page - 1) * limit;

            const query = {
                isDeleted: false,
                status: "active"
            };

            // search
            if (req.query.search) {

                query.$or = [

                    {
                        Name: {
                            $regex: req.query.search,
                            $options: "i"
                        }
                    },

                    {
                        category: {
                            $regex: req.query.search,
                            $options: "i"
                        }
                    }
                ];
            }

            // category filter
            if (req.query.category) {
                query.category = req.query.category;
            }

            // size filter
            if (req.query.size) {
                query.size = req.query.size;
            }

            // price filter
            if (req.query.minPrice || req.query.maxPrice) {

                query.price = {};

                if (req.query.minPrice) {
                    query.price.$gte = Number(req.query.minPrice);
                }

                if (req.query.maxPrice) {
                    query.price.$lte = Number(req.query.maxPrice);
                }
            }

            const data = await Product.find(query)
                .skip(skip)
                .limit(limit)
                .sort({ createdAt: -1 });

            const total = await Product.countDocuments(query);

            res.json({
                success: true,
                total,
                page,
                totalPages: Math.ceil(total / limit),
                data
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // GET SINGLE PRODUCT
    async getProductById(req, res) {

        try {

            const product = await Product.findOne({
                _id: req.params.id,
                isDeleted: false
            });

            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            res.json({
                success: true,
                data: product
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // UPDATE PRODUCT
    async updateProduct(req, res) {

        try {

            const product = await Product.findById(req.params.id);

            if (!product || product.isDeleted) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            // owner check
            if (product.userId.toString() !== req.user.id) {

                return res.status(403).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            const fields = [
                "Name",
                "desc",
                "price",
                "size",
                "color",
                "category",
                "stock",
                "status"
            ];

            fields.forEach(field => {

                if (req.body[field] !== undefined) {
                    product[field] = req.body[field];
                }
            });

            // slug update
            if (req.body.Name) {

                product.slug = slugify(req.body.Name, {
                    lower: true
                });
            }

            // image update
            if (req.file) {

                // remove old image
                if (product.image) {

                    try {

                        const publicId = product.image
                            .split("/")
                            .pop()
                            .split(".")[0];

                        await cloudinary.uploader.destroy(
                            `products/${publicId}`
                        );

                    } catch (err) {
                        console.log("Cloudinary delete error");
                    }
                }

                const result = await cloudinary.uploader.upload(
                    req.file.path,
                    {
                        folder: "products"
                    }
                );

                product.image = result.secure_url;

                // remove local file
                if (fs.existsSync(req.file.path)) {
                    fs.unlinkSync(req.file.path);
                }
            }

            await product.save();

            res.json({
                success: true,
                message: "Updated successfully",
                data: product
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // SOFT DELETE
    async deleteProduct(req, res) {

        try {

            const product = await Product.findById(req.params.id);

            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            if (product.userId.toString() !== req.user.id) {

                return res.status(403).json({
                    success: false,
                    message: "Unauthorized"
                });
            }

            product.isDeleted = true;

            await product.save();

            res.json({
                success: true,
                message: "Product soft deleted",
                data: product
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // RESTORE PRODUCT
    async restoreProduct(req, res) {

        try {

            const product = await Product.findById(req.params.id);

            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            product.isDeleted = false;

            await product.save();

            res.json({
                success: true,
                message: "Product restored",
                data: product
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // TRASH PRODUCTS
    async getTrash(req, res) {

        try {

            const data = await Product.find({
                isDeleted: true
            });

            res.json({
                success: true,
                data
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }

    // ACTIVE / INACTIVE TOGGLE
    async toggleStatus(req, res) {

        try {

            const product = await Product.findById(req.params.id);

            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found"
                });
            }

            product.status =
                product.status === "active"
                    ? "inactive"
                    : "active";

            await product.save();

            res.json({
                success: true,
                message: "Status updated",
                data: product
            });

        } catch (err) {

            res.status(500).json({
                success: false,
                message: err.message
            });
        }
    }
}

module.exports = new ProductController();

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: String,

    slug: {
      type: String,
      unique: true
    },

    description: String,

    category: String,

    size: [String],

    color: [String],

    price: Number,

    stock: Number,

    image: String,

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },

    isDeleted: {
      type: Boolean,
      default: false
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Product", productSchema);



// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema({

//     name: {
//         type: String,
//         required: true
//     },

//     slug: {
//         type: String,
//         unique: true
//     },

//     description: String,

//     category: String,

//     size: [String],

//     price: Number,

//     stock: Number,

//     image: String,

//     status: {
//         type: String,
//         enum: ["active", "inactive"],
//         default: "inactive"
//     },

//     isDeleted: {
//         type: Boolean,
//         default: false
//     },

//     createdBy: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "User"
//     }

// }, {
//     timestamps: true
// });


// productSchema.index({
//     name: "text",
//     category: "text"
// });

// productSchema.index({
//     slug: 1
// }, {
//     unique: true
// });

// productSchema.index({
//     price: 1
// });

// productSchema.index({
//     category: 1
// });

// module.exports = mongoose.model(
//     "Product",
//     productSchema
// );
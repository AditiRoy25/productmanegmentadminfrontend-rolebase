const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,  
      // unique: true,     //  added (prevents duplicate users)
    },

    phone: {
      type: Number,
      required: true,
    },

    // image: {
    //   type: String,
    //   default: "https://www.vecteezy.com/free-png/avatar",
    // },

    password: {
      type: String,
      required: true,
    },
     image: { type: String, default: "" },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isVerified: {       // fixed spelling
      type: Boolean,
      default: false,
    },

    isBlocked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const UserModel = mongoose.model("user", UserSchema);
module.exports = UserModel;
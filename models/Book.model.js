// External modules
const mongoose = require("mongoose"); // MongoDB ODM

// Create the schema (structure) of our db
const bookSchema = mongoose.Schema({
  bookName: {
    type: String,
    required: [true, "Book name is required"],
    minLength: [5, "Book name must be atleast 5 characters long"],
    maxLength: [50, "Book name cannot exceed 50 characters"],
  },
  countInStock: {
    type: Number,
    required: [true, "Stock count is required"],
    min: [1, "Stock should be Atleast 1"],
    max: [255, "Stock should not exceed 255"],
  },
  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [1, "Minimum price is 1 dollar"],
    max: [1000, "Maximum price is 1000 dollar"],
  },
  dateCreated: {
    type: Date,
    default: Date.now,
  },
  image: {
    type: String,
    default: "",
    validate: {
      validator: function (v) {
        if (!v) return true;
        return /^https?:\/\/.+/.test(v);
      },
      message: "Image must be a valid URL",
    },
  },
});

bookSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

bookSchema.set("toJSON", {
  virtuals: true,
});

// Create a Mongoose model, it will be used to create, read, update, and delete books
const BookModel = mongoose.model("Book", bookSchema);

module.exports = BookModel;

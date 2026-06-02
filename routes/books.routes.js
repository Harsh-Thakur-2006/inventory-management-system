// External modules
const express = require("express"); // web server
const BookModel = require("../models/Book.model");
const router = express.Router();
const validationObj = require("../validators/book.validator");

// Create a route that handles POST requests to /books
// create() is async, it returns a promise, so need to be wrapped in async function
// Send back the newly created book with HTTP status 201 (Created)
router.post(
  "/",
  validationObj.createBookValidation,
  validationObj.handleValidationErrors,
  async (req, res) => {
    try {
      const newBook = await BookModel.create(req.body);
      res.status(201).json(newBook);
    } catch (err) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
);

router.get("/", async (req, res) => {
  try {
    const bookList = await BookModel.find();
    res.status(200).send(bookList);
  } catch (err) {
    res.status(400).json({
      message: err.message,
    });
  }
});

router.get(
  "/:id",
  validationObj.idValidation,
  validationObj.handleValidationErrors,
  async (req, res) => {
    try {
      const { id } = req.params;
      const book = await BookModel.findById(id);
      if (book) {
        res.status(200).json(book);
      } else {
        res.status(404).json({
          message: req.t("bookNotFound", { id }),
        });
      }
    } catch (err) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
);

router.delete(
  "/:id",
  validationObj.idValidation,
  validationObj.handleValidationErrors,
  async (req, res) => {
    try {
      const { id } = req.params;
      const deletedBook = await BookModel.findByIdAndDelete(id);
      if (deletedBook) {
        res.status(200).send({
          message: req.t("bookDeletedSuccessfully"),
        });
      } else {
        res.status(404).json({
          message: req.t("bookNotFound", { id }),
        });
      }
    } catch (err) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
);

router.put(
  "/:id",
  validationObj.idValidation,
  validationObj.updateBookValidation,
  validationObj.handleValidationErrors,
  async (req, res) => {
    try {
      const { id } = req.params;
      const updatedBook = await BookModel.findByIdAndUpdate(id, req.body, {
        new: true,
      });
      if (updatedBook) {
        res.status(200).json({
          message: req.t("bookUpdatedSuccessfully"),
          updatedBook,
        });
      } else {
        res.status(400).json({
          message: req.t("bookNotFound", { id }),
        });
      }
    } catch (err) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
);

module.exports = router;

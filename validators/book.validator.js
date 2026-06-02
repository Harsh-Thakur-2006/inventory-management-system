// External modules
const express = require("express"); // web server
const BookModel = require("../models/Book.model");
const router = express.Router();
const { body, validationResult, param } = require("express-validator");

const createBookValidation = [
  body("bookName")
    .notEmpty()
    .withMessage((value, { req }) => req.t("bookNameRequired"))
    .isLength({ min: 5, max: 50 })
    .withMessage((value, { req }) => req.t("bookNameLengthValidation")),

  body("countInStock")
    .notEmpty()
    .withMessage((value, { req }) => req.t("stockCountRequired"))
    .isInt({ min: 1, max: 255 })
    .withMessage((value, { req }) => req.t("stockCountValidation")),

  body("price")
    .notEmpty()
    .withMessage((value, { req }) => req.t("priceRequired"))
    .isFloat({ min: 1, max: 1000 })
    .withMessage((value, { req }) => req.t("priceValidation")),

  body("image")
    .optional()
    .isURL()
    .withMessage((value, { req }) => req.t("imageUrlValidation")),
];

const idValidation = [
  param("id")
    .isMongoId()
    .withMessage((value, { req }) => req.t("invalidBookId")),
];

const updateBookValidation = [
  body("bookName")
    .notEmpty()
    .withMessage((value, { req }) => req.t("bookNameRequired"))
    .isLength({ min: 5, max: 50 })
    .withMessage((value, { req }) => req.t("bookNameLengthValidation")),

  body("countInStock")
    .notEmpty()
    .withMessage((value, { req }) => req.t("stockCountRequired"))
    .isInt({ min: 1, max: 255 })
    .withMessage((value, { req }) => req.t("stockCountValidation")),

  body("price")
    .notEmpty()
    .withMessage((value, { req }) => req.t("priceRequired"))
    .isFloat({ min: 1, max: 1000 })
    .withMessage((value, { req }) => req.t("priceValidation")),

  body("image")
    .optional()
    .isURL()
    .withMessage((value, { req }) => req.t("imageUrlValidation")),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }
  next();
};

module.exports = {
  createBookValidation,
  idValidation,
  updateBookValidation,
  handleValidationErrors,
};

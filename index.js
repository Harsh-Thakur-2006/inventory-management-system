// External modules
const express = require("express"); // web server
const mongoose = require("mongoose"); // MongoDB ODM
require("dotenv").config(); // loads variables from .env into process.env
const bookRouter = require("./routes/books.routes");
const i18next = require("i18next");
const backend = require("i18next-fs-backend");
const middleware = require("i18next-http-middleware");

// Run the express function to create an app and store it's instance in a variable
const app = express();

i18next
  .use(backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: "en",
    backend: {
      loadPath: "locales/{{lng}}.json",
    },
  });

app.use(middleware.handle(i18next));

app.get("/testing", async (req, res) => {
  res.send(req.t("testing"));
});

// Add a middleware to automatically parse json request bodies and puts in req.body
app.use(express.json());

app.use("/books", bookRouter);

const PORT = process.env.PORT || 4000;

// Connect the backend with database using connection string given by mongodb
const connectionString = process.env.CONNECTION_STRING;
mongoose
  .connect(connectionString)
  .then(() => {
    console.log("Connected to database");
    // Make the server to keep listening for incoming requests
    app.listen(PORT, () => {
      console.log(`Server running on port http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

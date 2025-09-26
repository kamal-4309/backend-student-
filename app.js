const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const Routes = require("./routes/routes");

const app = express();
const port = process.env.PORT;
const reacturl = process.env.CLIENT_URL;

// image
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(express.json());
app.use(cors({ origin: reacturl, credentials: true }));

// Routes
app.use("/", Routes);

// not found error
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

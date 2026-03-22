const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const optimizeRoute = require("./routes/optimize");

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/optimize", optimizeRoute);

app.listen(5000, () => {
    console.log("Server running on port 5000");
});

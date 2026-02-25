require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/auth", require("./routes/auth"));
app.use("/user", require("./routes/user"));
app.use("/game", require("./routes/game"));

app.listen(process.env.PORT || 5000, () =>
    console.log("Server running")
);

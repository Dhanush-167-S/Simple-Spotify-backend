const cookieParser = require("cookie-parser");
const express = require("express");
const app = express();
const authRoutes = require("./routes/auth.route.js");
const musicRoutes = require("./routes/music.route.js");

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth/", authRoutes);
app.use("/api/music/", musicRoutes);

module.exports = app;

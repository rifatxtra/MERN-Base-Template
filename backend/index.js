const express = require("express");
require("dotenv").config();
const cors = require("cors");
const DBConnect = require("./config/DBConfig");
const PORT = process.env.PORT || 8080;
const app = express();

DBConnect();

app.use(express.json());
app.use(cors());
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

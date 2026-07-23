// Core Module
const path = require("path");
// External Module
const express = require("express");
const { mongoose } = require("mongoose");
const cors = require('cors');
const DB_PATH =
  "mongodb+srv://root:root@kgcluster.nm6ktwv.mongodb.net/todo?appName=KGCluster";

const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

//Local Module
const todoItemRoter = require("./routes/todoItemsRouter")
const errorsController = require("./controllers/errors");

const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use(cors());
app.use("/api/todo", todoItemRoter);

app.use(errorsController.pageNotFound);

const PORT = 3000;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to Mongo");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to Mongo:", err);
  });

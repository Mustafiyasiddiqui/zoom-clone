import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import { connectToSocket } from "./controllers/socketManager.js";
import cors from "cors";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 8000);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.get("/", (req, res) => {
  return res.json({ hello: "zoom" });
});

const start = async () => {
  app.set("mongo_user");
  const connectionDb = await mongoose.connect(
    "mongodb+srv://mustafiyasheikh14_db_user:RV5xeuEuwoPHOqHl@zoom-clone.mcw92ys.mongodb.net/"
  );
  console.log(`MONGO connected DB host :${connectionDb.connection.host}`);
  server.listen(app.get("port"), () => {
    console.log("app is listening on port 8000");
  });
};

start();

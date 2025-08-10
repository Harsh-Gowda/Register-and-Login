import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./src/helper/dbConnection.js";
import routes from "./router.js";
dotenv.config();
import path from "path";
const __dirname = path.resolve();
const app = express();
let PORT = process.env.PORT;

app.use(express.json()); // To accept json 
app.use(express.urlencoded({ extended: true })); // Form type
app.use(express.static(path.join(__dirname, "public"))); //Path 

routes(app);
connectDB();

app.listen(PORT, () => {
  console.log("Server listening on", PORT);
});

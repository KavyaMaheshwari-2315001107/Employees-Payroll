import express from "express";
import methodOverride from "method-override";
import employeeRoutes from "./routes/employeeRoutes.js";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static("public"));

app.set("view engine", "ejs");

app.use("/", employeeRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
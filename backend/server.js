const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("YOUR_MONGODB_ATLAS_URI")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Employee = mongoose.model("Employee", {
  name: String,
  email: String,
  position: String,
  salary: Number
});

app.get("/employees", async (req, res) => res.json(await Employee.find()));
app.post("/employees", async (req, res) => res.json(await new Employee(req.body).save()));

app.listen(3000, () => console.log("Server running on port 3000"));

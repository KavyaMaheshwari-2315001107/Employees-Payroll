import express from "express";
import { readData, writeData } from "../modules/filehandler.js";

const router = express.Router();

router.get("/", (req, res) => {
  const employees = readData();
  res.render("index", { employees });
});

router.get("/add", (req, res) => {
  res.render("add");
});

router.post("/add", (req, res) => {
  const employees = readData();

  const newEmployee = {
    id: Date.now().toString(),
    name: req.body.name,
    gender: req.body.gender,
    salary: req.body.salary,
    startDate: req.body.startDate,
    department: req.body.department,
    notes: req.body.notes
  };

  employees.push(newEmployee);
  writeData(employees);

  res.redirect("/");
});

router.get("/edit/:id", (req, res) => {
  const employees = readData();
  const employee = employees.find(emp => emp.id === req.params.id);
  res.render("edit", { employee });
});

router.put("/edit/:id", (req, res) => {
  let employees = readData();

  employees = employees.map(emp =>
    emp.id === req.params.id
      ? {
          ...emp,
          name: req.body.name,
          gender: req.body.gender,
          salary: req.body.salary,
          startDate: req.body.startDate,
          department: req.body.department,
          notes: req.body.notes
        }
      : emp
  );

  writeData(employees);
  res.redirect("/");
});

router.delete("/delete/:id", (req, res) => {
  let employees = readData();
  employees = employees.filter(emp => emp.id !== req.params.id);
  writeData(employees);
  res.redirect("/");
});

export default router;
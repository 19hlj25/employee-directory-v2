import express from "express";
import employees from "#db/employees";

const router = express.Router();


router.get("/", (req, res) => {
  res.send(employees);
});

router.post("/", (req, res) => {
  if (!req.body) return res.sendStatus(400);

  const { name } = req.body;
  if (typeof name !== "string" || name.trim() === "") return res.sendStatus(400);

  const nextId =
    employees.length === 0 ? 1 : Math.max(...employees.map((e) => e.id)) + 1;

  const newEmployee = { id: nextId, name: name.trim() };
  employees.push(newEmployee);

  res.status(201).send(newEmployee);
});


router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});


router.get("/:id", (req, res) => {
  const employee = employees.find((e) => e.id === Number(req.params.id));
  
  if (!employee) return res.status(404).send("Employee not found");
  res.send(employee);
});

export default router;
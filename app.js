import express from "express";
import employeesRouter from "./employees.router.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// mount all /employees routes from the router file
app.use("/employees", employeesRouter);

// catch-all error handler (last)
app.use((err, req, res, next) => {
  console.error(err);
  res.sendStatus(500);
});

export default app;
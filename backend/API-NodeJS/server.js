const express = require("express");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 3000;
const db = require("./database");

app.use(express.json());
app.use(cors());
app.get("/tasks", (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post("/tasks", (req, res) => {
  const { name, date_start } = req.body;
  if (!name || !date_start) {
    return res.status(400).json({ error: "Name and date start are required" });
  }

  db.run(
    `INSERT INTO tasks (name, date_start) VALUES (?, ?)`,
    [name, date_start],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, date_start, finished: 0 });
    }
  );
});

app.put("/tasks/:id" , (req,res) => {
const {id} = req.params;
const {name,date_start,finished} = req.body;
console.log("update:",req.body);

 db.run(
    `UPDATE tasks SET name = ?, date_start = ?, finished = ? WHERE id = ?`,
    [name, date_start, finished ? 1 : 0, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Updated successfully", id });
    }
  );
});

app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  console.log("Delete task id:", id);

  db.run(`DELETE FROM tasks WHERE id = ?`, [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Deleted successfully", id });
  });
});

app.listen(PORT, () => {
  console.log(`Server running at ${PORT}`);
});

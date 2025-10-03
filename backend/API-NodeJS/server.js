const express = require("express");
const app = express();
const cors = require("cors");
const PORT = 3000;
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

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

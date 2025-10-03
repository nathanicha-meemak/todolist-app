//ข้อ2
const express = require("express");
const app = express();
const PORT = 3000;


app.get("/task", (req, res) => {
  const { data } = req.query; 

  const result = [
    {
      data: data || null,
      status: data === "yes" ? "success": "fail",
    },
  ];

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

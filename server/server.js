const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Tiger",
  database: "college_management"
});

db.connect(() => console.log("MySQL Connected"));

app.get("/", (req, res) => {
  res.send("Backend running in proper way🚀");  
});
app.get("/api/users", (req, res) => {
  db.query("SELECT id,name,email,role FROM users", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});


app.post("/api/login", (req, res) => {
  console.log("BODY:", req.body);
  if (!req.body) {
    return res.status(400).json({ message: "Request body missing" });
  }

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email or password missing" });
  }

  db.query(
    "SELECT id,name,role,password FROM users WHERE email=?",
    [email],
    (err, result) => {
      if (err) return res.status(500).json({ message: "DB error" });
      if (result.length === 0)
        return res.status(401).json({ message: "User not found" });

      const user = result[0];

      if (String(user.password) !== String(password))
        return res.status(401).json({ message: "Invalid password" });

      res.json({
        message: "Login successful",
        id: user.id,
        name: user.name,
        role: user.role
      });
    }
  );
});


app.listen(5000, () =>
  console.log("Server running on port 5000")
);





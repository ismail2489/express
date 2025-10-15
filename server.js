const express = require("express");
const path = require("path");
const app = express();

// ---------- Custom Middleware ----------
const checkWorkingHours = (req, res, next) => {
  const date = new Date();
  const day = date.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6
  const hour = date.getHours();

  const isWorkingDay = day >= 1 && day <= 5; // Monday–Friday
  const isWorkingHour = hour >= 9 && hour < 17; // 9am–5pm

  if (isWorkingDay && isWorkingHour) {
    next();
  } else {
    res.send("<h1>Sorry, our website is only available during working hours (Mon–Fri, 9:00–17:00).</h1>");
  }
};

// ---------- Middleware setup ----------
app.use(checkWorkingHours);
app.use(express.static(path.join(__dirname, "public"))); // for CSS

// ---------- Routes ----------
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "home.html"));
});

app.get("/services", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "services.html"));
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "contact.html"));
});

// ---------- Start Server ----------
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

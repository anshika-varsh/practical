const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const app = express();
app.use(express.json());
app.use(cookieParser());

app.use(
  session({
    secret: "123456789",
    resave: false,
    saveUninitialized: true,
  })
);
app.get("/", (req, res) => {
  res.send("Welcome to Student Exam Portal");
});
app.post("/login", (req, res) => {
  const { username, role } = req.body;
  req.session.user = {
    username,
    role,
  };
  res.cookie("role", role);

  res.send("Login Successful");
});

app.get("/dashboard", (req, res) => {
  if (!req.session.user) {
    return res.send("Please login first");
  }

  res.send(
    `Welcome ${req.session.user.username}, you are logged in as ${req.session.user.role}`
  );
});

app.get("/admin", (req, res) => {
  if (!req.session.user) {
    return res.send("Please login first");
  }

  if (req.session.user.role !== "admin") {
    return res.send("Access Denied");
  }

  res.send("Welcome to Admin Panel");
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("role");
    res.send("Logout Successful");
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
const express = require("express");
const router = express.Router();

router.post("/register", (req, res) => {
  res.json({ message: "Register berhasil" });
});

router.post("/login", (req, res) => {
  res.json({ message: "Login berhasil", token: "jwt-token-example" });
});

module.exports = router;
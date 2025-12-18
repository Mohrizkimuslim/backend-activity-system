module.exports = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ message: "Token tidak ada" });
  }

  // simulasi decode JWT
  req.user = { id: 1, role: "admin" }; 
  next();
};
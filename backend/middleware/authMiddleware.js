const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const token = req.headers["authorization"];

  if (!token) {
    return res.send("Access denied! No token provided.");
  }

  try {
    const verified = jwt.verify(
      token,
      process.env.JWT_SECRET || "secretkey"
    );

    req.user = verified; // store user info in request
    next(); // continue to next function
  } catch (error) {
    res.send("Invalid token!");
  }
}

module.exports = authMiddleware;
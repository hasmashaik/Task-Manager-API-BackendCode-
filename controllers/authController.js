import jwt from "jsonwebtoken";

export const login = (req, res) => {

  const { email } = req.body;

  const token = jwt.sign(
    { email: email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token: token
  });
};
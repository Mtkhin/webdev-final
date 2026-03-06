import jwt from "jsonwebtoken";

export function verifyToken(req) {
  const authHeader = req.headers.get("authorization");

  if (!authHeader) {
    throw new Error("401");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (err) {
    throw new Error("401");
  }
}

export function requireRole(user, role) {
  if (!user || user.role !== role) {
    throw new Error("403");
  }
}
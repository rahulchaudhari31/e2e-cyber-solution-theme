import { validationResult } from "express-validator";

export function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      ok: false,
      message: "Please correct the highlighted fields.",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }
  next();
}

export function blockHoneypot(req, res, next) {
  if (typeof req.body?.website === "string" && req.body.website.trim()) {
    return res.status(200).json({
      ok: true,
      message: "Message received. We will get back to you shortly.",
    });
  }
  next();
}

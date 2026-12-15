import { Router } from "express";
import rateLimit from "express-rate-limit";
import { body } from "express-validator";
import { allServices } from "../data/services.js";
import { submitContact } from "../controllers/contactController.js";
import { blockHoneypot, validate } from "../middleware/validate.js";

const router = Router();
const serviceSlugs = new Set(allServices.map((service) => service.slug));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      ok: false,
      message: "Too many contact requests. Please try again in 15 minutes.",
    });
  },
});

router.post(
  "/",
  contactLimiter,
  blockHoneypot,
  [
    body("name")
      .trim()
      .isLength({ min: 2, max: 80 })
      .withMessage("Name must be between 2 and 80 characters."),
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),
    body("phone").optional({ checkFalsy: true }).trim(),
    body("service")
      .trim()
      .isIn([...serviceSlugs])
      .withMessage("Select a valid service."),
    body("message")
      .trim()
      .isLength({ min: 10, max: 2000 })
      .withMessage("Message must be between 10 and 2000 characters."),
    body("website").optional().trim(),
    validate,
  ],
  submitContact
);

export default router;

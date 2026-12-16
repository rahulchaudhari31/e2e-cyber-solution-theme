import { Router } from "express";
import { body } from "express-validator";
import { allServices } from "../data/services.js";
import { submitContact } from "../controllers/contactController.js";
import { blockHoneypot, validate } from "../middleware/validate.js";

const router = Router();
const serviceSlugs = new Set(allServices.map((service) => service.slug));
const clean = (value) => value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();

router.post(
  "/",
  blockHoneypot,
  [
    body("name")
      .trim()
      .customSanitizer(clean)
      .isLength({ min: 2, max: 80 })
      .withMessage("Name must be between 2 and 80 characters."),
    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email address.")
      .normalizeEmail(),
    body("phone")
      .optional({ checkFalsy: true })
      .trim()
      .customSanitizer(clean)
      .isLength({ max: 40 })
      .withMessage("Phone number is too long."),
    body("service")
      .trim()
      .isIn([...serviceSlugs])
      .withMessage("Select a valid service."),
    body("message")
      .trim()
      .customSanitizer((value) => value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
      .isLength({ min: 10, max: 2000 })
      .withMessage("Message must be between 10 and 2000 characters."),
    body("website").optional().trim(),
    validate,
  ],
  submitContact
);

export default router;

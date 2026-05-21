import express from "express";

import {
  register,
  login,
  refreshAccessToken,
  logout
} from "../controllers/authController.js";

import { body } from "express-validator";

const router = express.Router();

router.post(
  "/register",
  [
    body("email")
      .isEmail()
      .withMessage("Valid email required"),

    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters")
  ],
  register
);

router.post(
  "/login",
  [
    body("email").isEmail(),

    body("password").notEmpty()
  ],
  login
);

router.post("/refresh", refreshAccessToken);

router.post("/logout", logout);

export default router;
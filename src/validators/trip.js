import Trip from "../models/trips";
import { body } from "express-validator";

export const createTripValidator = [
  body("user").notEmpty().withMessage("user is required"),
  body("title").notEmpty().withMessage("Title is required"),
  body("description")
    .isArray({ min: 1 })
    .withMessage("Description is required"),
  body("destination").notEmpty().withMessage("destination is required"),
  body("startDate").notEmpty().withMessage("Start date is required"),
  body("endDate").notEmpty().withMessage("End date is required"),
  body("name").optional().withMessage("Name is required"),
  body("spent").optional().withMessage("Spent amount is reqired"),
  body("total").optional().withMessage("Total amount is required"),
];

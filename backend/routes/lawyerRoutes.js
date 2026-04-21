import express from "express";
import { addLawyer, getLawyers } from "../controllers/lawyerController.js";

const router = express.Router();

router.post("/", addLawyer);   // for form submit
router.get("/", getLawyers);   // for browser + listing

export default router;
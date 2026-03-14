import express from "express";
import rateLimiter from "../middleware/ratelimiter.js";
import { getData } from "../controllers/data.controller.js";

const router = express.Router();

router.get("/", rateLimiter, getData);

export default router;
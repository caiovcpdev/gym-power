import { Router } from "express";
import { CheckinController } from "../controllers/checkinController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authMiddleware, CheckinController.getAllCheckins);
router.get("/:id", authMiddleware, CheckinController.getCheckinById);
router.post("/",authMiddleware, CheckinController.createCheckin);


export default router
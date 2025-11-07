import { Router } from "express";
import { UserController } from "../controllers/userController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = Router();

router.get("/", authMiddleware,UserController.getAllProfessores);
router.get("/:id", authMiddleware,UserController.getUserById);

export default router;
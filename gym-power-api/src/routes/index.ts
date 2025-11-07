import { Router } from "express";
import userRoutes from "./userRoutes";
import checkinRoute from "./checkinRoute";

const router = Router();

router.use("/users", userRoutes);
router.use("/checkins", checkinRoute)

export default router;
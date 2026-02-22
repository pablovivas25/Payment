import { Router } from "express";
import { UserController } from "../controllers/UserController.js";
import {createUserValidator,updateBalanceValidator} from "../../validators/userValidator.js";
import { validate } from "../middleware/validate.js";

const router = Router();
const userController = new UserController();

router.post("/", createUserValidator,validate, userController.create);
router.put("/",updateBalanceValidator,validate,  userController.updateBalance);
router.get("/:id", userController.findById);

export default router;

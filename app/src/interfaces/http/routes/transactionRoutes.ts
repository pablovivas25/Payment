import { Router } from "express";
import { TransactionController } from "../controllers/TransactionController.js";
import {validate} from "../middleware/validate.js";
import {createTransactionValidator} from "../../validators/transactionValidator.js";

const router = Router();
const transactionController = new TransactionController();

router.post("/",createTransactionValidator,validate, transactionController.create);

export default router;

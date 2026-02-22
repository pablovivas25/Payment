import { body } from "express-validator";

export const createTransactionValidator = [
   body('fromUserId')
      .isInt()
      .withMessage('From user ID must be an integer'),
   body('toUserId')
      .isInt()
      .withMessage('To user ID must be an integer'),
   body('amount')
      .isFloat({ min: 0 })
      .withMessage('Amount must be a non-negative number'),
];

import { body } from 'express-validator';


export const createUserValidator = [
   body('email')
      .isEmail()
      .withMessage('Invalid email'),
   body('balance')
      .isFloat({ min: 0 })
      .withMessage('Balance must be a non-negative number'),
];

export const updateBalanceValidator = [
   body('amount')
      .isFloat({ min: 0 })
      .withMessage('Amount must be a non-negative number'),
];
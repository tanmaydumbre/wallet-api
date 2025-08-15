import express from 'express';
import { sql } from '../config/db.js';
import {createTransaction, deleteTransaction,getSummaryByUserId, getTransactionsByUserID} from "../controllers/transactionsController.js"
const router = express.Router();


router.get('/:userId', getTransactionsByUserID);

router.post('/', createTransaction);
   
router.delete('/:id', deleteTransaction);

router.get('/summary/:user_id', getSummaryByUserId)


export default router;
    
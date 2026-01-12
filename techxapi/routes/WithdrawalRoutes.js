const express = require("express");
const withdrawalRouter = express.Router();


// import functions from marketerController
const {  requestWithdrawal, verifyWithdrawal, updateWithdrawalStatus, getUserWithdrawals, getAllWithdrawals, getMarketerWithdrawals, getStudentWithdrawals } = require("../controllers/withdrawalController");
const { authMiddleware, adminMiddleware, superAdminMiddleware } = require("../utils/authMiddleware");


// define the routes
withdrawalRouter.put('/update-status', authMiddleware, adminMiddleware, updateWithdrawalStatus);
withdrawalRouter.get('/dashboard/withdrawal-history', authMiddleware, adminMiddleware, getAllWithdrawals);
withdrawalRouter.get('/dashboard/withdrawal-history/marketer', authMiddleware, adminMiddleware, getMarketerWithdrawals);
withdrawalRouter.get('/dashboard/withdrawal-history/student', authMiddleware, adminMiddleware, getStudentWithdrawals);
withdrawalRouter.post('/', authMiddleware, requestWithdrawal);
withdrawalRouter.post('/verify-token', authMiddleware, verifyWithdrawal);
withdrawalRouter.get('/:id/withdrawal-history',authMiddleware, getUserWithdrawals);


module.exports = withdrawalRouter;


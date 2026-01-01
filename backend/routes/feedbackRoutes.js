import express from 'express';
import { submitFeedback, getFeedbacks, updateFeedback, deleteFeedback } from '../controllers/feedbackController.js';

const router = express.Router();

router.post('/feedback', submitFeedback);
router.get('/feedbacks', getFeedbacks);
router.put('/updatefeedback/:id', updateFeedback);
router.delete('/feedback/:id', deleteFeedback);

export default router;

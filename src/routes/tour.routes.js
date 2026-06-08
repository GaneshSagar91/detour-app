import express from 'express';
import {
  checkForTour,
  createTour,
  deleteTour,
  getAllTours,
  getTour,
  updateTour,
  validateId,
} from '../controllers/tours.controller.js';

const router = express.Router();

router.route('/').get(getAllTours).post(createTour);

router.param('id', validateId);
router.param('id', checkForTour);
router.route('/:id').get(getTour).delete(deleteTour).patch(updateTour);

export default router;

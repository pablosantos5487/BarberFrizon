import { Router } from 'express';
import { submitLimiter } from '../middlewares/rateLimit.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getProfessionals, getServices, getTestimonials } from '../controllers/catalog.controller.js';
import { postBooking } from '../controllers/booking.controller.js';
import { postContact } from '../controllers/contact.controller.js';

const router = Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));

router.get('/services', getServices);
router.get('/professionals', getProfessionals);
router.get('/testimonials', getTestimonials);

router.post('/bookings', submitLimiter, asyncHandler(postBooking));
router.post('/contacts', submitLimiter, asyncHandler(postContact));

export default router;

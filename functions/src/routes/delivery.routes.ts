import { Router } from 'express';
import { DeliveryController } from '../controllers/delivery.controller';
import { verifyAuthToken } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

// Pricing quote calculation (public or authenticated)
router.post('/quote', DeliveryController.calculateQuote);

// Transporter matching discovery
router.post('/match-transporters', verifyAuthToken, DeliveryController.findTransporters);

// Create delivery request (Customers only)
router.post('/', verifyAuthToken, requireRole(['customer', 'admin']), DeliveryController.createRequest);

// List current customer's deliveries
router.get('/my', verifyAuthToken, requireRole(['customer', 'admin']), DeliveryController.getCustomerDeliveries);

// Get single delivery detail with tracking & status history
router.get('/:id', verifyAuthToken, DeliveryController.getDeliveryDetails);

// Cancel delivery request
router.post('/:id/cancel', verifyAuthToken, DeliveryController.cancelRequest);

// Submit rating & review for completed delivery
router.post('/:id/rate', verifyAuthToken, requireRole(['customer', 'admin']), DeliveryController.rateDelivery);

export default router;

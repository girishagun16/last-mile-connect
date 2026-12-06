import { Router } from 'express';
import { TransporterController } from '../controllers/transporter.controller';
import { verifyAuthToken } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

// Update service area & availability
router.put('/profile', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.updateProfile);

// Add or update vehicle
router.post('/vehicle', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.addOrUpdateVehicle);

// View open delivery requests available to accept
router.get('/available-requests', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.getAvailableRequests);

// Accept a delivery request
router.post('/requests/:id/accept', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.acceptRequest);

// Update status along delivery pipeline
router.post('/requests/:id/status', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.updateStatus);

// Push real-time GPS telemetry
router.post('/requests/:id/location', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.pushLiveLocation);

// Transporter's assigned deliveries
router.get('/my-deliveries', verifyAuthToken, requireRole(['transporter', 'admin']), TransporterController.getMyDeliveries);

export default router;

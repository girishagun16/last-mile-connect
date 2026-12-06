import { Router } from 'express';
import { AdminController } from '../controllers/admin.controller';
import { verifyAuthToken } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/role.middleware';

const router = Router();

// Admin-only protected routes
router.use(verifyAuthToken, requireRole(['admin']));

router.get('/stats', AdminController.getPlatformStats);
router.get('/users', AdminController.listUsers);
router.post('/transporters/:transporterId/verify', AdminController.verifyTransporter);
router.get('/deliveries', AdminController.listAllDeliveries);

export default router;

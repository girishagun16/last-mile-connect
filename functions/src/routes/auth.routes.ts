import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { verifyAuthToken } from '../middleware/auth.middleware';

const router = Router();

// Register user profile
router.post('/register', AuthController.registerProfile);

// Get current user profile
router.get('/profile', verifyAuthToken, AuthController.getProfile);

export default router;

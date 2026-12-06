import { Request, Response, NextFunction } from 'express';
import { auth, db } from '../utils/firebase';

export interface AuthenticatedRequest extends Request {
  user?: {
    uid: string;
    email?: string;
    role?: 'customer' | 'transporter' | 'admin';
    name?: string;
    district?: string;
  };
}

export async function verifyAuthToken(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ success: false, message: 'Missing or malformed Bearer token.' });
      return;
    }

    const token = authHeader.split('Bearer ')[1];
    const decoded = await auth.verifyIdToken(token);

    // Fetch user profile from Firestore to obtain role & location context
    const userDoc = await db.collection('users').doc(decoded.uid).get();
    const userData = userDoc.data();

    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      role: userData?.role || 'customer',
      name: userData?.name || decoded.name || 'User',
      district: userData?.district || ''
    };

    next();
  } catch (error: any) {
    console.error('Authentication Error:', error);
    res.status(401).json({
      success: false,
      message: 'Unauthorized: Invalid or expired authentication token.'
    });
  }
}

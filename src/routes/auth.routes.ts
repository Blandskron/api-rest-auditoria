import { Router } from 'express';
import { loginController } from '../controllers/auth.controller';


const router = Router();

/**
 * @route POST /api/auth/login
 * @description Authenticates a user and returns a JWT.
 * @access Public
 */
router.post('/login', loginController);
export default router;

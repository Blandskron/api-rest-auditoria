import { Router } from 'express';
import { authenticate, requireAdmin } from '../middlewares/auth.middleware';
import { profileController, allUsersController, changeRoleController } from '../controllers/user.controller';


const router = Router();

/**
 * @route GET /api/users/me
 * @description Returns the authenticated user's profile.
 * @access Private
 */
router.get('/me', authenticate, profileController);

/**
 * @route GET /api/users
 * @description Returns a list of all users (admin only).
 * @access Private (Admin)
 */
router.get('/', authenticate, requireAdmin, allUsersController);

/**
 * @route PUT /api/users/:id/role
 * @description Updates the role of a user by ID (admin only).
 * @access Private (Admin)
 */
router.put('/:id/role', authenticate, requireAdmin, changeRoleController);

export default router;

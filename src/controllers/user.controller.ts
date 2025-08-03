import { Request, Response } from 'express';
import { getProfile, getAllUsers, changeUserRole } from '../services/user.service';


/**
 * @controller UserController
 * @route GET /api/users/me
 * @description Returns the profile of the authenticated user.
 * @access Private
 * 
 * @returns {200} JSON user profile
 */
export async function profileController(req: Request, res: Response) {
  const user = await getProfile((req as any).user.id);
  res.json(user);
}

/**
 * @controller UserController
 * @route GET /api/users
 * @description Returns a list of all users. Admin access required.
 * @access Private (Admin only)
 * 
 * @returns {200} JSON array of users
 */
export async function allUsersController(req: Request, res: Response) {
  const users = await getAllUsers();
  res.json(users);
}

/**
 * @controller UserController
 * @route PUT /api/users/:id/role
 * @description Changes the role of a user. Admin access required.
 * @access Private (Admin only)
 * 
 * @param {number} req.params.id - ID of the user to modify
 * @param {string} req.body.role - New role to assign
 * 
 * @returns {200} JSON with updated user and message
 */
export async function changeRoleController(req: Request, res: Response) {
  const { id } = req.params;
  const { role } = req.body;
  const user = await changeUserRole(parseInt(id), role);
  res.json({ message: 'Rol actualizado', user });
}

import { Request, Response } from 'express';
import { login } from '../services/auth.service';

/**
 * @controller AuthController
 * @route POST /api/auth/login
 * @description Handles user login by verifying credentials and returning a signed JWT.
 * @access Public
 *
 * @param {string} req.body.username - Username of the user
 * @param {string} req.body.password - Password of the user
 * 
 * @returns {200} JSON with JWT if authentication is successful
 * @returns {401} Unauthorized if credentials are invalid
 */
export async function loginController(req: Request, res: Response) {
  const { username, password } = req.body;
  const token = await login(username, password);
  if (!token) return res.status(401).json({ message: 'Credenciales inválidas' });
  res.json({ token });
}

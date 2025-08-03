import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export interface JwtPayload {
  id: number;
  role: string;
}

/**
 * @middleware authenticate
 * @description Validates JWT from Authorization header and attaches payload to request.
 * @access Private
 * 
 * @returns {401} If token is missing
 * @returns {403} If token is invalid
 */
export function authenticate(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Token requerido' });

  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    (req as any).user = decoded;
    next();
  } catch {
    return res.status(403).json({ message: 'Token inválido' });
  }
}

/**
 * @middleware requireAdmin
 * @description Ensures that the authenticated user has an admin role.
 * @access Private (Admin only)
 * 
 * @returns {403} If user is not admin
 */
export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const user = (req as any).user as JwtPayload;
  if (user.role !== 'admin') return res.status(403).json({ message: 'Solo admin' });
  next();
}

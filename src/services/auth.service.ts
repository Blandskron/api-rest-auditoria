import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET!;

/**
 * @service login
 * @description Authenticates a user by username and password, and returns a signed JWT.
 * 
 * @param {string} username - The username of the user
 * @param {string} password - The plain-text password of the user
 * 
 * @returns {string | null} JWT if credentials are valid, otherwise null
 */
export async function login(username: string, password: string) {
  const user = await prisma.user.findUnique({ where: { username } });
  if (!user || user.password !== password) return null;

  const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  return token;
}

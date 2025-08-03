import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * @service getProfile
 * @description Retrieves the profile of a user by their ID.
 * 
 * @param {number} userId - ID of the user
 * @returns {Promise<User | null>} The user object or null if not found
 */
export async function getProfile(userId: number) {
  return await prisma.user.findUnique({ where: { id: userId } });
}

/**
 * @service getAllUsers
 * @description Retrieves all users from the database.
 * 
 * @returns {Promise<User[]>} List of all users
 */
export async function getAllUsers() {
  return await prisma.user.findMany();
}

/**
 * @service changeUserRole
 * @description Updates the role of a user by ID.
 * 
 * @param {number} id - ID of the user
 * @param {string} role - New role to assign
 * @returns {Promise<User>} The updated user object
 */
export async function changeUserRole(id: number, role: string) {
  return await prisma.user.update({ where: { id }, data: { role } });
}

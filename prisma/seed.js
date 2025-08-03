"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const users = [
        { username: 'admin', password: 'admin123', role: 'admin' },
        { username: 'user1', password: 'pass123', role: 'user' },
        { username: 'user2', password: 'pass123', role: 'user' },
        { username: 'user3', password: 'pass123', role: 'user' },
        { username: 'user4', password: 'pass123', role: 'user' },
        { username: 'user5', password: 'pass123', role: 'user' },
        { username: 'user6', password: 'pass123', role: 'user' },
        { username: 'user7', password: 'pass123', role: 'user' },
        { username: 'user8', password: 'pass123', role: 'user' },
        { username: 'user9', password: 'pass123', role: 'user' },
    ];
    for (const user of users) {
        await prisma.user.upsert({
            where: { username: user.username },
            update: {},
            create: user,
        });
    }
    console.log('✅ Usuarios insertados');
}
main()
    .catch(e => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});

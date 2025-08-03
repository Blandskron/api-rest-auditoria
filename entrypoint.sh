#!/bin/sh

echo "🛠 Ejecutando migraciones..."
npx prisma migrate deploy

echo "🌱 Ejecutando seed..."
npx ts-node dist/prisma/seed.js || echo "⚠️ Seed no encontrado o falló"

echo "🚀 Iniciando servidor..."
node dist/src/server.js

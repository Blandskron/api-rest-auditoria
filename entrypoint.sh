#!/bin/sh

echo "🛠 Ejecutando migraciones..."
npx prisma migrate deploy

echo "🌱 Ejecutando seed..."
npx prisma db seed

echo "🚀 Iniciando servidor..."
node dist/server.js

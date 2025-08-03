FROM node:18-alpine

WORKDIR /app

# Copiar dependencias y config primero
COPY package*.json ./
COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src
COPY entrypoint.sh ./entrypoint.sh

# Instalar dependencias
RUN npm install
RUN npm install -D typescript ts-node

# Generar Prisma Client
RUN npx prisma generate

# Compilar todo el código TS (incluye src + prisma/seed.ts)
RUN npx tsc

# Dar permisos al script
RUN chmod +x entrypoint.sh

# Puerto expuesto
EXPOSE 3000

# Entrypoint
ENTRYPOINT ["./entrypoint.sh"]

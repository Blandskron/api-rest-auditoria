FROM node:18-alpine

WORKDIR /app

# Copiar archivos necesarios primero
COPY package*.json ./
COPY tsconfig.json ./
COPY prisma ./prisma
COPY src ./src
COPY entrypoint.sh ./entrypoint.sh

# Instalación de dependencias
RUN npm install
RUN npm install -D typescript ts-node

# Generar Prisma Client
RUN npx prisma generate

# Compilar TypeScript a JavaScript
RUN npx tsc

# Dar permisos al script de arranque
RUN chmod +x entrypoint.sh

# Exponer puerto
EXPOSE 3000

# Usar el script como entrypoint
ENTRYPOINT ["./entrypoint.sh"]

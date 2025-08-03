import app from './app';
import dotenv from 'dotenv';

dotenv.config();

/**
 * @entrypoint Server
 * @description Bootstraps the Express application and starts the HTTP server.
 */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

import express from 'express';
import cors from 'cors';
import path from 'path';

import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';

import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './swagger';

const app = express();
app.use(cors());
app.use(express.json());

/**
 * @route GET /api-docs
 * @description Serves interactive Swagger UI for API documentation.
 */
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

/**
 * @route GET /swagger.json
 * @description Serves the OpenAPI specification in JSON format.
 */
app.get('/swagger.json', (req, res) => {
  res.json(swaggerDocument);
});

/**
 * @route GET /docs
 * @description Serves ReDoc documentation using the Swagger spec.
 */
app.get('/docs', (_req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>ReDoc - Documentación de API</title>
        <meta charset="utf-8"/>
        <link rel="icon" href="https://redoc.ly/favicon.ico" />
        <style>body { margin: 0; padding: 0; }</style>
      </head>
      <body>
        <redoc spec-url='/swagger.json'></redoc>
        <script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
      </body>
    </html>
  `);
});

/**
 * @route /api/auth
 * @description Routes for authentication logic.
 */
app.use('/api/auth', authRoutes);

/**
 * @route /api/users
 * @description Routes for user management and role updates.
 */
app.use('/api/users', userRoutes);

export default app;

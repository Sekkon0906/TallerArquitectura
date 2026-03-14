import express from 'express';
import riotPointRoutes from './infrastructure/routes/riotPointsRoutes.js';
import { riotPointController } from './infrastructure/config/container.js';
const app = express();
app.use(express.json());

app.use('/api', riotPointRoutes(riotPointController));

export default app;
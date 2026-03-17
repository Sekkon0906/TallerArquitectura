import express from "express";
import riotPointRoutes from "./infrastructure/routes/riotPointsRoutes.js";
import radianitePointRoutes from "./infrastructure/routes/radianitePointsRoutes.js";
import { riotPointController, radianitePointController } from "./infrastructure/config/container.js";

const app = express();
app.use(express.json());

app.use("/api", riotPointRoutes(riotPointController));
app.use("/api", radianitePointRoutes(radianitePointController));

export default app;
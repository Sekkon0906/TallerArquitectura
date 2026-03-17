import { Router } from "express";

export default function riotPointRoutes(controller) {
  const router = Router();

  router.post("/riotPoints", (req, res) => controller.create(req, res));
  router.get("/riotPoints", (req, res) => controller.getAll(req, res));

  return router;
}
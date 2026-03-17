import { Router } from "express";

export default function radianitePointRoutes(controller) {
  const router = Router();

  router.post("/radianitePoints", (req, res) => controller.create(req, res));
  router.get("/radianitePoints", (req, res) => controller.getAll(req, res));

  return router;
}
import { Request, Response } from "express";
import { aresService } from "../services/areas.service";

export async function getAreas(req: Request, res: Response) {
  try {
    const result = await aresService.getAreas();

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
}

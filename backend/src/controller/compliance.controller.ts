import { Request, Response } from "express";
import { complianceService } from "../services/compliance.service";

export async function getComplianceAreaController(req: Request, res: Response) {
  try {
    const from = req.query.from as string | undefined;
    const to = req.query.to as string | undefined;

    const areas = req.query.areas
      ? (req.query.areas as string).split(",").map(Number)
      : undefined;

    const result = await complianceService.getComplianceArea({
      from,
      to,
      areas,
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
}

export async function getComplianceProductAreaController(
  req: Request,
  res: Response,
) {
  try {
    const from = req.query.from as string | undefined;
    const to = req.query.to as string | undefined;

    const areas = req.query.areas
      ? (req.query.areas as string).split(",").map(Number)
      : undefined;

    const result = await complianceService.getComplianceProductAndArea({
      from,
      to,
      areas,
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "internal server error" });
  }
}

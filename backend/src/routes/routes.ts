import { Router } from "express";
import {
  getComplianceAreaController,
  getComplianceProductAreaController,
} from "../controller/compliance.controller";
import { getAreas } from "../controller/areas.controller";

const router = Router();

router.get("/compliance/areas", getComplianceAreaController);
router.get("/compliance/products/areas", getComplianceProductAreaController);

router.get("/areas", getAreas);

export default router;

import {
  getComplianceByArea,
  getComplianceByProductAndArea,
} from "../repositories/compliance.repository";
import { Params } from "../types/types";

export const complianceService = {
  async getComplianceArea({ from, to, areas }: Params) {
    const data = await getComplianceByArea({ from, to, areas });

    return {
      success: true,
      data,
    };
  },
  async getComplianceProductAndArea({ from, to, areas }: Params) {
    const data = await getComplianceByProductAndArea({ from, to, areas });

    return {
      success: true,
      data,
    };
  },
};

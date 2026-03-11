import { getAreas } from "../repositories/areas.repository";

export const aresService = {
  async getAreas() {
    const data = await getAreas();

    return {
      success: true,
      data,
    };
  },
};

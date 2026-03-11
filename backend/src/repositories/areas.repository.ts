import { db } from "../db/db";

export const getAreas = async () => {
  const query = `
    SELECT area_id, area_name FROM store_area
  `;

  const [rows] = await db.query(query);

  return rows;
};

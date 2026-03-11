import { db } from "../db/db";
import { Params } from "../types/types";

export const getComplianceByArea = async ({ from, to, areas }: Params) => {
  let query = `
         SELECT 
            sa.area_name,
            ROUND(SUM(r.compliance) / COUNT(*) * 100, 2) AS compliance_rate
        FROM report_product r
        JOIN store s ON r.store_id = s.store_id
        JOIN store_area sa ON s.area_id = sa.area_id
    `;
  const conditions: string[] = [];
  const params: any[] = [];

  if (from && to) {
    conditions.push(`r.tanggal BETWEEN ? AND ?`);
    params.push(from, to);
  }

  if (areas) {
    conditions.push(`sa.area_id IN (?)`);
    params.push(areas);
  }

  if (conditions.length > 0) {
    query += ` WHERE ` + conditions.join(" AND ");
  }

  query += ` GROUP BY sa.area_name`;

  const [rows] = await db.query(query, params);

  return rows;
};

export const getComplianceByProductAndArea = async ({
  from,
  to,
  areas,
}: Params) => {
  let query = `
    SELECT 
      pb.brand_name,
      sa.area_name,
      ROUND(SUM(r.compliance) / COUNT(*) * 100, 2) AS compliance_rate
    FROM report_product r
    JOIN store s ON r.store_id = s.store_id
    JOIN store_area sa ON s.area_id = sa.area_id
    JOIN product p ON r.product_id = p.product_id
    JOIN product_brand pb ON p.brand_id = pb.brand_id
  `;

  const conditions: string[] = [];
  const params: any[] = [];

  if (from && to) {
    conditions.push(`r.tanggal BETWEEN ? AND ?`);
    params.push(from, to);
  }

  if (areas && areas.length > 0) {
    conditions.push(`sa.area_id IN (?)`);
    params.push(areas);
  }

  if (conditions.length) {
    query += ` WHERE ` + conditions.join(" AND ");
  }

  query += `
    GROUP BY pb.brand_name, sa.area_name
    ORDER BY pb.brand_name
  `;

  const [rows] = await db.query(query, params);

  return rows;
};

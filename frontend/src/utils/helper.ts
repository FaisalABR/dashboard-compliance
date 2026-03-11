import { ComplianceByAreaAndBrandData } from "../types/entity";

export function pivotCompliance(data: ComplianceByAreaAndBrandData[]) {
  const areas = [...new Set(data.map((d) => d.area_name))];

  const brands: any = {};

  data.forEach((item) => {
    if (!brands[item.brand_name]) {
      brands[item.brand_name] = { brand_name: item.brand_name };
    }

    brands[item.brand_name][item.area_name] = item.compliance_rate;
  });

  return {
    areas,
    rows: Object.values(brands),
  };
}

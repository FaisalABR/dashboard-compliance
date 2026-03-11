export type ComplianceByAreaAndBrandData = {
  brand_name: string;
  area_name: string;
  compliance_rate: number;
};

export type Area = {
  area_id: number;
  area_name: string;
};

export type ComplianceByAreaData = {
  area_name: string;
  compliance_rate: number;
};

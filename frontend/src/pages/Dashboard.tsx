import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";

import { getComplianceArea, getComplianceStore } from "../api/complianceApi";
import { useCompliance } from "../hooks/useCompliance";

import ComplianceBarChart from "../components/ComplianceBarChart";
import ComplianceTable from "../components/ComplianceTable";
import FilterPanel from "../components/FilterPanel";

export default function Dashboard() {
  const [params] = useSearchParams();

  const filters = useMemo(() => {
    const areasParam = params.get("areas");

    return {
      from: params.get("from"),
      to: params.get("to"),
      areas: areasParam ? areasParam.split(",").map(Number) : undefined,
    };
  }, [params]);

  const { data: areaData } = useCompliance(getComplianceArea, filters);

  const { data: storeData } = useCompliance(getComplianceStore, filters);

  return (
    <div className="dashboard">
      <h1>Compliance Dashboard</h1>

      <FilterPanel />

      <section className="card">
        <h2>Compliance by Area</h2>
        <ComplianceBarChart data={areaData} />
      </section>

      <section className="card">
        <h2>Compliance by Brand & Area</h2>
        <ComplianceTable data={storeData} />
      </section>
    </div>
  );
}

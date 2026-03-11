import { ComplianceByAreaAndBrandData } from "../types/entity";
import { pivotCompliance } from "../utils/helper";

export default function ComplianceTable({
  data,
}: {
  data: ComplianceByAreaAndBrandData[];
}) {
  const { areas, rows } = pivotCompliance(data);

  const getCellClass = (value: number | undefined) => {
    if (value === undefined) return "cell-value cell-value--na";
    if (value >= 75) return "cell-value cell-value--high";
    if (value >= 50) return "cell-value cell-value--mid";
    return "cell-value cell-value--low";
  };

  return (
    <div className="compliance-table-wrapper">
      <table className="compliance-table">
        <thead>
          <tr>
            <th>Brand</th>
            {areas.map((area) => (
              <th key={area}>{area}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row: any) => (
            <tr key={row.brand_name}>
              <td>{row.brand_name}</td>
              {areas.map((area) => (
                <td key={area} className={getCellClass(row[area])}>
                  {row[area] !== undefined ? `${row[area]}%` : "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

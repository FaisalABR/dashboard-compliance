import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { ComplianceByAreaData } from "../types/entity";

type Props = {
  data: ComplianceByAreaData[];
};

export default function ComplianceBarChart({ data }: Props) {
  return (
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
          <XAxis
            dataKey="area_name"
            tick={{ fontSize: 12, fill: "#666" }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#666" }}
            tickLine={false}
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
          />
          <Tooltip formatter={(value) => [`${value}%`, "Compliance"]} />
          <Bar dataKey="compliance_rate" fill="#4f46e5" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

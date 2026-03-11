import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { getAreas } from "../api/areaApi";
import AreaDropdown from "./AreaDropdown";
import { Area } from "../types/entity";

export default function FilterPanel() {
  const [params, setParams] = useSearchParams();

  const [areas, setAreas] = useState<Area[]>([]);

  const [from, setFrom] = useState<string>(params.get("from") || "");
  const [to, setTo] = useState<string>(params.get("to") || "");
  const [selectedAreas, setSelectedAreas] = useState<number[]>([]);

  useEffect(() => {
    const fetchAreas = async () => {
      const data: Area[] = await getAreas();

      setAreas(data);

      const areasParam = params.get("areas");
      if (areasParam) {
        const parsed = areasParam.split(",").map(Number);
        setSelectedAreas(parsed);
      } else {
        // default select all
        setSelectedAreas(data.map((a) => a.area_id));
      }
    };

    fetchAreas();
  }, []);

  const toggleArea = (id: number) => {
    setSelectedAreas((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id],
    );
  };

  const handleView = () => {
    const newParams = new URLSearchParams();

    if (from) newParams.set("from", from);
    if (to) newParams.set("to", to);

    if (selectedAreas.length) {
      newParams.set("areas", selectedAreas.join(","));
    }

    setParams(newParams);
  };

  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label>Area</label>
        <AreaDropdown
          areas={areas}
          selectedAreas={selectedAreas}
          toggleArea={toggleArea}
        />
      </div>

      <div className="filter-group">
        <label>From</label>
        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label>To</label>
        <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
      </div>

      <button className="btn-view" onClick={handleView}>
        View
      </button>
    </div>
  );
}

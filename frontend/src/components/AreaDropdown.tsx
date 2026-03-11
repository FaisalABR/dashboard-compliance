import { useState } from "react";
import { Area } from "../types/entity";

type Props = {
  areas: Area[];
  selectedAreas: number[];
  toggleArea: (id: number) => void;
};

export default function AreaDropdown({
  areas,
  selectedAreas,
  toggleArea,
}: Props) {
  const [open, setOpen] = useState(false);

  const selectedCount = selectedAreas.length;
  const label =
    selectedCount === 0
      ? "Select Area"
      : selectedCount === areas.length
        ? "All Areas"
        : `${selectedCount} Area${selectedCount > 1 ? "s" : ""} selected`;

  return (
    <div className="area-dropdown">
      <div
        onClick={() => setOpen(!open)}
        className={`area-dropdown__trigger${open ? " open" : ""}`}
      >
        <span>{label}</span>
        <span className={`area-dropdown__arrow${open ? " open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="area-dropdown__menu">
          {areas.map((area) => (
            <label key={area.area_id} className="area-dropdown__item">
              <input
                type="checkbox"
                checked={selectedAreas.includes(area.area_id)}
                onChange={() => toggleArea(area.area_id)}
              />
              {area.area_name}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

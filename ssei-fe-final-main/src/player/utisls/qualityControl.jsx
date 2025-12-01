import React from "react";
import {
  Dropdown,
  DropdownMenu,
  DropdownToggle,
} from "reactstrap";

const quality = [
  { name: "2 x", value: 2 },
  { name: "1.75 x", value: 1.67 },
  { name: "1.5 x", value: 1.5 },
  { name: "1.25 x", value: 1.25 },
  { name: "Normal", value: 1 },
  { name: "0.5 x", value: 0.5 },
];

export default function QualityControl({ onChange }) {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState({ name: "Normal", value: 1 });
  const [showDropdown, setShowDropdown] = React.useState(false);

  const handleChange = (sel) => {
    
    console.log(sel, "selected");
    onChange(sel.value);
    setSelected(sel);
    setShowDropdown(false);
  };

  return (
    <div className="quality-btn">
      <Dropdown
        isOpen={open}
        className="mt-2 ms-2 me-2"
        direction="up"
        toggle={() => setOpen(!open)}
        onChange={(e) => console.log(e, "event")}
      >
        <DropdownToggle
          onClick={() => setShowDropdown(true)}
          color="#383386"
          style={{ color: "white", marginBottom: "10px", fontSize: "0.9rem" }}
        >
          {selected?.name}
        </DropdownToggle>
         {showDropdown && (
            <DropdownMenu>
            {quality.map((q, i) => {
              return (
                <div className="quality" onClick={() => handleChange(q)}>
                  {q.name}
                </div>
              );
            })}
          </DropdownMenu>
        )}
      </Dropdown>
    </div>
  );
}

import { useState } from "react";
import { SketchPicker } from "react-color";
import { useSnapshot } from "valtio";

import state from "../store";

const PRESETS = [
  "#000000",
  "#FFFFFF",
  "#E63946",
  "#F1FAEE",
  "#A8DADC",
  "#457B9D",
  "#1D3557",
  "#F4A261",
  "#E9C46A",
  "#2A9D8F",
  "#264653",
  "#7C3AED",
  "#3D348B",
  "#FF006E",
  "#FB5607",
  "#111111",
];

const ColorPicker = ({ subject = "shirt", side = "left" }) => {
  const snap = useSnapshot(state);
  const [target, setTarget] = useState("fg");
  const sub = snap[subject];

  const panelPos =
    side === "left" ? "left-full ml-3" : "right-full mr-3";

  const active = target === "fg" ? sub.fgColor : sub.bgColor;

  const tabBtn = (id, label, swatch) => (
    <button
      type="button"
      onClick={() => setTarget(id)}
      className={`flex-1 flex items-center gap-2 justify-center text-xs py-2 rounded-md border ${
        target === id
          ? "border-gray-800 bg-gray-100"
          : "border-gray-200 bg-white hover:border-gray-400"
      }`}
    >
      <span
        className="w-4 h-4 rounded border border-gray-300"
        style={{ background: swatch }}
      />
      {label}
    </button>
  );

  return (
    <div className={`absolute ${panelPos} bg-white rounded-lg p-3 shadow-lg`}>
      <div className="flex gap-2 mb-3">
        {tabBtn("fg", "Pattern", sub.fgColor)}
        {tabBtn("bg", "Background", sub.bgColor)}
      </div>
      <SketchPicker
        color={active}
        disableAlpha
        presetColors={PRESETS}
        onChange={(c) => {
          if (target === "fg") state[subject].fgColor = c.hex;
          else state[subject].bgColor = c.hex;
        }}
      />
    </div>
  );
};

export default ColorPicker;

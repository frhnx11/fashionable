import { useSnapshot } from "valtio";

import state from "../store";

const getContrastingColor = (color) => {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 128 ? "black" : "white";
};

const CustomButton = ({ type, title, customStyles, handleClick, color }) => {
  const snap = useSnapshot(state);
  const c = color ?? snap.shirt.fgColor;

  const generateStyle = () => {
    const base = {
      fontFamily: "'Jost', 'Helvetica Neue', sans-serif",
      fontWeight: 500,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
    };
    if (type === "filled") {
      return {
        ...base,
        backgroundColor: c,
        color: getContrastingColor(c),
      };
    }
    if (type === "outline") {
      return {
        ...base,
        borderWidth: "1px",
        borderColor: c,
        color: c,
      };
    }
    return base;
  };

  return (
    <button
      className={`rounded-full px-6 py-2.5 text-[11px] transition-all duration-200 hover:brightness-110 hover:shadow-lg active:scale-95 shadow-md ${customStyles ?? ""}`}
      style={generateStyle()}
      onClick={handleClick}
    >
      {title}
    </button>
  );
};

export default CustomButton;

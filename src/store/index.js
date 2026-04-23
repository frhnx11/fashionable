import { proxy } from "valtio";

const state = proxy({
  intro: true,
  shirt: {
    patternId: "zigzag",
    bgColor: "#D4B896",
    fgColor: "#1D3557",
    patternScale: 7,
  },
  pants: {
    patternId: "grid",
    bgColor: "#0F0F0F",
    fgColor: "#3B82F6",
    patternScale: 6,
  },
});

export default state;

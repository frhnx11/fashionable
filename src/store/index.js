import { proxy } from "valtio";

import { DEFAULT_PATTERN_OPTS } from "../config/designs";

const state = proxy({
  intro: true,
  shirt: {
    patternId: "stripes",
    bgColor: DEFAULT_PATTERN_OPTS.bg,
    fgColor: DEFAULT_PATTERN_OPTS.fg,
    patternScale: DEFAULT_PATTERN_OPTS.scale,
  },
  pants: {
    patternId: "grid",
    bgColor: "#ffffff",
    fgColor: "#1D3557",
    patternScale: 8,
  },
});

export default state;

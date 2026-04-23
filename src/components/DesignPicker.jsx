import { useMemo } from "react";
import { useSnapshot } from "valtio";

import state from "../store";
import { PATTERNS, renderPatternDataUrl } from "../config/designs";

const DesignPicker = ({ subject = "shirt", side = "left" }) => {
  const snap = useSnapshot(state);
  const sub = snap[subject];

  const panelPos =
    side === "left" ? "left-full ml-3" : "right-full mr-3";

  const thumbs = useMemo(
    () =>
      PATTERNS.map((p) => ({
        ...p,
        url: renderPatternDataUrl(
          p.id,
          { bg: sub.bgColor, fg: sub.fgColor, scale: sub.patternScale },
          128,
        ),
      })),
    [sub.bgColor, sub.fgColor, sub.patternScale],
  );

  return (
    <div
      className={`absolute ${panelPos} bg-white rounded-lg p-3 shadow-lg w-56`}
    >
      <h3 className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">
        Pattern
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {thumbs.map((p) => {
          const active = sub.patternId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              title={p.label}
              onClick={() => (state[subject].patternId = p.id)}
              className={`rounded-md p-1 bg-white hover:shadow ${
                active
                  ? "border-2 border-gray-800"
                  : "border border-gray-200 hover:border-gray-500"
              }`}
            >
              <img
                src={p.url}
                alt={p.label}
                className="w-full h-14 object-cover rounded-sm"
              />
              <span className="block text-[10px] text-gray-500 mt-1 truncate">
                {p.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[11px] uppercase tracking-wider text-gray-600 font-bold">
            Size
          </span>
          <span className="text-[11px] text-gray-500">{sub.patternScale}</span>
        </div>
        <input
          type="range"
          min="2"
          max="14"
          step="1"
          value={sub.patternScale}
          onChange={(e) =>
            (state[subject].patternScale = Number(e.target.value))
          }
          className="w-full"
        />
      </div>
    </div>
  );
};

export default DesignPicker;

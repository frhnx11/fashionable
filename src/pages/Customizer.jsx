import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSnapshot } from "valtio";

import state from "../store";
import { EditorTabs } from "../config/constants";
import { fadeAnimation, slideAnimation } from "../config/motion";
import { ColorPicker, CustomButton, DesignPicker, Tab } from "../components";

const Customizer = () => {
  const snap = useSnapshot(state);
  const [activeShirtTab, setActiveShirtTab] = useState("");
  const [activePantsTab, setActivePantsTab] = useState("");
  const shirtTabsRef = useRef(null);
  const pantsTabsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        shirtTabsRef.current &&
        !shirtTabsRef.current.contains(event.target)
      ) {
        setActiveShirtTab("");
      }
      if (
        pantsTabsRef.current &&
        !pantsTabsRef.current.contains(event.target)
      ) {
        setActivePantsTab("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleTab = (setter, name) => {
    setter((prev) => (prev === name ? "" : name));
  };

  const handleSave = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `outfit-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderTabContent = (tabName, subject, side) => {
    switch (tabName) {
      case "designpicker":
        return <DesignPicker subject={subject} side={side} />;
      case "colorpicker":
        return <ColorPicker subject={subject} side={side} />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {!snap.intro && (
        <>
          {/* Left column — Shirt controls */}
          <motion.div
            key="shirt-tabs"
            className="absolute top-0 left-0 z-10"
            {...slideAnimation("left")}
          >
            <div className="flex items-center min-h-screen" ref={shirtTabsRef}>
              <div className="editortabs-container">
                <div className="text-[10px] uppercase tracking-wider text-white/80 font-bold">
                  Shirt
                </div>
                {EditorTabs.map((tab) => (
                  <Tab
                    key={`shirt-${tab.name}`}
                    tab={tab}
                    handleClick={() =>
                      toggleTab(setActiveShirtTab, tab.name)
                    }
                  />
                ))}
                {renderTabContent(activeShirtTab, "shirt", "left")}
              </div>
            </div>
          </motion.div>

          {/* Right column — Pants controls */}
          <motion.div
            key="pants-tabs"
            className="absolute top-0 right-0 z-10"
            {...slideAnimation("right")}
          >
            <div className="flex items-center min-h-screen" ref={pantsTabsRef}>
              <div className="editortabs-container mr-1 ml-0">
                <div className="text-[10px] uppercase tracking-wider text-white/80 font-bold">
                  Pants
                </div>
                {EditorTabs.map((tab) => (
                  <Tab
                    key={`pants-${tab.name}`}
                    tab={tab}
                    handleClick={() =>
                      toggleTab(setActivePantsTab, tab.name)
                    }
                  />
                ))}
                {renderTabContent(activePantsTab, "pants", "right")}
              </div>
            </div>
          </motion.div>

          {/* Brand — top left */}
          <motion.div
            className="absolute z-20 top-3 sm:top-5 left-4 sm:left-8 flex items-center gap-2 pointer-events-none"
            {...fadeAnimation}
          >
            <img
              src="./threejs.png"
              alt="logo"
              className="w-6 h-6 sm:w-8 sm:h-8 object-contain"
            />
            <span className="brand text-white text-lg sm:text-2xl">
              Fashionable
            </span>
          </motion.div>

          {/* Top action bar — centered, responsive */}
          <motion.div
            className="absolute z-20 top-3 sm:top-5 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:gap-3"
            {...fadeAnimation}
          >
            <CustomButton
              type="filled"
              title="Go Back"
              handleClick={() => (state.intro = true)}
              color="#ffffff"
              customStyles="w-fit whitespace-nowrap"
            />
            <CustomButton
              type="filled"
              title="Save"
              handleClick={handleSave}
              color="#10B981"
              customStyles="w-fit whitespace-nowrap"
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Customizer;

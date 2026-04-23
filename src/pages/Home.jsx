import { motion, AnimatePresence } from "framer-motion";
import { useSnapshot } from "valtio";

import state from "../store";
import { CustomButton } from "../components";
import {
  headContainerAnimation,
  headContentAnimation,
  headTextAnimation,
  slideAnimation,
} from "../config/motion";

const Home = () => {
  const snap = useSnapshot(state);

  return (
    <AnimatePresence>
      {snap.intro && (
        <motion.section className="home" {...slideAnimation("left")}>
          <motion.header {...slideAnimation("down")}>
            <div className="flex items-center gap-3">
              <img
                src="./threejs.png"
                alt="logo"
                className="w-8 h-8 object-contain"
              />
              <span className="brand text-white text-2xl sm:text-3xl">
                Fashionable
              </span>
            </div>
          </motion.header>

          <motion.div className="home-content" {...headContainerAnimation}>
            <motion.div {...headTextAnimation}>
              <h1 className="head-text">
                LET&apos;S <br className="xl:block hidden" /> DO IT!
              </h1>
            </motion.div>
            <motion.div
              {...headContentAnimation}
              className="flex flex-col gap-5"
            >
              <p className="max-w-md font-normal text-gray-400 text-base">
                Design a full outfit — shirt and pants — in 3D. Mix patterns,
                pick colors, and spin your look around.{" "}
                <strong>Unleash your imagination</strong> and define your own
                style.
              </p>

              <CustomButton
                type="filled"
                title="Customize It"
                handleClick={() => (state.intro = false)}
                color="#ffffff"
                customStyles="w-fit"
              />
            </motion.div>
          </motion.div>

          <motion.img
            src="./hero.png"
            alt="hero"
            className="home-hero-img"
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0, transition: { type: "tween", duration: 0.5, ease: "easeOut" } }}
            exit={{ opacity: 0, transition: { duration: 0 } }}
          />
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default Home;

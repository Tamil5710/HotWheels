import React, { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import "./Hero.css";
import Navbar from "./Navbar";

const wheels = [
  {
    src: "/images/hotwheel1.png",
    title: "Twin Mill X",
    tagline: "Engineered For Legends",
    desc: "Twin exposed engines. Brutal torque. Built to dominate the asphalt and rule every race.",
  },
  {
    src: "/images/hotwheel2.png",
    title: "Bel Air Gasser Pro",
    tagline: "Vintage Power Reborn",
    desc: "Classic muscle meets modern aggression. Drag-strip supremacy at its finest.",
  },
  {
    src: "/images/hotwheel3.png",
    title: "Bone Shaker GT",
    tagline: "Fear The Skull",
    desc: "Aggressive stance. Iconic skull grille. A street weapon forged for fearless drivers.",
  },
  {
    src: "/images/hotwheel4.png",
    title: "Bone Shaker GT",
    tagline: "Fear The Skull",
    desc: "Aggressive stance. Iconic skull grille. A street weapon forged for fearless drivers.",
  },
  {
    src: "/images/hotwheel5.png",
    title: "Bone Shaker GT",
    tagline: "Fear The Skull",
    desc: "Aggressive stance. Iconic skull grille. A street weapon forged for fearless drivers.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % wheels.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + wheels.length) % wheels.length);
  };

  return (
    <div className="hero">
      <Navbar />

      <div className="hero-container">

        {/* TEXT SECTION */}
        <div className="text-section">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="glass-card"
            >
              <h1>{wheels[current].title}</h1>
              <h3>{wheels[current].tagline}</h3>
              <p>{wheels[current].desc}</p>

              <div className="hero-buttons">
                <button className="btn primary">Buy Now</button>
                <button className="btn secondary">Explore</button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* IMAGE SECTION */}
        <div className="image-section">
          <button className="arrow left" onClick={prev}>
            <FiChevronLeft size={28} />
          </button>

          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={wheels[current].src}
              alt="car"
              className="car-image"

              /* UNIQUE 3D CINEMATIC TRANSITION */
              initial={{
                opacity: 0,
                x: 400,
                rotateY: 60,
                scale: 0.8
              }}

              animate={{
                opacity: 1,
                x: 0,
                rotateY: 0,
                scale: 1
              }}

              exit={{
                opacity: 0,
                x: -400,
                rotateY: -60,
                scale: 0.8
              }}

              transition={{
                type: "spring",
                stiffness: 90,
                damping: 15
              }}
            />
          </AnimatePresence>

          <button className="arrow right" onClick={next}>
            <FiChevronRight size={28} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Hero;
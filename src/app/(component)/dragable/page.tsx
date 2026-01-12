"use client";

import React from "react";
import { motion } from "motion/react";
const Dragable = () => {
  return (
    <div>
      <motion.div
        className="border w-25 rounded-2xl text-center p-3 "
        drag={true}
        dragConstraints={{ left: -100, right: 1000, top: 30, bottom: 50 }}
        dragElastic={0}
      >
        Click me
      </motion.div>
    </div>
  );
};

export default Dragable;

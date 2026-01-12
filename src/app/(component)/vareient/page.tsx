"use client";
import React from "react";
import { motion } from "motion/react";

const container = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 1 },
  },
};

const items = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,

    y: 0,
  },
};
const Vareient = () => {
  const data = ["hi", "hello"];

  return (
    <>
      <motion.ul variants={container} initial="hidden" animate="visible">
        {data.map((i) => (
          <motion.li key={i} variants={items}>
            {i}
          </motion.li>
        ))}
      </motion.ul>
    </>
  );
};

export default Vareient;

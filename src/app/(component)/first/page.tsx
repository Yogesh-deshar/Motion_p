"use client";
import { motion } from "motion/react";
import React from "react";

const First = () => {
  return (
    <>
      <motion.button
        whileHover={{
          scale: 1.05,
          border: "1px solid #0E21A0",
          borderRadius: "5px",
        }}
        whileTap={{
            scale:0.8
        }}
        transition={{
            type:"spring"
        }}
      >
        Click me
      </motion.button>
    </>
  );
};

export default First;

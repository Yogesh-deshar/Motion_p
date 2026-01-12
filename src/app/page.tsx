"use client";
import { motion } from "motion/react";
import First from "./(component)/first/page";
import Vareient from "./(component)/vareient/page";
import Dragable from "./(component)/dragable/page";

export default function Home() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 3, ease: "easeInOut" }}
        className="text-2xl"
      >
        hello
      </motion.div>

      <First />

      <Vareient />
      <Dragable />
    </>
  );
}

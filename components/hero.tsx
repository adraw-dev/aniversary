"use client";

import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";

export function Hero() {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#539fa2]/20 via-background to-background" />

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="z-10 flex flex-col items-center text-center px-4"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        >
          <Heart className="w-20 h-20 text-primary fill-primary mb-8" />
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-6xl md:text-8xl mb-4 text-primary font-bold"
        >
          7 Años Juntos
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xl md:text-2xl max-w-2xl text-gray-300"
        >
          Una historia que sigue escribiéndose día a día...
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        className="absolute bottom-10 z-10"
      >
        <ChevronDown className="text-primary text-2xl w-auto  mx-auto " />
        <span className="text-sm uppercase tracking-widest text-primary">
          Desliza hacia abajo
        </span>
      </motion.div>
    </section>
  );
}

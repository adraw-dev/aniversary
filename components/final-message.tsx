"use client"

import { motion } from "framer-motion"
import { Heart, Star, Sun } from "lucide-react"

export function FinalMessage() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
      {/* Background stars */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20"
          initial={{
            x: (i * 137.5) % 1000,
            y: (i * 234.7) % 1000,
            scale: 0.5,
          }}
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3 + (i % 3),
            repeat: Number.POSITIVE_INFINITY,
            delay: (i % 5) * 0.4,
          }}
        >
          <Star size={(i % 10) + 15} />
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-4xl p-8 md:p-12 border border-primary/30 rounded-3xl bg-black/40 backdrop-blur-sm"
      >
        <Heart className="w-16 h-16 text-primary fill-primary mx-auto mb-8 animate-pulse" />

        <h2 className="text-5xl md:text-7xl mb-8 text-primary">Por muchos más</h2>

        <p className="text-2xl md:text-3xl leading-relaxed mb-10 font-light">
          Cada día a tu lado ha sido mi mejor regalo. Gracias por estos 7 años de risas, apoyo y amor incondicional.
          <br />
          <br />
          <span className="text-primary font-heading text-4xl">Te amo mi solecito de invierno.</span>
          <br />
          <Sun className="inline-block w-8 h-8 text-yellow-400 ml-2 animate-[wiggle_1s_ease-in-out_infinite]" />
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-primary text-white rounded-full text-xl font-bold shadow-[0_0_30px_rgba(83,159,162,0.4)] hover:shadow-[0_0_50px_rgba(83,159,162,0.6)] transition-shadow"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          Volver al inicio
        </motion.button>
      </motion.div>
    </section>
  )
}

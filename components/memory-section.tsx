"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import Image from "next/image"

interface MemorySectionProps {
  title: string
  description: string
  images: string[]
  layout?: "left" | "right" | "center"
  index: number
}

export function MemorySection({ title, description, images, layout = "left", index }: MemorySectionProps) {
  const isEven = index % 2 === 0

  // Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="min-h-screen flex items-center justify-center py-20 px-4 md:px-10 max-w-7xl mx-auto w-full"
    >
      {layout === "center" ? (
        <div className="flex flex-col items-center w-full gap-10">
          <motion.div variants={itemVariants} className="text-center max-w-3xl mb-8">
            <h2 className="text-5xl md:text-6xl text-primary mb-6">{title}</h2>
            <p className="text-xl md:text-2xl leading-relaxed text-gray-300">{description}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {images.slice(0, 2).map((src, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="relative aspect-square md:aspect-video rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/10"
              >
                <Image src={src || "/placeholder.svg"} alt={`Recuerdo ${i + 1}`} fill className="object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center w-full",
            layout === "right" && "md:grid-flow-dense", // Swap order on desktop if layout is right
          )}
        >
          {/* Text Column */}
          <motion.div
            variants={itemVariants}
            className={cn("flex flex-col justify-center", layout === "right" && "md:col-start-2")}
          >
            <h2 className="text-5xl md:text-6xl text-primary mb-6 leading-tight">{title}</h2>
            <p className="text-xl md:text-2xl leading-relaxed text-gray-300">{description}</p>
            <div className="w-20 h-1 bg-primary mt-8 rounded-full opacity-50" />
          </motion.div>

          {/* Image Column */}
          <motion.div variants={itemVariants} className={cn("relative w-full", layout === "right" && "md:col-start-1")}>
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/10 rotate-2 hover:rotate-0 transition-transform duration-500">
              <Image src={images[0] || "/placeholder.svg"} alt={title} fill className="object-cover" />
            </div>
            {/* Decorative background element */}
            <div className="absolute -inset-4 bg-primary/10 -z-10 rounded-3xl -rotate-2" />
          </motion.div>
        </div>
      )}
    </motion.section>
  )
}

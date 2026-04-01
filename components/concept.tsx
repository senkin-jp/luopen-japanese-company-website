"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const concepts = [
  {
    label: "CONCEPT",
    title: "都市に生き、機能を纏う。",
    description:
      "都市生活に調和する洗練されたデザインと、日常の移動に応える実用性を兼ね備えた新しいバッグスタイルを提案します。",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
  },
  {
    label: "CONCEPT",
    title: "都市と自然をつなぐ、新しいスタイル。",
    description:
      "アウトドア由来の機能性と都会的な美意識を融合し、日常から旅先までシームレスに寄り添う価値を届けます。",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
  },
]

export function Concept() {
  return (
    <section id="concept" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {concepts.map((concept, index) => (
          <ConceptItem key={index} concept={concept} index={index} />
        ))}
      </div>
    </section>
  )
}

function ConceptItem({
  concept,
  index,
}: {
  concept: (typeof concepts)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`flex flex-col ${
        isEven ? "lg:flex-row" : "lg:flex-row-reverse"
      } gap-12 lg:gap-20 items-center mb-24 last:mb-0`}
    >
      <div className="flex-1">
        <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
          {concept.label}
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight text-balance">
          {concept.title}
        </h2>
        <p className="text-muted-foreground leading-relaxed text-pretty">
          {concept.description}
        </p>
      </div>
      <div className="flex-1 w-full">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={concept.image}
            alt={concept.title}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>
    </motion.div>
  )
}

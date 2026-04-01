"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Play } from "lucide-react"

export function VideoStory() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-primary-foreground/60 mb-4">
            VISUAL STORY
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            映像で伝える、TAJEZZO の世界観。
          </h2>
          <p className="text-primary-foreground/70 max-w-2xl mx-auto text-pretty">
            プロダクトの魅力だけでなく、ブランドが持つ空気感やスタイルそのものを映像で表現します。
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative aspect-video bg-primary-foreground/10 overflow-hidden group cursor-pointer"
        >
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80"
            alt="TAJEZZO Video"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary-foreground/30 transition-colors">
              <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
            </div>
          </div>
          <div className="absolute bottom-8 left-8">
            <p className="text-sm tracking-[0.2em] text-primary-foreground/60 mb-2">
              TAJEZZO
            </p>
            <p className="text-lg font-medium">Urban Function. Minimal Presence.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

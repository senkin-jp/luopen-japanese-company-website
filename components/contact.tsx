"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, MapPin, Mail } from "lucide-react"

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            CONTACT
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">お問い合わせ</h2>
          <p className="text-muted-foreground">
            ビジネスに関するご相談など、お気軽にお問い合わせください。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center p-8 bg-card"
          >
            <Building2 className="w-6 h-6 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-2">会社名</p>
            <p className="font-medium">SENKIN株式会社</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center p-8 bg-card"
          >
            <MapPin className="w-6 h-6 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-2">住所</p>
            <p className="font-medium text-sm leading-relaxed">
              〒557-0015
              <br />
              大阪府大阪市西成区
              <br />
              花園南二丁目7番-8
              <br />
              泰山ビル510室
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center p-8 bg-card"
          >
            <Mail className="w-6 h-6 mx-auto mb-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-2">Email</p>
            <a
              href="mailto:info@senkin.co.jp"
              className="font-medium hover:underline"
            >
              info@senkin.co.jp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

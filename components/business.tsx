"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Globe, Package, Video } from "lucide-react"

const services = [
  {
    number: "01",
    icon: Globe,
    title: "越境EC運営",
    description:
      "TikTok Shopを中心に、日本市場向けの販売チャネルを構築し、商品の販売機会を最大化します。",
  },
  {
    number: "02",
    icon: Package,
    title: "商品選定・企画",
    description:
      "日本市場のニーズに基づいた商品選定を行い、フィットネス・アウトドア分野に特化した商品展開を行っています。",
  },
  {
    number: "03",
    icon: Video,
    title: "コンテンツ販売",
    description:
      "TikTokを活用した動画コンテンツにより、商品の魅力を伝え、購買につなげる仕組みを構築しています。",
  },
]

export function Business() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="business" className="py-24 md:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] text-muted-foreground mb-4">
            BUSINESS
          </p>
          <h2 className="font-serif text-3xl md:text-4xl mb-6">事業内容</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-card p-8 hover:shadow-lg transition-shadow text-center"
    >
      <span className="text-5xl font-light text-muted-foreground/20 block mb-4">
        {service.number}
      </span>
      <div className="flex justify-center mb-4">
        <Icon className="w-8 h-8 text-foreground" />
      </div>
      <h3 className="font-medium text-lg mb-4">{service.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
        {service.description}
      </p>
    </motion.div>
  )
}

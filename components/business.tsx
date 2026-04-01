"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Store, ShoppingCart, Truck, Wifi } from "lucide-react"

const services = [
  {
    number: "01",
    icon: Store,
    title: "代理販売",
    description:
      "国内外ブランドの商品を日本市場に向けて展開し、各ブランドの魅力や特性を活かした販売戦略を構築しています。商品そのものの品質だけでなく、ブランドの世界観や訴求方法も含めて価値として届けることを重視し、市場に適した形で継続的な展開を支援しています。",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "EC運営",
    description:
      "TikTok Shop、各種ECモール、オンラインチャネルを活用し、ブランドや商品の販売機会を広げています。商品ページの整備、販売導線の設計、訴求の最適化などを通じて、お客様が商品をより理解しやすく、購入しやすい環境づくりを行っています。",
  },
  {
    number: "03",
    icon: Truck,
    title: "卸売対応",
    description:
      "法人取引や各種販売先との連携を通じて、安定した流通体制の構築を進めています。商品供給だけでなく、継続的な取引関係や販路拡大も重視し、各取引先にとって実用性の高い提案を行うことで、長期的なビジネスの成長につながる体制づくりを目指しています。",
  },
  {
    number: "04",
    icon: Wifi,
    title: "通信サービス",
    description:
      "インターネット回線や電話サービスをはじめとした通信環境に関するサポートを行い、個人・法人それぞれの利用環境に応じたご提案を進めています。日常生活や事業運営において欠かせない通信インフラをより快適かつ安定的に利用できるよう、ニーズに合わせた導入支援とサービス展開を行っています。",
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
          <p className="text-muted-foreground max-w-3xl mx-auto text-pretty">
            拓海商貿株式会社では、ブランド展開、EC運営、卸売対応に加え、
            通信サービス分野においても、お客様の多様なニーズに応える事業を展開しています。
            商品・サービスの価値を的確に届けるため、実用性と継続性を重視した体制づくりを進めています。
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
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
      className="bg-card p-8 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start gap-4 mb-4">
        <span className="text-4xl font-light text-muted-foreground/30">
          {service.number}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <Icon className="w-5 h-5 text-foreground" />
            <h3 className="font-medium text-lg">{service.title}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

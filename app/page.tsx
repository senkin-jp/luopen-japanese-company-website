// トップページ（単一ページ構成のコーポレートサイト）。
// セクション順序は要件書で定められた通り：
//   HOME → ABOUT → BUSINESS → BRANDS → PRODUCTS → PARTNER → COMPANY → CONTACT
// 旧構成（Concept / FeaturedBrand / VideoStory / NewBrands / ShopCTA）は
// コーポレート向けサイト方針の転換により廃止。

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Business } from "@/components/business"
import { Brands } from "@/components/brands"
import { Products } from "@/components/products"
import { Partner } from "@/components/partner"
import { Company } from "@/components/company"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Business />
      <Brands />
      <Products />
      <Partner />
      <Company />
      <Contact />
      <Footer />
    </main>
  )
}

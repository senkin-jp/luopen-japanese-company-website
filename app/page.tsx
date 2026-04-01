import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Business } from "@/components/business"
import { Products } from "@/components/products"
import { ShopCTA } from "@/components/shop-cta"
import { Partners } from "@/components/partners"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Business />
      <Products />
      <ShopCTA />
      <Partners />
      <Contact />
      <Footer />
    </main>
  )
}

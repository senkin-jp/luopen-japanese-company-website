import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Concept } from "@/components/concept"
import { FeaturedBrand } from "@/components/featured-brand"
import { Products } from "@/components/products"
import { VideoStory } from "@/components/video-story"
import { NewBrands } from "@/components/new-brands"
import { Business } from "@/components/business"
import { Partners } from "@/components/partners"
import { ShopCTA } from "@/components/shop-cta"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Concept />
      <FeaturedBrand />
      <Products />
      <VideoStory />
      <NewBrands />
      <Business />
      <Partners />
      <ShopCTA />
      <Contact />
      <Footer />
    </main>
  )
}

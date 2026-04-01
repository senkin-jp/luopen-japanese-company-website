import Link from "next/link"

export function Footer() {
  return (
    <footer className="py-12 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-lg font-medium tracking-wider mb-2">
              拓海商貿株式会社
            </p>
            <p className="text-sm text-primary-foreground/60">
              Takumi Trading Co., Ltd.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link
              href="#concept"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              CONCEPT
            </Link>
            <Link
              href="#brands"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              BRANDS
            </Link>
            <Link
              href="#products"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              PRODUCTS
            </Link>
            <Link
              href="#business"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              BUSINESS
            </Link>
            <Link
              href="#contact"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              CONTACT
            </Link>
          </nav>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} 拓海商貿株式会社. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

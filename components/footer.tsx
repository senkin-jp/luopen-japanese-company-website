import Link from "next/link"

const navItems = [
  { href: "#about", label: "ABOUT" },
  { href: "#business", label: "BUSINESS" },
  { href: "#products", label: "PRODUCTS" },
  { href: "#tiktok", label: "TIKTOK SHOP" },
  { href: "#contact", label: "CONTACT" },
]

export function Footer() {
  return (
    <footer className="py-12 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-lg font-medium tracking-wider mb-2">
              SENKIN株式会社
            </p>
            <p className="text-sm text-primary-foreground/60">
              センキン 株式会社
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} SENKIN株式会社. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

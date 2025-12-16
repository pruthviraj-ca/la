import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import { productNavItems, type ProductCatalogKey } from "@/data/products";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);
  const [isMobileProductMenuOpen, setIsMobileProductMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products", hasDropdown: true },
    { label: "About Us", href: "#about" },
    { label: "Why Choose Us", href: "#why-choose" },
    { label: "Contact", href: "#contact" },
  ] as const;

  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavClick = (href: string) => {
    scrollTo(href);
    setIsMobileMenuOpen(false);
    setIsMobileProductMenuOpen(false);
    setIsProductMenuOpen(false);
  };

  const handleProductSelect = (value: ProductCatalogKey) => {
    document.dispatchEvent(new CustomEvent<ProductCatalogKey>("xspace:set-product-tab", { detail: value }));
    scrollTo("#products");
    setIsProductMenuOpen(false);
    setIsMobileProductMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 py-3 shadow-[0_10px_25px_rgba(15,24,45,0.1)] backdrop-blur"
          : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className={`text-2xl font-bold ${isScrolled ? "text-navy-dark" : "text-white"}`}>
              XSpace<span className="text-gradient-gold">Ply</span>
            </span>
            <span className={`ml-2 text-xs ${isScrolled ? "text-navy-dark/60" : "text-white/70"}`}>Since 1959</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden items-center gap-8 lg:flex">
            {menuItems.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setIsProductMenuOpen(true)}
                  onMouseLeave={() => setIsProductMenuOpen(false)}
                >
                  <button
                    className={`flex items-center gap-1 text-sm transition-colors duration-300 ${
                      isScrolled ? "text-navy-dark/70 hover:text-navy-dark" : "text-white/80 hover:text-white"
                    }`}
                    onClick={() => setIsProductMenuOpen((prev) => !prev)}
                  >
                    {item.label}
                    <ChevronDown className="h-3 w-3" />
                  </button>

                  {isProductMenuOpen && (
                    <div className="absolute left-0 top-full mt-4 w-60 rounded-2xl border border-white/10 bg-white p-3 text-navy-dark shadow-2xl">
                      {productNavItems.map((category) => (
                        <button
                          key={category.value}
                          className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-gold/10"
                          onClick={() => handleProductSelect(category.value)}
                        >
                          <span>{category.label}</span>
                          <span className="text-xs text-muted-foreground">{category.count}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={item.label}
                  className={`text-sm transition-colors duration-300 ${
                    isScrolled ? "text-navy-dark/70 hover:text-navy-dark" : "text-white/80 hover:text-white"
                  }`}
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </button>
              ),
            )}
            <Button
              className="rounded-full bg-gold px-6 text-sm font-semibold text-navy-dark hover:bg-gold-dark"
              onClick={() => handleNavClick("#contact")}
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className={`lg:hidden ${isScrolled ? "text-navy-dark" : "text-white"}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 glass-card p-6 animate-slide-up">
            <div className="flex flex-col gap-4">
              {menuItems.map((item) =>
                item.hasDropdown ? (
                  <div key={item.label}>
                    <button
                      className="flex w-full items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-left text-foreground"
                      onClick={() => setIsMobileProductMenuOpen((prev) => !prev)}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className={`h-4 w-4 transition ${isMobileProductMenuOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isMobileProductMenuOpen && (
                      <div className="mt-2 space-y-2 rounded-xl bg-white/5 p-3 text-sm text-foreground/80">
                        {productNavItems.map((category) => (
                          <button
                            key={category.value}
                            className="w-full text-left hover:text-gold"
                            onClick={() => handleProductSelect(category.value)}
                          >
                            {category.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    key={item.label}
                    className="text-left text-foreground hover:text-gold transition-colors duration-300 py-2"
                    onClick={() => handleNavClick(item.href)}
                  >
                    {item.label}
                  </button>
                ),
              )}
              <Button className="bg-gold hover:bg-gold-dark text-navy-dark font-semibold w-full mt-2" onClick={() => handleNavClick("#contact")}>
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

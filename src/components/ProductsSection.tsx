import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Droplet, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { productCatalog, productNavItems, type ProductCatalogKey } from "@/data/products";

const computeVisibleCount = () => {
  if (typeof window === "undefined") return 1;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const ProductsSection = () => {
  const catalogEntries = Object.entries(productCatalog);
  const [activeTab, setActiveTab] = useState<ProductCatalogKey>("plywood");
  const [visibleCount, setVisibleCount] = useState(() => computeVisibleCount());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    const onResize = () => setVisibleCount(computeVisibleCount());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const handleExternalSelect = (event: Event) => {
      const detail = (event as CustomEvent<ProductCatalogKey>).detail;
      if (detail && productCatalog[detail]) {
        setActiveTab(detail);
      }
    };
    document.addEventListener("xspace:set-product-tab", handleExternalSelect as EventListener);
    return () => document.removeEventListener("xspace:set-product-tab", handleExternalSelect as EventListener);
  }, []);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeTab]);

  useEffect(() => {
    const items = productCatalog[activeTab].items;
    if (items.length <= visibleCount) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeTab, visibleCount]);

  const handlePrev = (length: number) => {
    setCurrentIndex((prev) => (prev - 1 + length) % length);
  };

  const handleNext = (length: number) => {
    setCurrentIndex((prev) => (prev + 1) % length);
  };

  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = (length: number) => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNext(length);
    } else if (isRightSwipe) {
      handlePrev(length);
    }
  };

  return (
    <section id="products" className="bg-[#f7f8fb] py-12 sm:py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center">
          <span className="section-pill text-[11px]">Our Products</span>
          <h2 className="section-heading mt-4">Premium Product Range</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Every specification below is mapped back to the official XSpace brochure—complete with applications, thickness
            spreads, and safety technologies such as Fireguard and ATBS.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as ProductCatalogKey)} className="mt-8 sm:mt-12">
          {/* Mobile: Select Dropdown - No scrolling needed */}
          <div className="sm:hidden mb-8">
            <Select value={activeTab} onValueChange={(value) => setActiveTab(value as ProductCatalogKey)}>
              <SelectTrigger className="w-full h-12 rounded-full bg-white border-0 shadow-[0_12px_30px_rgba(15,24,45,0.08)] text-base font-semibold text-navy-dark hover:bg-gold/5 focus:ring-2 focus:ring-gold">
                <SelectValue className="flex items-center">
                  <span className="text-navy-dark">
                    {productNavItems.find((item) => item.value === activeTab)?.label}
                  </span>
                  <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-xs text-white font-semibold">
                    {productNavItems.find((item) => item.value === activeTab)?.count}
                  </span>
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-0 shadow-[0_12px_30px_rgba(15,24,45,0.15)]">
                {productNavItems.map((category) => (
                  <SelectItem 
                    key={category.value} 
                    value={category.value} 
                    className="text-base py-3 cursor-pointer hover:bg-gold/10 focus:bg-gold/10 data-[highlighted]:bg-gold/10"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={category.value === activeTab ? "text-gold font-semibold" : "text-navy-dark"}>
                        {category.label}
                      </span>
                      <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        category.value === activeTab 
                          ? "bg-gold text-white" 
                          : "bg-gold/20 text-gold"
                      }`}>
                        {category.count}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Tablet & Desktop: Wrapping Tabs - No scrolling needed */}
          <div className="hidden sm:block mb-10 md:mb-12 lg:mb-14">
            <div className="w-full max-w-5xl mx-auto">
              <TabsList className="flex flex-wrap justify-center gap-2 md:gap-3 rounded-full bg-white p-3 md:p-4 shadow-[0_12px_30px_rgba(15,24,45,0.08)] items-center">
                {productNavItems.map((category) => (
                  <TabsTrigger
                    key={category.value}
                    value={category.value}
                    className="rounded-full px-3 md:px-4 py-2 text-sm md:text-base font-semibold text-muted-foreground data-[state=active]:bg-gold data-[state=active]:text-white transition-all"
                  >
                    {category.label}
                    <span className="ml-2 rounded-full bg-white/20 px-2 py-0.5 text-xs">{category.count}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>

          {catalogEntries.map(([value, meta]) => {
            const items = meta.items;
            const canSlide = items.length > visibleCount;
            const slideWidth = 100 / visibleCount;

            return (
              <TabsContent key={value} value={value} className="mt-0 pt-0">
                <div className="relative mt-8 sm:mt-10 md:mt-12">
                  {canSlide && (
                    <>
                      <button
                        className="hidden sm:flex absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 text-navy-dark shadow-lg transition hover:-translate-y-1/2 hover:bg-gold hover:text-white"
                        onClick={() => handlePrev(items.length)}
                        aria-label="Previous products"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        className="hidden sm:flex absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 text-navy-dark shadow-lg transition hover:-translate-y-1/2 hover:bg-gold hover:text-white"
                        onClick={() => handleNext(items.length)}
                        aria-label="Next products"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  <div className="overflow-hidden px-1 sm:px-1">
                    <div
                      className="flex transition-transform duration-500 ease-out"
                      style={{ transform: canSlide ? `translateX(-${(100 / visibleCount) * currentIndex}%)` : undefined }}
                      onTouchStart={onTouchStart}
                      onTouchMove={onTouchMove}
                      onTouchEnd={() => onTouchEnd(items.length)}
                    >
                      {items.map((product) => (
                        <div key={product.name} className="w-full flex-shrink-0 px-2 sm:px-3" style={{ width: `${slideWidth}%` }}>
                          <div className="h-full overflow-hidden rounded-[24px] sm:rounded-[32px] border border-[#e0e3ef] bg-white shadow-[0_25px_60px_rgba(15,24,45,0.08)]">
                            <div className="bg-gradient-to-b from-navy-dark to-navy-medium p-4 sm:p-6 text-white">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                                <h3 className="text-lg sm:text-xl font-semibold">{product.name}</h3>
                                {product.badge ? (
                                  <span className="rounded-full border border-white/20 px-2 sm:px-3 py-0.5 text-xs uppercase tracking-[0.2em] text-white/80 self-start sm:self-auto">
                                    {product.badge}
                                  </span>
                                ) : null}
                              </div>
                              <p className="mt-3 text-xs sm:text-sm text-white/80">{product.description}</p>
                            </div>

                            <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
                              <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                                  Available Thickness
                                </p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {product.thickness.map((size) => (
                                    <span key={size} className="rounded-full bg-[#f1f3fb] px-2 sm:px-3 py-1 text-xs font-semibold text-navy-dark">
                                      {size}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Key Highlights</p>
                                <ul className="mt-3 space-y-2">
                                  {product.highlights.map((feature) => (
                                    <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-navy-dark">
                                      <Shield className="mt-0.5 sm:mt-1 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold flex-shrink-0" />
                                      <span>{feature}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Applications</p>
                                <ul className="mt-3 space-y-1 text-xs sm:text-sm text-muted-foreground">
                                  {product.applications.map((app) => (
                                    <li key={app} className="flex items-center gap-2">
                                      <Droplet className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold flex-shrink-0" />
                                      <span>{app}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <Button 
                                onClick={() => scrollTo("#contact")}
                                className="w-full rounded-full bg-gold text-sm sm:text-base font-semibold text-navy-dark hover:bg-gold-dark"
                              >
                                Request Quote
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {items.length > visibleCount && (
                  <p className="mt-6 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    Swipe or use arrows to browse • Auto-scrolls every 5 seconds
                  </p>
                )}
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
};

export default ProductsSection;

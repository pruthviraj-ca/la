import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";
import { productNavItems, type ProductCatalogKey } from "@/data/products";

const Footer = () => {
  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleProductClick = (value: ProductCatalogKey) => {
    document.dispatchEvent(new CustomEvent<ProductCatalogKey>("xspace:set-product-tab", { detail: value }));
    scrollTo("#products");
  };

  const productNameMap: Record<string, ProductCatalogKey> = {
    "Plywood": "plywood",
    "Blockboard": "blockboard",
    "Doors": "doors",
    "MDF": "mdf",
    "Laminates": "laminates",
    "PVC Foam Boards": "pvc",
    "Particle Boards": "particle",
    "Timber": "timber",
  };

  return (
    <footer className="bg-navy-dark text-white">
      <div className="container mx-auto grid gap-10 px-6 py-16 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="text-2xl font-semibold">
            XSpace<span className="text-gradient-gold">Ply</span>
          </p>
          <p className="text-sm text-white/70">Premium Quality. Built to Last.</p>
          <p className="text-sm font-semibold text-gold">Since 1959</p>
          <p className="text-xs text-white/60">Powered by C Nanjappa Timbers</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {["Home", "About Us", "Products", "Why Choose Us", "Contact"].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(`#${item.toLowerCase().replace(/\s+/g, "-")}`);
                  }}
                  className="hover:text-gold cursor-pointer transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Products</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {["Plywood", "Blockboard", "Doors", "MDF", "Laminates", "PVC Foam Boards", "Particle Boards", "Timber"].map((item) => {
              const productKey = productNameMap[item];
              return (
                <li key={item}>
                  {productKey ? (
                    <button
                      onClick={() => handleProductClick(productKey)}
                      className="hover:text-gold cursor-pointer transition-colors text-left"
                    >
                      {item}
                    </button>
                  ) : (
                    <span>{item}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/60">Contact Us</p>
          {[
            { 
              icon: Phone, 
              details: [
                { text: "+91 9448747744", link: "tel:+919448747744" },
                { text: "+91 9686348614", link: "tel:+919686348614" },
                { text: "+91 9591625894", link: "tel:+919591625894" }
              ] 
            },
            { 
              icon: Mail, 
              details: [
                { text: "info@xspaceply.com", link: "mailto:info@xspaceply.com" }
              ] 
            },
            { 
              icon: MapPin, 
              details: [
                { 
                  text: "Plot No. 209 G, KIADB, Industrial Area, Hosakoppalu, Hassan", 
                  link: "https://maps.google.com/?q=Plot+No.+209+G,+KIADB,+Industrial+Area,+Hosakoppalu,+Hassan" 
                }
              ] 
            },
          ].map((item) => (
            <div key={item.details[0].text} className="flex gap-3 text-sm text-white/80">
              <item.icon className="mt-1 h-4 w-4 text-gold flex-shrink-0" />
              <div className="space-y-1">
                {item.details.map((detail) => (
                  <a
                    key={detail.text}
                    href={detail.link}
                    target={detail.link.startsWith("http") ? "_blank" : undefined}
                    rel={detail.link.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="hover:text-gold transition-colors block"
                  >
                    {detail.text}
                  </a>
                ))}
              </div>
            </div>
          ))}

          <div className="flex gap-3 pt-2">
            {[
              { Icon: Facebook, url: "https://www.facebook.com" },
              { Icon: Instagram, url: "https://www.instagram.com/xspaceply?igsh=MXQ5amEyaDY4dzUzbw==" },
              { Icon: Linkedin, url: "https://www.linkedin.com/in/xspace-ply-943358341/?originalSubdomain=in" },
            ].map(({ Icon, url }) => (
              <a
                key={Icon.displayName ?? Icon.name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <div className="container mx-auto px-6 text-center text-xs text-white/60">
          <p>© {new Date().getFullYear()} XSpace Plywood. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

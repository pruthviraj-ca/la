import { Button } from "@/components/ui/button";
import { Award, Shield, Droplet, Flame, Leaf } from "lucide-react";

const HeroSection = () => {
  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="hero-pattern relative overflow-hidden text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-dark/40 to-navy-dark/10" />

      <div className="container relative z-10 mx-auto flex min-h-[90vh] flex-col justify-center px-6 py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_440px] lg:items-center">
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 backdrop-blur">
              <Award className="h-4 w-4 text-gold" />
              60+ Years of Excellence Since 1959
            </div>

            <div className="space-y-5">
              <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl xl:text-[72px]">
                Premium Quality.
                <br />
                <span className="text-gradient-gold">Built to Last.</span>
              </h1>
              <p className="max-w-2xl text-lg text-white/75 lg:text-xl">
                Leading name in premium plywood, blockboard, and interior materials. Trusted by
                architects, designers, and builders across India.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => scrollTo("#contact")}
                className="rounded-2xl bg-gold px-8 py-4 text-base font-semibold text-navy-dark shadow-[0_18px_40px_rgba(249,197,108,0.35)] hover:bg-gold-dark"
              >
                Get Free Quote →
              </Button>
              <Button
                onClick={() => scrollTo("#products")}
                variant="outline"
                className="rounded-2xl border border-white/30 bg-white/5 px-8 py-4 text-base text-white shadow-[0_8px_20px_rgba(0,0,0,0.35)] hover:bg-white/10"
              >
                Explore Products
              </Button>
            </div>

            <div className="grid gap-6 pt-4 text-center text-white sm:grid-cols-3">
              {[
                { icon: Shield, label: "Quality Assured", value: "100%" },
                { icon: Award, label: "Years Legacy", value: "60+" },
                { icon: Leaf, label: "Friendly", value: "Eco" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                    <stat.icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto w-full max-w-lg rounded-[36px] border border-white/15 bg-white/8 p-10 shadow-[0_50px_140px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="space-y-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-b from-gold to-gold-dark/80 shadow-[0_15px_25px_rgba(0,0,0,0.35)]">
                <Shield className="h-8 w-8 text-navy-dark" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">IS 710:2010</p>
                <h3 className="mt-2 text-2xl font-bold text-white">Certified Excellence</h3>
                <p className="text-sm text-white/60">Compliant</p>
              </div>
              <div className="grid grid-cols-2 gap-5 text-left">
                {[
                  { label: "Waterproof", value: "100%", icon: Droplet },
                  { label: "Termite Risk", value: "Zero", icon: Shield },
                  { label: "Fire", value: "Retardant", icon: Flame },
                  { label: "Eco", value: "Friendly", icon: Leaf },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/15 bg-white/10 px-4 py-5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                  >
                    <item.icon className="mb-3 h-5 w-5 text-gold" />
                    <div className="text-xl font-bold">{item.value}</div>
                    <p className="text-xs uppercase tracking-[0.3em] text-white/70">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

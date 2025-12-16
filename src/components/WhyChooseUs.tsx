import {
  Shield,
  Ruler,
  Droplet,
  Cloud,
  Leaf,
  Settings,
  Users,
  Award,
  CheckCircle,
} from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: "Superior Adhesive",
      description:
        "Seal Adhesive strengthens plywood, offering protection against termites, borers, and fire for lasting safety and durability.",
    },
    {
      icon: Ruler,
      title: "Precision Calibration",
      description:
        "Advanced machinery ensures uniform thickness and even layers, perfect for laminated surfaces and modular furniture.",
    },
    {
      icon: Droplet,
      title: "Hydro Shield Technology",
      description:
        "Protects against moisture, spills, and weather, ensuring durable furniture in any environment.",
    },
    {
      icon: Cloud,
      title: "Weather Resistant",
      description:
        "Designed to withstand weather changes, ensuring year-round stability and reliability.",
    },
    {
      icon: Leaf,
      title: "Eco Friendly Timber",
      description:
        "Timber sourced from agroforestry plantations with strict traceability, reflecting commitment to sustainability.",
    },
    {
      icon: Settings,
      title: "100% Tenderization",
      description:
        "Enhances plywood uniformity and makes it easier to work with, ideal for crafting flawless furniture.",
    },
  ];

  const stats = [
    { icon: Award, value: "60+", label: "Years of Excellence" },
    { icon: CheckCircle, value: "100%", label: "Quality Assured" },
    { icon: Shield, value: "IS 710", label: "Certified" },
    { icon: Leaf, value: "Eco", label: "Friendly" },
  ];

  return (
    <section id="why-choose" className="bg-white py-24">
      <div className="container mx-auto space-y-16 px-6">
        <div className="text-center">
          <span className="section-pill text-[11px]">Why Choose Us</span>
          <h2 className="section-heading mt-4">Attributes of XSpace Plywood</h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-muted-foreground">
            Experience the difference with our cutting-edge technology and commitment to excellence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-[#e6e9f2] bg-white p-8 shadow-[0_20px_45px_rgba(15,24,45,0.08)] transition hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-navy-dark">{feature.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[32px] bg-gradient-to-br from-navy-dark to-navy-medium px-8 py-12 text-center text-white shadow-[0_30px_80px_rgba(15,24,45,0.45)]">
          <Users className="mx-auto h-12 w-12 text-gold" />
          <h3 className="mt-4 text-3xl font-semibold">Trusted by 10,000+ Customers</h3>
          <p className="mt-2 text-white/80">Building relationships that last - "Humare Rishte Mein Break Nahi Banta!"</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                <stat.icon className="mx-auto h-6 w-6 text-gold" />
                <p className="mt-3 text-3xl font-bold text-gold">{stat.value}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

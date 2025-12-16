import { Users, Award, Target, Heart, Shield } from "lucide-react";

const AboutSection = () => {
  const pillars = [
    {
      icon: Target,
      title: "Our Vision",
      description:
        "Every aspect of plywood production reflects commitment to quality, safety, and innovation. Offering unparalleled protection and unmatched durability for premium furnishings.",
      tone: "bg-navy-dark text-white",
    },
    {
      icon: Heart,
      title: "Our Mission",
      description: "Building relationships that last. Humare Rishte Mein Break Nahi Banta!",
      tone: "bg-gold text-navy-dark",
    },
    {
      icon: Award,
      title: "Our Commitment",
      description:
        "We believe in delivering exceptional quality and building lasting relationships with our customers, partners, and stakeholders.",
      tone: "bg-white text-navy-dark shadow-[0_18px_35px_rgba(15,24,45,0.08)]",
    },
    {
      icon: Users,
      title: "Manufacturing Excellence",
      description:
        "Our advanced manufacturing process ensures every product meets the highest quality standards.",
      tone: "bg-white text-navy-dark border border-[#e7eaf3]",
    },
  ];

  return (
    <section id="about" className="bg-white py-24">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-8">
          <span className="section-pill text-[11px]">About Us</span>
          <div className="space-y-4">
            <h2 className="section-heading">A Legacy of Trust and Excellence</h2>
            <p className="text-lg font-semibold text-gold">Since 1959 • Over 60 Years of Excellence</p>
            <p className="text-base leading-relaxed text-muted-foreground">
              XSpace Plywood is a leading name in premium commercial plywood, known for unmatched
              quality and adherence to the highest safety standards. Powered by{" "}
              <span className="font-semibold text-navy-dark">C Nanjappa Timbers</span>, we have
              established ourselves as one of India's top plywood and blockboard manufacturers.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              We source the finest raw materials globally and operate state-of-the-art facilities
              with advanced technology, ensuring consistent innovation, precision, and reliability
              in every product.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: "Years Experience", value: "60+" },
              { label: "Happy Customers", value: "10K+" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-[#e5e8f0] bg-white p-6 text-center shadow-[0_18px_35px_rgba(15,24,45,0.08)]"
              >
                <div className="text-4xl font-bold text-navy-dark">{stat.value}</div>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className={`${pillar.tone} rounded-3xl p-6 transition duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <pillar.icon className="h-6 w-6 text-current" />
                </div>
                <h3 className="text-xl font-semibold">{pillar.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-current/80">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

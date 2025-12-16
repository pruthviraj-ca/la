import { TreePine, Cog, Shield, CheckCircle } from "lucide-react";

const ManufacturingProcess = () => {
  const steps = [
    {
      number: "1",
      icon: TreePine,
      title: "Log Selection",
      description: "Handpicked premium logs for superior quality",
    },
    {
      number: "2",
      icon: Cog,
      title: "Processing",
      description: "Advanced machinery for precision cutting",
    },
    {
      number: "3",
      icon: Shield,
      title: "Treatment",
      description: "Treated with preservatives for durability",
    },
    {
      number: "4",
      icon: CheckCircle,
      title: "Quality Check",
      description: "Thoroughly inspected at every stage",
    },
  ];

  return (
    <section className="bg-[#f4f6fb] py-24">
      <div className="container mx-auto px-6">
        <div className="rounded-[32px] border border-[#e5e8f0] bg-white px-6 py-12 shadow-[0_25px_65px_rgba(15,24,45,0.08)] md:px-16">
          <div className="text-center">
            <span className="section-pill text-[11px]">Manufacturing</span>
            <h2 className="section-heading mt-4">Manufacturing Excellence</h2>
            <p className="mt-4 text-base text-muted-foreground">
              Our advanced manufacturing process ensures every product meets the highest quality
              standards
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gold/15 text-2xl font-bold text-gold">
                  {step.number}
                </div>
                <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-dark/5 text-gold">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-navy-dark">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingProcess;

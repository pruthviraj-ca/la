import { useState, useEffect } from "react";
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote:
        "XSpace Plywood has been my go-to choice for all premium projects. The quality is exceptional and the finish is always perfect.",
      name: "Rajesh Kumar",
      role: "Interior Designer",
    },
    {
      quote:
        "I have been using XSpace products for over 10 years. Their consistency in quality and timely delivery makes them stand out.",
      name: "Priya Sharma",
      role: "Architect",
    },
    {
      quote:
        "The durability and weather resistance of XSpace plywood is unmatched. Perfect for all types of construction projects.",
      name: "Mohammed Ali",
      role: "Contractor",
    },
    {
      quote:
        "We chose XSpace for our home renovation and couldn't be happier. The products are eco-friendly and long-lasting.",
      name: "Lakshmi Menon",
      role: "Homeowner",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <span className="section-pill text-[11px]">Testimonials</span>
          <h2 className="section-heading mt-4">Word of the Professionals</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Trusted by architects, interior designers, contractors, and homeowners across India.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-[32px] border border-[#e5e8f0] bg-white p-12 text-center shadow-[0_25px_60px_rgba(15,24,45,0.08)]">
            <Quote className="mx-auto h-12 w-12 text-gold" />
            <p className="mt-8 text-xl leading-relaxed text-navy-dark lg:text-2xl">
              "{testimonials[currentIndex].quote}"
            </p>
            <div className="mt-6">
              <div className="text-lg font-bold text-gold">{testimonials[currentIndex].name}</div>
              <div className="text-sm text-muted-foreground">{testimonials[currentIndex].role}</div>
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-10 bg-gold" : "w-2 bg-muted-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-base text-muted-foreground">Join thousands of satisfied customers who trust XSpace Plywood.</p>
          <button className="mt-6 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-navy-dark transition hover:bg-gold-dark">
            Start Your Project Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

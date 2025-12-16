import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Download, MessageCircle } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    console.log("Form submitted!", formData); // Debug log
    
    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Option 1: Try Web3Forms (easiest - get free access key from https://web3forms.com/)
      const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
      
      if (web3formsKey) {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject: `Quote Request from ${formData.name}`,
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone,
            message: `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`,
            to: "pruthviraj3738@gmail.com",
          }),
        });

        const result = await response.json();

        if (result.success) {
          toast.success("Your message has been sent successfully! We'll get back to you soon.");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
          });
        } else {
          throw new Error(result.message || "Failed to send");
        }
      } 
      // Option 2: Try EmailJS if configured
      else {
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (serviceId && templateId && publicKey) {
          await emailjs.send(
            serviceId,
            templateId,
            {
              to_email: 'pruthviraj3738@gmail.com',
              to_name: 'Pruthviraj',
              from_name: formData.name,
              from_email: formData.email,
              phone: formData.phone,
              message: formData.message,
              reply_to: formData.email,
            },
            publicKey
          );
          
          toast.success("Your message has been sent successfully! We'll get back to you soon.");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
          });
        } 
        // Option 3: Fallback to mailto
        else {
          const subject = encodeURIComponent(`Quote Request from ${formData.name}`);
          const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
          );
          
          window.location.href = `mailto:pruthviraj3738@gmail.com?subject=${subject}&body=${body}`;
          toast.success("Opening your email client... Please send the email to complete your request.");
          
          setTimeout(() => {
            setFormData({
              name: "",
              email: "",
              phone: "",
              message: "",
            });
          }, 1000);
        }
      }
    } catch (error) {
      toast.error("Failed to send message. Please try again or contact us directly.");
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <section id="contact" className="bg-[#f7f8fb] py-24">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <span className="section-pill text-[11px]">Get in Touch</span>
          <h2 className="section-heading mt-4">Contact Us Today</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground">
            Have a question or need a quote? We're here to help you with all your plywood and interior material
            needs.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="rounded-[32px] border border-[#e4e8f3] bg-white p-10 shadow-[0_25px_60px_rgba(15,24,45,0.08)]">
              <h3 className="text-2xl font-semibold text-navy-dark">XSpace Plywood</h3>
              <p className="text-gold text-lg">Premium Quality. Built to Last.</p>
              <p className="mt-2 text-sm text-muted-foreground">Powered by C Nanjappa Timbers</p>

              <div className="mt-8 space-y-6 text-sm text-muted-foreground">
                {[
                  {
                    icon: Phone,
                    title: "Call Us",
                    details: ["+91 9448747744", "+91 9686348614", "+91 9591625894"],
                  },
                  { icon: Mail, title: "Email Us", details: ["info@xspaceply.com"] },
                  {
                    icon: MapPin,
                    title: "Visit Us",
                    details: ["Plot No. 209 G, KIADB, Industrial Area, Hosakoppalu, Hassan"],
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <item.icon className="mt-1 h-5 w-5 text-gold" />
                    <div>
                      <p className="text-sm font-semibold text-navy-dark">{item.title}</p>
                      <div className="mt-1 space-y-1">
                        {item.details.map((detail) => (
                          <p key={detail}>{detail}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row">
                <Button asChild className="flex-1 rounded-full bg-emerald-500 text-white hover:bg-emerald-600">
                  <a href="https://wa.me/919448747744" target="_blank" rel="noreferrer">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp Us
                  </a>
                </Button>
                <Button asChild variant="outline" className="flex-1 rounded-full border-gold text-gold hover:bg-gold/10">
                  <a href="/xspaceply-brochure.pdf" download target="_blank" rel="noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Download Brochure
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-[32px] border border-gold/30 bg-white/70 p-8">
              <p className="text-lg font-semibold text-navy-dark">Special Offer!</p>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  Flat 15% OFF on bulk orders above 100 sheets
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  Free design consultation from expert architects
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-[32px] border border-[#e4e8f3] bg-white p-10 shadow-[0_25px_60px_rgba(15,24,45,0.08)]">
            <h3 className="text-2xl font-semibold text-navy-dark">Request a Quote</h3>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {[
                { name: "name", label: "Full Name", type: "text", placeholder: "Enter your full name" },
                { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
                { name: "phone", label: "Phone Number", type: "tel", placeholder: "Enter your phone number" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="text-sm font-semibold text-navy-dark">
                    {field.label} <span className="text-gold">*</span>
                  </label>
                  <Input
                    name={field.name}
                    type={field.type}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required
                    className="mt-2 h-12 rounded-2xl border border-transparent bg-[#f5f6fb] text-sm text-navy-dark focus-visible:border-gold focus-visible:ring-0"
                  />
                </div>
              ))}

              <div>
                <label className="text-sm font-semibold text-navy-dark">
                  Your Message <span className="text-gold">*</span>
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your requirements"
                  required
                  className="mt-2 rounded-2xl border border-transparent bg-[#f5f6fb] text-sm text-navy-dark focus-visible:border-gold focus-visible:ring-0"
                />
              </div>

              <Button 
                type="submit"
                disabled={isSubmitting}
                onClick={(e) => {
                  // Ensure form submission is triggered
                  const form = e.currentTarget.closest('form');
                  if (form && !form.checkValidity()) {
                    form.reportValidity();
                  }
                }}
                className="w-full rounded-full bg-gold py-6 text-base font-semibold text-navy-dark hover:bg-gold-dark disabled:opacity-50 transition-all"
              >
                {isSubmitting ? "Sending..." : "Send Quote Request"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

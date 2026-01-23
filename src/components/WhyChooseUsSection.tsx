import { CheckCircle, Leaf, MapPin, Shield, ThumbsUp } from "lucide-react";
import AnimatedItem from "@/components/AnimatedItem";

const benefits = [
  {
    icon: CheckCircle,
    title: "Freshness Guarantee",
    description: "100% satisfaction guaranteed or we'll replace your order for free.",
  },
  {
    icon: MapPin,
    title: "Locally Sourced",
    description: "We partner with local farms to bring you the freshest seasonal produce.",
  },
  {
    icon: ThumbsUp,
    title: "Competitive Prices",
    description: "Premium quality at prices that won't break the bank.",
  },
  {
    icon: Shield,
    title: "Quality Assured",
    description: "Every fruit is inspected to meet our high standards before reaching you.",
  },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Home Chef",
    content:
      "FreshPick has transformed my cooking! The quality and freshness of their fruits is unmatched. My family can taste the difference.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Restaurant Owner",
    content:
      "We've been sourcing from FreshPick for years. Their bulk order service and consistent quality make them an invaluable partner.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Health Enthusiast",
    content:
      "The organic selection is amazing! I love knowing exactly where my food comes from. Best fruit shop in town!",
    rating: 5,
  },
];

const WhyChooseUsSection = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Benefits */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Leaf className="w-4 h-4" />
            Why Choose Us
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            The FreshPick Difference
          </h2>
          <p className="text-muted-foreground text-lg">
            We're not just selling fruits – we're delivering a promise of quality, 
            freshness, and exceptional service.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit, index) => (
            <AnimatedItem
              key={index}
              animation="fade-in-up"
              delay={index * 100}
              threshold={0.1}
            >
              <div
                className="text-center p-6 rounded-2xl bg-card shadow-soft hover:shadow-card transition-all duration-300 group"
              >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <benefit.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {benefit.description}
              </p>
              </div>
            </AnimatedItem>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            What Our Customers Say
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <AnimatedItem
              key={index}
              animation="fade-in-up"
              delay={index * 150}
              threshold={0.1}
            >
              <div
                className="bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-hover transition-all duration-300"
              >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-lemon text-lg">★</span>
                ))}
              </div>
              
              {/* Content */}
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-display font-bold text-primary">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;

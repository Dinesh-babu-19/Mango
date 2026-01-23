import { Truck, Gift, Package, Clock } from "lucide-react";
import AnimatedItem from "@/components/AnimatedItem";

const services = [
  {
    icon: Truck,
    title: "Fresh Fruit Delivery",
    description:
      "Get farm-fresh fruits delivered straight to your doorstep. Same-day delivery available for orders placed before 2 PM.",
    features: ["Free delivery over $50", "Eco-friendly packaging", "Temperature-controlled transport"],
    color: "primary",
  },
  {
    icon: Gift,
    title: "Custom Fruit Baskets",
    description:
      "Create the perfect gift with our beautifully arranged fruit baskets. Ideal for birthdays, holidays, and special occasions.",
    features: ["Personalized arrangements", "Premium packaging", "Gift cards available"],
    color: "secondary",
  },
  {
    icon: Package,
    title: "Bulk Orders",
    description:
      "Planning an event? We offer competitive pricing for bulk orders. Perfect for weddings, corporate events, and parties.",
    features: ["Volume discounts", "Scheduled deliveries", "Custom selections"],
    color: "accent",
  },
  {
    icon: Clock,
    title: "Daily Fresh Arrivals",
    description:
      "We receive new shipments every morning ensuring you always get the freshest produce. Follow us for daily updates!",
    features: ["Morning restocks", "Seasonal specials", "First pick for members"],
    color: "primary",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            🚚 Our Services
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            How We Serve You
          </h2>
          <p className="text-muted-foreground text-lg">
            More than just a fruit shop – we're your partner in fresh, healthy living.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedItem
              key={index}
              animation="fade-in-up"
              delay={index * 150}
              threshold={0.1}
            >
              <div
                className="group bg-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-hover transition-all duration-300"
              >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    service.color === "primary"
                      ? "bg-primary/10 text-primary"
                      : service.color === "secondary"
                      ? "bg-secondary/20 text-secondary"
                      : "bg-accent/20 text-accent"
                  }`}
                >
                  <service.icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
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

export default ServicesSection;

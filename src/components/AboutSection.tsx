import { Leaf, Award, Heart } from "lucide-react";
import AnimatedItem from "@/components/AnimatedItem";
import shopInterior from "@/assets/shop-interior.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-fresh">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <AnimatedItem animation="fade-in-right" delay={0} threshold={0.2}>
            <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-hover">
              <img
                src={shopInterior}
                alt="FreshPick store interior with fresh fruits"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative background */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-primary/10 rounded-2xl -z-0" />
            {/* Years badge */}
            <div className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 bg-secondary text-secondary-foreground px-6 py-4 rounded-xl shadow-card z-20">
              <p className="text-3xl md:text-4xl font-display font-bold">25+</p>
              <p className="text-sm font-medium">Years of Quality</p>
            </div>
            </div>
          </AnimatedItem>

          {/* Content */}
          <AnimatedItem animation="fade-in-left" delay={200} threshold={0.2}>
            <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <Leaf className="w-4 h-4" />
              Our Story
            </div>
            
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              A Family Tradition of{" "}
              <span className="text-gradient">Fresh Quality</span>
            </h2>
            
            <p className="text-muted-foreground text-lg mb-6">
              Since 1998, FreshPick has been the heart of our community's 
              love for fresh, quality produce. What started as a small family 
              stall at the local farmers' market has grown into a beloved 
              destination for fruit enthusiasts.
            </p>
            
            <p className="text-muted-foreground mb-8">
              We work directly with local farmers and trusted growers to bring 
              you the finest seasonal fruits. Every piece is handpicked to ensure 
              you receive nothing but the best. Our commitment to freshness means 
              new arrivals every single day.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-card shadow-soft">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Quality First</h3>
                  <p className="text-sm text-muted-foreground">
                    Only the finest fruits make it to our shelves
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-card shadow-soft">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Community Love</h3>
                  <p className="text-sm text-muted-foreground">
                    Proudly serving our neighbors for 25 years
                  </p>
                </div>
              </div>
            </div>
            </div>
          </AnimatedItem>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

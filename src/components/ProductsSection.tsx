import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedItem from "@/components/AnimatedItem";
import seasonalFruits from "@/assets/seasonal-fruits.jpg";
import exoticFruits from "@/assets/exotic-fruits.jpg";
import organicFruits from "@/assets/organic-fruits.jpg";
import fruitBasket from "@/assets/fruit-basket.jpg";

const categories = [
  {
    id: "seasonal",
    name: "Seasonal Fruits",
    description: "Fresh picks that celebrate each season's finest offerings",
    image: seasonalFruits,
    items: ["Apples", "Pears", "Oranges", "Pomegranates"],
  },
  {
    id: "exotic",
    name: "Exotic Fruits",
    description: "Rare and unique fruits from around the world",
    image: exoticFruits,
    items: ["Dragon Fruit", "Passion Fruit", "Starfruit", "Mangosteen"],
  },
  {
    id: "organic",
    name: "Organic Options",
    description: "Certified organic fruits grown with care",
    image: organicFruits,
    items: ["Organic Apples", "Berries", "Citrus", "Stone Fruits"],
  },
  {
    id: "baskets",
    name: "Fruit Baskets",
    description: "Beautifully arranged baskets perfect for gifting",
    image: fruitBasket,
    items: ["Gift Baskets", "Party Platters", "Corporate Gifts", "Custom Orders"],
  },
];

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState("seasonal");

  return (
    <section id="products" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-4">
            🍎 Our Products
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Explore Our Fresh Selection
          </h2>
          <p className="text-muted-foreground text-lg">
            From everyday favorites to exotic treasures, discover fruits that bring 
            joy to every bite.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <AnimatedItem
              key={category.id}
              animation="scale-in"
              delay={index * 100}
              threshold={0.1}
            >
              <div
                className={`group relative rounded-2xl overflow-hidden shadow-card transition-all duration-500 ${
                  activeCategory === category.id
                    ? "ring-2 ring-primary"
                    : "hover:shadow-hover"
                }`}
              >
              {/* Image */}
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display text-xl font-bold text-background mb-2">
                  {category.name}
                </h3>
                <p className="text-background/80 text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {category.items.slice(0, 3).map((item, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded-full bg-background/20 text-background backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                  {category.items.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-background/20 text-background backdrop-blur-sm">
                      +{category.items.length - 3} more
                    </span>
                  )}
                </div>
              </div>
              </div>
            </AnimatedItem>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="fresh" size="lg">
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;

import { motion } from "framer-motion";
import { Shield, Zap, Clock, CreditCard, Star, HeadphonesIcon } from "lucide-react";

const features = [
  { icon: Zap, title: "Instant Delivery", desc: "Boosts applied within 30 seconds of purchase automatically." },
  { icon: Shield, title: "100% Safe & Legal", desc: "Fully compliant methods with zero risk to your account." },
  { icon: CreditCard, title: "Multiple Payments", desc: "PayPal, credit card, crypto — pay however you prefer." },
  { icon: Clock, title: "Full Warranty", desc: "Every boost comes with a complete warranty and auto-replacement." },
  { icon: Star, title: "Trusted Since 2024", desc: "150+ servers boosted with 5-star average ratings." },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Real human support available around the clock via Discord." },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium mb-3">Why Choose Us</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Premium <span className="gradient-text">Features</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="glass rounded-xl p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

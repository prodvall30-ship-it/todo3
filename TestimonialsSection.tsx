import { motion } from "framer-motion";
import { ShoppingCart, CreditCard, Rocket, PartyPopper } from "lucide-react";

const steps = [
  { icon: ShoppingCart, title: "Choose Package", desc: "Browse our selection of boosts and services" },
  { icon: CreditCard, title: "Secure Payment", desc: "Pay with PayPal, crypto, or card" },
  { icon: Rocket, title: "Instant Delivery", desc: "Receive your boosts within 30 seconds" },
  { icon: PartyPopper, title: "Enjoy!", desc: "Celebrate your enhanced community" },
];

const HowItWorks = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <p className="text-sm text-primary font-medium mb-3">Simple 3-Step Process</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            How It <span className="gradient-text">Works</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="glass rounded-xl p-6 text-center group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary mx-auto mb-4 flex items-center justify-center group-hover:glow-primary-sm transition-shadow duration-300">
                <step.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <p className="text-xs text-primary font-medium mb-2">Step {i + 1}</p>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "How fast is the delivery?",
    a: "All boosts are delivered within 30 seconds of purchase through our fully automated system. No manual handling required.",
  },
  {
    q: "Is it safe for my server?",
    a: "Absolutely. We use 100% legal and compliant methods. There is zero risk to your Discord account or server. We've been operating safely since 2020.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept PayPal, all major credit/debit cards, and cryptocurrency. All payments are processed securely.",
  },
  {
    q: "Do you offer a warranty?",
    a: "Yes! Every boost comes with a full warranty for the entire duration. If a boost drops early, it's automatically replaced at no extra cost.",
  },
  {
    q: "Can I boost multiple servers?",
    a: "Yes, you can distribute your boosts across multiple servers. Simply provide the invite links during checkout.",
  },
  {
    q: "What happens after I purchase?",
    a: "After payment, you'll receive instant access to our automated system which applies the boosts to your server within seconds.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-12"
        >
          <p className="text-sm text-primary font-medium mb-3">Got Questions?</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass rounded-xl px-6 border-none"
              >
                <AccordionTrigger className="text-foreground font-display font-medium text-left hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Alex M.", role: "Server Owner", rating: 5, text: "Fastest delivery I've ever seen. Boosts were applied in under 20 seconds. Will definitely be back for more!", avatar: "A" },
  { name: "Sarah K.", role: "Community Manager", rating: 5, text: "We've been using VallBoosts for 6 months now. The warranty system is flawless — instant replacements every time.", avatar: "S" },
  { name: "Mike R.", role: "Gaming Community", rating: 5, text: "Best prices I've found anywhere. Level 3 boosts for our server at a fraction of what we used to pay.", avatar: "M" },
  { name: "Jessica T.", role: "Discord Moderator", rating: 5, text: "The support team is incredible. Had a question at 3 AM and got a response within 5 minutes. Outstanding service!", avatar: "J" },
  { name: "David L.", role: "Streamer", rating: 4, text: "Great value for money. The Nitro subscription was activated instantly. My community loves the new perks.", avatar: "D" },
  { name: "Emily W.", role: "Art Community", rating: 5, text: "We needed 50 boosts for our art server and VallBoosts delivered all of them within a minute. Incredible!", avatar: "E" },
];

const TestimonialsSection = () => {
  return (
    <section id="reviews" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="text-xs text-muted-foreground font-medium">Happy Customers</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            What Our <span className="gradient-text">Customers</span> Say
          </h2>
          <p className="text-muted-foreground">Trusted by thousands of Discord communities worldwide.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${j < review.rating ? "text-yellow-400 fill-yellow-400" : "text-muted"}`}
                  />
                ))}
              </div>
              
              <div className="relative mb-4">
                <Quote className="w-6 h-6 text-primary/20 absolute -top-1 -left-1" />
                <p className="text-sm text-muted-foreground leading-relaxed pl-4">
                  {review.text}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-display font-bold text-sm">
                  {review.avatar}
                </div>
                <div>
                  <p className="text-sm font-display font-semibold text-foreground">{review.name}</p>
                  <p className="text-xs text-muted-foreground">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16"
        >
          {[
            { value: "150+", label: "Servers Boosted" },
            { value: "4.9/5", label: "Average Rating" },
            { value: "99.9%", label: "Uptime" },
            { value: "<30s", label: "Avg. Delivery" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-display font-bold gradient-text">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

import { Link } from "react-router-dom";
import { Zap, Shield, Headphones, ArrowRight } from "lucide-react";
import logoIcon from "@/assets/logo-icon.png";

const Footer = () => {
  return (
    <footer className="border-t border-border">
      {/* CTA Banner */}
      <div className="container mx-auto px-6 py-16">
        <div className="glass rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10 pointer-events-none" />
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-3">
              Ready to <span className="gradient-text">Boost</span> Your Server?
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Join thousands of satisfied customers and level up your Discord server today.
            </p>
            <a
              href="https://discord.gg/vallboosts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-medium glow-primary-sm hover:shadow-lg transition-all"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={logoIcon} alt="VallBoosts" className="w-8 h-8 object-contain" />
              <span className="font-display font-bold text-lg text-foreground">
                Vall<span className="gradient-text">Boosts</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The most trusted provider for Discord server boosts, Nitro, and members at unbeatable prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#products" className="text-muted-foreground hover:text-foreground transition-colors">Products</a></li>
              <li><a href="#reviews" className="text-muted-foreground hover:text-foreground transition-colors">Reviews</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a></li>
              <li><Link to="/terms" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Why Us */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Why VallBoosts</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground"><Zap className="w-3.5 h-3.5 text-primary" /> Instant Delivery</li>
              <li className="flex items-center gap-2 text-muted-foreground"><Shield className="w-3.5 h-3.5 text-primary" /> Full Warranty</li>
              <li className="flex items-center gap-2 text-muted-foreground"><Headphones className="w-3.5 h-3.5 text-primary" /> 24/7 Support</li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Community</h4>
            <p className="text-sm text-muted-foreground mb-4">Join our Discord for support, updates, and exclusive deals.</p>
            <a
              href="https://discord.gg/vallboosts"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-primary/20 hover:text-foreground px-4 py-2 rounded-lg text-sm font-medium transition-all"
            >
              Join Discord <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2026 VallBoosts. All rights reserved.</p>
          <p className="text-xs text-muted-foreground/60">Not affiliated with Discord Inc.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import logoIcon from "@/assets/logo-icon.png";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="glass border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <img src={logoIcon} alt="VallBoosts" className="w-8 h-8 object-contain" />
          </Link>
          <h1 className="text-xl font-display font-bold text-foreground">Terms of Service</h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 max-w-3xl">
        <p className="text-sm text-muted-foreground mb-12">Last updated: March 2026</p>

        {/* Disclaimer */}
        <div className="glass rounded-xl p-6 mb-12 border-primary/20">
          <h2 className="text-lg font-display font-bold text-foreground mb-2">⚠️ Disclaimer</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            VallBoosts is <span className="text-foreground font-medium">not affiliated with, endorsed by, or in any way officially connected to Discord Inc.</span> or any of its subsidiaries or affiliates. The name "Discord" and related marks are trademarks of Discord Inc. All references to Discord are for identification purposes only and do not imply any endorsement or partnership.
          </p>
        </div>

        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">1. Service Description</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              VallBoosts provides Discord server boost services, Discord Nitro subscriptions, and related enhancement services. All services are delivered through automated systems designed for speed, reliability, and security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">2. Eligibility</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You must be at least 13 years of age to use our services. By placing an order, you confirm that you meet this requirement and have the legal authority to enter into a binding agreement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">3. Orders & Delivery</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All orders are processed automatically and typically delivered within 30 seconds of payment confirmation. Delivery times may vary depending on demand and system availability. We make every effort to fulfill orders promptly but do not guarantee specific delivery times.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">4. Warranty & Replacements</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All boost packages include a full warranty for their stated duration. If a boost drops before the warranty period ends, we will replace it at no additional cost. Warranty claims are handled automatically through our system. Replacement timelines are not guaranteed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">5. Payments & Refunds</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Payments are processed securely through our payment providers. Refunds are handled on a case-by-case basis. Once a service has been delivered and activated, refunds may not be available. Contact our support team for any payment-related inquiries.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">6. User Responsibilities</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You are responsible for providing accurate server information and ensuring your server is properly configured to receive boosts. You agree not to use our services for any illegal or unauthorized purposes. We are not responsible for any actions taken by Discord regarding your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">7. Limitation of Liability</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              VallBoosts is not responsible for any damages arising from the use of our services. We do not guarantee uninterrupted or error-free service. We reserve the right to modify, suspend, or discontinue any service at any time without prior notice.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">8. Changes to Terms</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We reserve the right to update these terms at any time. Continued use of our services after changes constitutes acceptance of the revised terms. Material changes will be communicated through our Discord server or website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">9. Contact</h2>
             <p className="text-sm text-muted-foreground leading-relaxed">
               For questions or support, please reach out through our{" "}
               <a href="https://discord.gg/vallboosts" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                 Discord server
               </a>.
             </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center text-xs text-muted-foreground">
          © 2026 VallBoosts. All rights reserved. Not affiliated with Discord Inc.
        </div>
      </div>
    </div>
  );
};

export default Terms;

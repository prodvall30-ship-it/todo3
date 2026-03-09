const items1 = [
  "150+ Servers Boosted",
  "Instant 30-Second Delivery",
  "100% Legal & Secure",
  "Premium Nitro Available",
  "24/7 Expert Support",
  "99.9% Uptime Guarantee",
  "5-Star Customer Reviews",
  "Full Warranty Included",
];

const items2 = [
  "Server Boosts from $1.99",
  "Professional Features",
  "Member Growth Services",
  "Limited: 10% Off WELCOME10",
  "Trusted Since 2020",
  "Crypto & Card Payments",
  "Automated Delivery",
  "Level 3 Unlocks Available",
];

const MarqueeBanner = () => {
  const repeated1 = [...items1, ...items1];
  const repeated2 = [...items2, ...items2];

  return (
    <div className="relative py-1 border-y border-border/50 overflow-hidden bg-secondary/20 will-change-transform">
      {/* Row 1 */}
      <div className="flex whitespace-nowrap marquee py-3">
        {repeated1.map((item, i) => (
          <span key={i} className="mx-6 text-sm text-muted-foreground flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full gradient-primary flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
      <div className="h-px bg-border/30" />
      {/* Row 2 - reverse direction */}
      <div className="flex whitespace-nowrap marquee-reverse py-3">
        {repeated2.map((item, i) => (
          <span key={i} className="mx-6 text-sm text-muted-foreground flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeBanner;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, TrendingUp, Zap, Shield, Clock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSellAuthEmbed } from "@/hooks/useSellAuthEmbed";

const SHOP_ID = 220173;

type Product = {
  boosts: number;
  price: string;
  originalPrice?: string;
  perBoost: string;
  level: string;
  warranty: string;
  popular?: boolean;
  trending?: boolean;
  features: string[];
  productId?: number;
  variantId?: number;
};

const tabs = [
  { id: "1month", label: "1 Month Boosts", icon: Zap },
  { id: "3month", label: "3 Month Boosts", icon: Shield },
  { id: "1year", label: "1 Year Boosts", icon: Clock },
  { id: "members", label: "Members", icon: TrendingUp },
];

const products: Record<string, Product[]> = {
  "1month": [
    { boosts: 8,  price: "$5.89",  perBoost: "$0.74", level: "Level 2", warranty: "30 Days", features: ["30 Days Warranty", "Instant Delivery", "Server Level 2"], productId: 644597, variantId: 1014637 },
    { boosts: 14, price: "$8.89",  perBoost: "$0.64", level: "Level 3", warranty: "30 Days", popular: true, features: ["30 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644598, variantId: 1014638 },
    { boosts: 20, price: "$12.89", perBoost: "$0.64", level: "Level 3", warranty: "30 Days", features: ["30 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644600, variantId: 1014639 },
    { boosts: 30, price: "$17.99", perBoost: "$0.60", level: "Level 3", warranty: "30 Days", trending: true, features: ["30 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644599, variantId: 1014645 },
  ],
  "3month": [
    { boosts: 8,  price: "$9.99",  perBoost: "$1.25", level: "Level 2", warranty: "90 Days", features: ["90 Days Warranty", "Instant Delivery", "Server Level 2"], productId: 644601, variantId: 1014657 },
    { boosts: 14, price: "$14.89", perBoost: "$1.06", level: "Level 3", warranty: "90 Days", popular: true, features: ["90 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644602, variantId: 1014664 },
    { boosts: 20, price: "$20.99", perBoost: "$1.05", level: "Level 3", warranty: "90 Days", features: ["90 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644603, variantId: 1014665 },
    { boosts: 30, price: "$29.89", perBoost: "$1.00", level: "Level 3", warranty: "90 Days", trending: true, features: ["90 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644604, variantId: 1014666 },
  ],
  "1year": [
    { boosts: 8,  price: "$35.99", perBoost: "$4.50", level: "Level 2", warranty: "365 Days", features: ["365 Days Warranty", "Instant Delivery", "Server Level 2"], productId: 644605, variantId: 1014667 },
    { boosts: 14, price: "$50.89", perBoost: "$3.64", level: "Level 3", warranty: "365 Days", popular: true, features: ["365 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644606, variantId: 1014668 },
    { boosts: 20, price: "$68.99", perBoost: "$3.45", level: "Level 3", warranty: "365 Days", features: ["365 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644607, variantId: 1014669 },
    { boosts: 30, price: "$89.99", perBoost: "$3.00", level: "Level 3", warranty: "365 Days", trending: true, features: ["365 Days Warranty", "Instant Delivery", "Server Level 3"], productId: 644609, variantId: 1014675 },
  ],
  "members": [
    { boosts: 500, price: "$3.00",  perBoost: "$0.006", level: "Online Members", warranty: "Guaranteed", popular: true, features: ["Real Accounts", "Instant Delivery", "No Drop Guarantee", "24/7 Support", "Custom Roles"], productId: 644619, variantId: 1014694 },
    { boosts: 500, price: "$2.50",  perBoost: "$0.005", level: "Offline Members", warranty: "Guaranteed", trending: true, features: ["Real Accounts", "Instant Delivery", "No Drop Guarantee", "24/7 Support", "Custom Roles"], productId: 644620, variantId: 1014695 },
  ],
};

const ProductsSection = () => {
  const [activeTab, setActiveTab] = useState("1month");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [loadingProduct, setLoadingProduct] = useState<string | null>(null);
  const { checkout, captcha, modal } = useSellAuthEmbed();

  const isMembers = activeTab === "members";

  const handleBuy = async (product: Product) => {
    if (!product.productId || !product.variantId) {
      window.open("https://vallshop.mysellauth.com", "_blank");
      return;
    }

    const key = `${product.productId}-${product.variantId}`;
    setLoadingProduct(key);

    try {
      await checkout({
        cart: [{ productId: product.productId, variantId: product.variantId, quantity: 1 }],
        shopId: SHOP_ID,
        modal: true,
      });
    } finally {
      setLoadingProduct(null);
    }
  };

  return (
    <section id="products" className="py-24 relative">
      {/* Background effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs text-muted-foreground font-medium">Premium Store</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Choose Your <span className="gradient-text">Perfect Plan</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Boost your Discord server with unbeatable prices, instant delivery, and full warranty protection.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? "gradient-primary text-primary-foreground glow-primary-sm shadow-lg"
                  : "glass text-muted-foreground hover:text-foreground hover:border-primary/20"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${
              isMembers ? "lg:grid-cols-2 mx-auto max-w-2xl" : "lg:grid-cols-4"
            }`}
          >
            {products[activeTab].map((product, i) => {
              const productKey = `${product.productId}-${product.variantId}`;
              const isThisLoading = loadingProduct === productKey;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`relative rounded-2xl p-[1px] transition-all duration-500 ${
                    product.popular
                      ? "bg-gradient-to-b from-primary/60 via-accent/30 to-transparent"
                      : hoveredCard === i
                      ? "bg-gradient-to-b from-primary/30 via-transparent to-transparent"
                      : "bg-gradient-to-b from-border/50 via-transparent to-transparent"
                  }`}
                >
                  <div className={`relative glass rounded-2xl p-6 flex flex-col h-full transition-all duration-300 ${
                    product.popular ? "bg-card/90" : ""
                  }`}>
                    {/* Badge */}
                    {product.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1.5 shadow-lg glow-primary-sm">
                        <Sparkles className="w-3 h-3" /> Most Popular
                      </div>
                    )}
                    {product.trending && !product.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
                        <TrendingUp className="w-3 h-3" /> Best Value
                      </div>
                    )}

                    {/* Header */}
                    <div className="mb-5">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${product.popular ? "gradient-primary" : "bg-primary/10"}`}>
                          <Zap className={`w-4 h-4 ${product.popular ? "text-primary-foreground" : "text-primary"}`} />
                        </div>
                        <h3 className="text-lg font-display font-bold text-foreground leading-tight">
                          {isMembers
                            ? `${product.boosts.toLocaleString()} ${product.level}`
                            : `${product.boosts} Server Boosts`}
                        </h3>
                      </div>
                      <p className="text-xs text-muted-foreground ml-10">
                        {product.warranty} warranty included
                      </p>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-display font-bold gradient-text">{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                        )}
                      </div>
                      <span className="text-xs text-muted-foreground mt-1 block">
                        {product.perBoost} per {isMembers ? "member" : "boost"}
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-border/50 mb-5" />

                    {/* Features */}
                    <div className="space-y-2.5 mb-6 flex-1">
                      {product.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2.5 text-sm">
                          <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                            <Check className="w-2.5 h-2.5 text-primary" />
                          </div>
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Button */}
                    <Button
                      className={`w-full group transition-all duration-300 ${
                        product.popular
                          ? "gradient-primary text-primary-foreground glow-primary-sm hover:shadow-lg"
                          : "bg-secondary text-secondary-foreground hover:bg-primary/20 hover:text-foreground"
                      }`}
                      disabled={loadingProduct !== null}
                      onClick={() => handleBuy(product)}
                    >
                      {isThisLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      ) : null}
                      Buy Now
                      {!isThisLoading && (
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      )}
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {captcha}
      {modal}
    </section>
  );
};

export default ProductsSection;

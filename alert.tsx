import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoFull from "@/assets/logo-full.png";
import logoIcon from "@/assets/logo-icon.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "Products", href: "#products" },
    { label: "Features", href: "#features" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "glass shadow-lg shadow-primary/5" : "bg-transparent"
    }`}>
      <div className="container mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img src={logoIcon} alt="VallBoosts" className="h-16 object-contain" />
        </a>

        {/* Center nav links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground gap-2" asChild>
            <a href="https://discord.gg/vallboosts" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4" />
              Discord
            </a>
          </Button>
          <Button size="sm" className="gradient-primary text-primary-foreground glow-primary-sm gap-2 px-5" asChild>
            <a href="#products">
              <ShoppingCart className="w-4 h-4" />
              Shop Now
            </a>
          </Button>
        </div>

        {/* Mobile menu */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden glass border-t border-border animate-in slide-in-from-top-2 duration-200 ease-out">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors py-2 px-3 rounded-lg hover:bg-secondary/50"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-border mt-2 flex flex-col gap-2">
              <Button variant="ghost" className="justify-start text-muted-foreground gap-2" asChild>
                <a href="https://discord.gg/vallboosts" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" /> Discord
                </a>
              </Button>
              <Button className="gradient-primary text-primary-foreground gap-2" asChild>
                <a href="#products" onClick={() => setIsOpen(false)}>
                  <ShoppingCart className="w-4 h-4" /> Shop Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

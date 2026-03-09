@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

@layer base {
  :root {
    --background: 270 18% 7%;
    --foreground: 300 10% 95%;

    --card: 270 16% 10%;
    --card-foreground: 300 10% 95%;

    --popover: 270 16% 10%;
    --popover-foreground: 300 10% 95%;

    --primary: 295 80% 55%;
    --primary-foreground: 0 0% 100%;

    --secondary: 270 14% 15%;
    --secondary-foreground: 300 10% 90%;

    --muted: 270 14% 15%;
    --muted-foreground: 270 8% 50%;

    --accent: 320 90% 60%;
    --accent-foreground: 0 0% 100%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 270 12% 17%;
    --input: 270 12% 17%;
    --ring: 295 80% 55%;

    --radius: 0.75rem;

    --glow-primary: 295 80% 55%;
    --glow-accent: 320 90% 60%;
    --surface-glass: 270 16% 9%;

    --sidebar-background: 270 18% 7%;
    --sidebar-foreground: 300 10% 95%;
    --sidebar-primary: 295 80% 55%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 270 14% 15%;
    --sidebar-accent-foreground: 300 10% 95%;
    --sidebar-border: 270 12% 17%;
    --sidebar-ring: 295 80% 55%;
  }
}

@layer base {
  html {
    scroll-behavior: smooth;
  }
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground font-body antialiased;
  }
  h1, h2, h3, h4, h5, h6 {
    @apply font-display;
  }
}

@layer utilities {
  .glow-primary {
    box-shadow: 0 0 30px -5px hsl(var(--primary) / 0.5), 0 0 60px -10px hsl(var(--accent) / 0.25);
  }
  .glow-primary-sm {
    box-shadow: 0 0 15px -3px hsl(var(--primary) / 0.4);
  }
  .glow-text {
    text-shadow: 0 0 40px hsl(var(--primary) / 0.6);
  }
  .glass {
    background: hsl(var(--surface-glass) / 0.6);
    backdrop-filter: blur(16px);
    border: 1px solid hsl(var(--border) / 0.5);
  }
  .gradient-primary {
    background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)));
  }
  .gradient-text {
    background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .marquee {
    animation: marquee 30s linear infinite;
  }
  .marquee-reverse {
    animation: marquee-reverse 30s linear infinite;
  }
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes marquee-reverse {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
}

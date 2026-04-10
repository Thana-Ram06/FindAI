import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Home } from "@/pages/Home";
import { Footer } from "@/components/Footer";

function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar isDark={isDark} onToggleDark={() => setIsDark((d) => !d)} />
      <Home />
      <Footer />
    </div>
  );
}

export default App;

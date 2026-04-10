import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Home } from "@/pages/Home";
import { CategoryPage } from "@/pages/CategoryPage";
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
      <Switch>
        <Route path="/category/:slug">
          {(params) => <CategoryPage slug={params.slug} />}
        </Route>
        <Route>
          <Home />
        </Route>
      </Switch>
      <Footer />
    </div>
  );
}

export default App;

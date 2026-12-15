import { Header } from "./components/layout/Header.tsx";
import { Hero } from "./components/hero/Hero.tsx";

export default function App() {
  return (
    <div className="min-h-svh bg-canvas text-ink">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  );
}

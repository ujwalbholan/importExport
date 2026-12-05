import { About } from "./components/about";
import { Contact } from "./components/contact";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { Process } from "./components/process";
import { Products } from "./components/products";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--cream)] text-[var(--ink)]">
      <Header />
      <Hero />
      <Products />
      <Process />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

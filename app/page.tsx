import Hero from "@/components/Hero";
import FeaturedEvents from "@/components/FeaturedEvents";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main className="bg-background overflow-x-hidden scroll-smooth min-h-screen">

      <Reveal>
        <Hero />
      </Reveal>

      <Reveal>
        <FeaturedEvents />
      </Reveal>

      <Reveal>
        <Footer />
      </Reveal>

    </main>
  );
}
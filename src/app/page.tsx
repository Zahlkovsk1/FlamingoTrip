import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import FeaturedTrips from "@/components/sections/FeaturedTrips";
import Hero from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedTrips />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
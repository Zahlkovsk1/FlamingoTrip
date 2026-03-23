import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Contact from "@/components/sections/Contact";
import FeaturedTrips from "@/components/sections/FeaturedTrips";
import Hero from "@/components/sections/Hero";
import Journal from "@/components/sections/Journal";
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedTrips />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
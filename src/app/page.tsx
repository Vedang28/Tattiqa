import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import CoreValues from "@/components/CoreValues";
import ClientsIndustries from "@/components/ClientsIndustries";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhoWeAre />
        <CoreValues />
        <ClientsIndustries />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

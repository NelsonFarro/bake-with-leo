import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Mixing from "@/components/sections/Mixing";
import Baking from "@/components/sections/Baking";
import Frosting from "@/components/sections/Frosting";
import Masterpiece from "@/components/sections/Masterpiece";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full">
        <Hero />
        <Mixing />
        <Baking />
        <Frosting />
        <Masterpiece />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}


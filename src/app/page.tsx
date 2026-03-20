import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuemSomos from "@/components/QuemSomos";
import Servicos from "@/components/Servicos";
import Diferenciais from "@/components/Diferenciais";
import Contato from "@/components/Contato";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuemSomos />
      <Servicos />
      <Diferenciais />
      <Contato />
      <Footer />
    </>
  );
}

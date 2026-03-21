import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuemSomos from "@/components/QuemSomos";
import Servicos from "@/components/Servicos";
import Diferenciais from "@/components/Diferenciais";
import Parceiros from "@/components/Parceiros";
import Unidades from "@/components/Unidades";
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
      <Parceiros />
      <Unidades />
      <Contato />
      <Footer />
    </>
  );
}

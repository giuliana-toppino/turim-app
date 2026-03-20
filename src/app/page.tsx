import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import QuemSomos from "@/components/QuemSomos";
import SobreNos from "@/components/SobreNos";
import Servicos from "@/components/Servicos";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <QuemSomos />
      <Servicos />
      <SobreNos />
    </>
  );
}

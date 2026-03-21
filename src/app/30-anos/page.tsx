import type { Metadata } from "next";
import TrintaAnos from "@/components/TrintaAnos";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "30 Anos | Grupo Turim",
  description: "Conheça a trajetória de 30 anos do Grupo Turim no agronegócio brasileiro.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <TrintaAnos />
      <Footer />
    </>
  );
}

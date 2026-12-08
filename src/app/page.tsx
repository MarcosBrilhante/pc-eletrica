/*
  kind: service (eletricista, residencial e comercial)
  deal: hero split (texto à esquerda, capa de cordel com a lâmpada 3D à direita: o 3D que o cliente pediu) ·
  paleta Cordel (papel de capa laranja, tinta, papel-jornal, luz do filamento; a direção escolhida, folheto de cordel pernambucano) ·
  type zilla (Zilla Slab / Rethink Sans; a primeira, newsreader, não combina com tipo de madeira) ·
  nav-centre · footer-visit · close-photo · dark-band (área atendida) · buttons arrow · mark wordmark ·
  moments picture-develops (#trabalhos) e word-highlight (#avisos)
*/
import Nav from "@/components/Nav";
import PowerGrid from "@/components/PowerGrid";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Verse from "@/components/Verse";
import Steps from "@/components/Steps";
import Area from "@/components/Area";
import Faq from "@/components/Faq";
import Closing from "@/components/Closing";
import ActionBar from "@/components/ActionBar";

export default function Home() {
  return (
    <>
      <PowerGrid />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Verse />
        <Steps />
        <Area />
        <Faq />
      </main>
      <Closing />
      <ActionBar />
    </>
  );
}

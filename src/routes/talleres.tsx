import { createFileRoute } from "@tanstack/react-router";
import { DiagnosisCta, Taller, WhyUs } from "@/components/site/Sections";
import { site } from "@/content/site";
import { whyUs } from "@/content/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/talleres")({
  head: () => seo({ title: `Servicios para talleres | ${site.name}`, description: "Aliado de talleres: diagnóstico computarizado, análisis de señales con osciloscopio, prueba de componentes, simulación de sensores y rastreo de cortocircuitos.", path: "/talleres" }),
  component: () => (
    <>
      <h1 className="sr-only">Servicios especializados para talleres</h1>
      <Taller showServiceImages />
      <WhyUs image={whyUs.workshopImage} />
      <div className="pb-20"><DiagnosisCta /></div>
    </>
  ),
});

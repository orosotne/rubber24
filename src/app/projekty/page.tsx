import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/layout";

const projectTitle =
  "Výskum a vývoj ekologických gumárenských zmesí z alternatívnych rastlinných zdrojov";
const poster = "/projekty/plagat-rubber24.png";

export const metadata: Metadata = {
  title: "Projekty | RUBBER 24",
  description: projectTitle,
  alternates: { canonical: "/projekty" },
  openGraph: {
    title: "Projekty | RUBBER 24",
    description: projectTitle,
    url: "/projekty",
  },
};

const projectFacts = [
  { label: "Trvanie", value: "01/2026 – 12/2027" },
  { label: "Celkový rozpočet", value: "1 222 119,45 €" },
  { label: "Financovanie zo strany EÚ", value: "794 377,62 €" },
];

export default function ProjectsPage() {
  return (
    <>
      <main
        id="projektovy-plagat"
        className="scroll-mt-20 border-t border-slate-100 bg-slate-50 py-8 md:scroll-mt-24 md:py-12"
      >
        <div className="container-custom">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest">Projekty</p>
          <h1 className="max-w-4xl text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {projectTitle}
          </h1>

          <div className="mt-6 grid items-start gap-8 md:grid-cols-2 lg:gap-12">
            <figure className="min-w-0">
              <figcaption className="mb-3">
                <a
                  href={poster}
                  className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
                >
                  Otvoriť plagát v plnom rozlíšení (PNG)
                </a>
              </figcaption>
              <Image
                src={poster}
                alt="Projektový plagát RUBBER 24. Podrobnosti o projekte sú uvedené aj v texte na tejto stránke."
                width={1608}
                height={2930}
                sizes="(min-width: 1280px) 584px, (min-width: 1024px) calc(50vw - 56px), (min-width: 768px) calc(50vw - 40px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                className="h-auto w-full border border-slate-300 bg-white"
              />
            </figure>

            <section aria-labelledby="o-projekte" className="min-w-0 space-y-6">
              <div>
                <h2 id="o-projekte" className="mb-2 text-xl font-bold">O projekte</h2>
                <p>
                  Projekt skúma udržateľné materiály pre gumárenský priemysel,
                  ktoré by mohli nahradiť syntetické ropné polyméry. Tím hľadá,
                  testuje a optimalizuje prírodné suroviny pre zmesi s nižšou
                  environmentálnou záťažou a lepšou recyklovateľnosťou.
                </p>
              </div>
              <dl className="grid gap-3 border-y border-slate-300 py-4">
                {projectFacts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm text-slate-700">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="mb-2 text-lg font-bold">Ciele projektu</h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Identifikovať a otestovať alternatívne rastlinné zdroje prírodného kaučuku.</li>
                  <li>Vyvinúť gumárenské zmesi s nižšou environmentálnou záťažou a lepšou recyklovateľnosťou.</li>
                  <li>Znížiť závislosť od dovážaných surovín a fosílnych zdrojov a overiť zmesi v priemyselnej výrobe.</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-lg font-bold">Očakávané výsledky</h3>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Nová receptúra ekologickej gumárenskej zmesi.</li>
                  <li>Správa o mechanických, chemických a biodegradačných vlastnostiach materiálov.</li>
                  <li>Optimalizované výrobné parametre pre priemyselné spracovanie.</li>
                  <li>Podklady na certifikáciu nového materiálu v súlade s priemyselnými normami.</li>
                </ul>
              </div>
              <p className="border-l-4 border-orange-500 bg-white px-4 py-3 font-semibold">
                Projekt je spolufinancovaný Európskou úniou z Fondu na spravodlivú
                transformáciu v rámci Programu Slovensko.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

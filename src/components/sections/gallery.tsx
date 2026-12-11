"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared";

const products = [
  {
    title: "Podošvy",
    description: "Lisované gumové podošvy s protišmykovým dezénom zo zmesi navrhnutej na mieru.",
    image: "/generated/gallery-soles.png",
  },
  {
    title: "Gumové rohože",
    description: "Rohože lisované zo zmesi s vysokou odolnosťou voči opotrebeniu a olejom.",
    image: "/generated/gallery-rubber-mat.png",
  },
  {
    title: "Tesnenia",
    description: "Technické tesnenia s presnou tvrdosťou a chemickou odolnosťou.",
    image: "/generated/gallery-seals.png",
  },
  {
    title: "Výlisky na mieru",
    description: "Ďalšie gumové prvky podľa výkresu alebo vzorky zákazníka.",
    image: "/generated/gallery-custom-part.png",
  },
];

const applications = [
  {
    title: "Prístavný nárazník",
    description: "Vývoj zmesi odolnej voči morskej vode a UV žiareniu.",
    image: "/generated/gallery-port-fender.png",
  },
  {
    title: "Ochranná zásterka",
    description: "Receptúra odolná voči mrazu a mechanickému namáhaniu.",
    image: "/generated/gallery-mudflap-detail.png",
  },
  {
    title: "Tlmič vibrácií",
    description: "Zmes s optimálnymi tlmiacimi vlastnosťami.",
    image: "/generated/gallery-vibration-damper.png",
  },
  {
    title: "Gumový profil",
    description: "Vývoj zmesi pre extrudované profily a tesnenia.",
    image: "/generated/gallery-rubber-profile.png",
  },
  {
    title: "Podlahová krytina",
    description: "Receptúra s protišmykovou povrchovou úpravou.",
    image: "/generated/gallery-floor-covering.png",
  },
];

function Tile({
  item,
  index,
  small,
}: {
  item: (typeof products)[number];
  index: number;
  small?: boolean;
}) {
  const Title = small ? "h4" : "h3";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white border-2 border-black shadow-brutal-sm overflow-hidden group"
    >
      <div className={`relative overflow-hidden ${small ? "h-32" : "h-48"}`}>
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={
            small
              ? "(min-width: 1280px) 240px, (min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
              : "(min-width: 1280px) 300px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:from-black/50" />
        <div className={`absolute bottom-0 left-0 right-0 ${small ? "p-3" : "p-4"}`}>
          <Title className={`text-white font-bold uppercase ${small ? "text-xs" : "text-sm"}`}>
            {item.title}
          </Title>
        </div>
      </div>
      <div className={`bg-white ${small ? "p-3" : "p-4"}`}>
        <p className={`text-gray-600 ${small ? "text-xs" : "text-sm"}`}>{item.description}</p>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  return (
    <section className="section-light py-16 md:py-24">
      <div className="container-custom">
        <SectionHeader
          tag="Výroba"
          title="Čo vyrábame"
          description="Vyvíjame gumové zmesi na mieru a z nich lisujeme hotové gumové výrobky – podošvy, rohože, tesnenia a ďalšie prvky podľa potrieb zákazníka."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Tile key={product.title} item={product} index={index} />
          ))}
        </div>

        <h3 className="heading-md mt-16 mb-6 text-center">
          Zmesi vyvíjame aj pre ďalšie aplikácie
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {applications.map((item, index) => (
            <Tile key={item.title} item={item} index={index} small />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-gray-500">
            Zobrazené obrázky sú ilustračné. <strong className="text-gray-700">Zmes vyvinieme na mieru a hotové výlisky vyrobíme na vlastných lisoch</strong> – ak máte vlastnú výrobu, dodáme vám aj samotnú zmes.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

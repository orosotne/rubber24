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
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.1 }}
              className="bg-white border-2 border-black shadow-brutal-sm overflow-hidden group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:from-black/50" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold uppercase text-sm">
                    {product.title}
                  </h3>
                </div>
              </div>
              <div className="p-4 bg-white">
                <p className="text-gray-600 text-sm">{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="heading-md mt-16 mb-6 text-center">
          Zmesi vyvíjame aj pre ďalšie aplikácie
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {applications.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (index % 5) * 0.1 }}
              className="bg-white border-2 border-black shadow-brutal-sm overflow-hidden group"
            >
              <div className="relative h-32 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:from-black/50" />
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <h4 className="text-white font-bold uppercase text-xs">
                    {item.title}
                  </h4>
                </div>
              </div>
              <div className="p-3 bg-white">
                <p className="text-gray-600 text-xs">{item.description}</p>
              </div>
            </motion.div>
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

"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared";
import { faqItems } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  return (
    <section className="section-dark py-16 md:py-24">
      <div className="container-custom">
        <SectionHeader
          tag="FAQ"
          title="Časté otázky"
          description="Odpovede na najčastejšie otázky o vývoji gumových zmesí a lisovaní gumových výrobkov."
          centered
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-white border-3 border-black px-6 data-[state=open]:shadow-brutal-sm text-black"
              >
                <AccordionTrigger className="text-left font-bold uppercase tracking-tight hover:no-underline hover:text-orange-500 py-6 text-black">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

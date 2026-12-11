import { Metadata } from "next";
import { Footer } from "@/components/layout";
import { FAQ, Contact } from "@/components/sections";
import { faqItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Kontakt | RUBBER 24",
  description: "Kontaktujte nás pre konzultáciu alebo cenovú ponuku na vývoj gumových zmesí alebo lisovanie gumových výrobkov. Odpovedáme spravidla do 1 pracovného dňa.",
  alternates: {
    canonical: "https://rubber24.sk/kontakt",
  },
  openGraph: {
    title: "Kontakt | RUBBER 24",
    description: "Kontaktujte nás pre konzultáciu alebo cenovú ponuku na vývoj gumových zmesí alebo lisovanie gumových výrobkov.",
    url: "https://rubber24.sk/kontakt",
  },
};

// FAQ Schema for structured data
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map((item) => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.answer,
    },
  })),
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Kontakt - RUBBER 24",
  "description": "Kontaktná stránka RUBBER 24 s.r.o. pre konzultácie a cenové ponuky",
  "url": "https://rubber24.sk/kontakt",
  "mainEntity": {
    "@type": "Organization",
    "@id": "https://rubber24.sk/#organization"
  }
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageSchema),
        }}
      />
      <main>
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

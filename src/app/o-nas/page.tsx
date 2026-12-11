import { Metadata } from "next";
import { Footer } from "@/components/layout";
import { AboutInfo } from "@/components/sections/about-info";
import { Quality } from "@/components/sections";

export const metadata: Metadata = {
  title: "O nás | RUBBER 24 - Vývoj zmesí a lisovanie výrobkov",
  description: "RUBBER 24 s.r.o. pôsobí na slovenskom trhu od roku 2016. Vyvíjame gumové zmesi a receptúry na mieru a na vlastných lisoch z nich vyrábame hotové gumové výrobky.",
  alternates: {
    canonical: "https://rubber24.sk/o-nas",
  },
  openGraph: {
    title: "O nás | RUBBER 24 - Vývoj zmesí a lisovanie výrobkov",
    description: "RUBBER 24 s.r.o. pôsobí na slovenskom trhu od roku 2016. Vyvíjame gumové zmesi a receptúry na mieru a na vlastných lisoch z nich vyrábame hotové gumové výrobky.",
    url: "https://rubber24.sk/o-nas",
  },
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "O nás - RUBBER 24",
  "description": "Informácie o spoločnosti RUBBER 24 s.r.o., špecializovanej na vývoj gumových zmesí a lisovanie gumových výrobkov.",
  "url": "https://rubber24.sk/o-nas",
  "mainEntity": {
    "@type": "Organization",
    "@id": "https://rubber24.sk/#organization"
  }
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutPageSchema),
        }}
      />
      <main>
        <AboutInfo />
        <Quality />
      </main>
      <Footer />
    </>
  );
}

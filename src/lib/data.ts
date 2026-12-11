// Zdieľané dáta pre celý web

export const companyInfo = {
  name: "RUBBER 24, s.r.o.",
  shortName: "RUBBER 24",
  ico: "50157370",
  dic: "2120211533",
  icDph: "SK2120211533",
  foundingYear: 2016,
  address: {
    street: "Remenárska 1220",
    city: "Bošany",
    zip: "956 18",
    country: "Slovensko",
  },
  contact: {
    email: "info@rubber24.sk",
    email2: "rubber24rubber24@gmail.com",
    phone: "+421 917 588 737",
    phoneFormatted: "+421-917-588-737",
  },
  workingHours: "Po - Pi: 8:00 - 16:00",
  geo: {
    latitude: 48.6167,
    longitude: 18.2333,
  },
};

export const contactInfo = [
  {
    title: "Adresa",
    content: [companyInfo.address.street, `${companyInfo.address.zip} ${companyInfo.address.city}`, companyInfo.address.country],
  },
  {
    title: "Email",
    content: [companyInfo.contact.email],
    href: `mailto:${companyInfo.contact.email}`,
  },
  {
    title: "Telefón",
    content: [companyInfo.contact.phone],
    href: `tel:${companyInfo.contact.phone.replace(/\s/g, '')}`,
  },
  {
    title: "Pracovná doba",
    content: [companyInfo.workingHours],
  },
];

export const productTypes = [
  { value: "zmesi-namorne", label: "Zmesi pre námorné aplikácie" },
  { value: "zmesi-automotive", label: "Zmesi pre automotive" },
  { value: "zmesi-nakladna", label: "Zmesi pre nákladnú dopravu" },
  { value: "zmesi-priemysel", label: "Zmesi pre priemyselné komponenty" },
  { value: "lisovanie", label: "Lisovanie gumových výrobkov" },
  { value: "konzultacia", label: "Konzultácia materiálu" },
  { value: "ine", label: "Iné" },
];

// Povolené prípony príloh – kontroluje formulár aj API
export const allowedAttachmentExtensions = ["pdf", "dwg", "jpg", "jpeg", "png", "webp"];

export const materials = [
  { name: "Prírodná guma (NR)", description: "Vysoká elasticita a pevnosť v ťahu" },
  { name: "NBR", description: "Odolná voči olejom a palivám" },
  { name: "EPDM", description: "Odolná voči poveternostným vplyvom a UV" },
  { name: "Silikón", description: "Tepelná odolnosť a flexibilita" },
  { name: "CR (Neoprén)", description: "Odolnosť voči ozónu a poveternosti" },
  { name: "FKM (Viton)", description: "Chemická a tepelná odolnosť" },
];

// Jeden zdroj pre FAQ sekciu aj FAQPage JSON-LD na /kontakt
export const faqItems = [
  {
    question: "Čo potrebujete na prípravu cenovej ponuky?",
    answer: "Na prípravu ponuky potrebujeme informácie o požadovaných vlastnostiach materiálu: tvrdosť, chemická odolnosť, tepelná odolnosť, mechanické vlastnosti. Ideálne aj popis aplikácie a podmienok použitia. Ak máte existujúci materiál na analýzu, radi ho preštudujeme. Pri hotových výrobkoch nám pomôže aj výkres alebo vzorka.",
  },
  {
    question: "Vyrábate aj hotové gumové výrobky?",
    answer: "Áno. Zo zmesí, ktoré vyvinieme, lisujeme na vlastných lisoch hotové gumové výrobky – podošvy, rohože, tesnenia a ďalšie výlisky podľa výkresu alebo vzorky zákazníka. Ak máte vlastnú výrobu, dodáme vám aj samotnú zmes.",
  },
  {
    question: "Vyvíjate aj malé vzorky alebo prototypy?",
    answer: "Áno, štandardne začíname vývojom vzorky na overenie vlastností materiálu. Vzorka slúži na testovanie pred finálnym odovzdaním receptúry a pred spustením výroby. Cena vzorky sa líši podľa náročnosti vývoja.",
  },
  {
    question: "Dokážete analyzovať existujúci materiál?",
    answer: "Áno, dokážeme analyzovať existujúci gumový materiál a vytvoriť jeho ekvivalent alebo vylepšenú verziu. Toto je vhodné keď potrebujete nahradiť materiál od nedostupného dodávateľa alebo chcete zlepšiť jeho vlastnosti.",
  },
  {
    question: "Aké sú typické dodacie lehoty?",
    answer: "Vývoj receptúry trvá typicky 2-4 týždne v závislosti od náročnosti požiadaviek. Jednoduché modifikácie existujúcich zmesí môžu byť rýchlejšie. Pri lisovaní hotových výrobkov závisí termín od výroby formy a veľkosti zákazky. Presný termín potvrdíme po posúdení zadania.",
  },
  {
    question: "Ako prebieha spolupráca?",
    answer: "Po prijatí zadania analyzujeme požiadavky a navrhneme postup. Vytvoríme vzorku na testovanie, ktorú vám pošleme na schválenie. Na základe spätnej väzby upravíme receptúru. Po finálnom schválení odovzdáme kompletnú technickú dokumentáciu a na želanie vyrobíme formu a vylisujeme hotové výrobky.",
  },
  {
    question: "Pre aké objemy vyvíjate zmesi?",
    answer: "Vyvíjame receptúry pre akékoľvek objemy - od malých špecializovaných aplikácií až po veľkosériovú výrobu. Receptúra je škálovateľná: hotové výrobky z nej vylisujeme na vlastných lisoch, alebo vám dodáme zmes pre vašu vlastnú výrobu.",
  },
  {
    question: "Aké materiály používate?",
    answer: "Pracujeme s rôznymi druhmi gumy: prírodná guma (NR), NBR (odolná voči olejom), EPDM (odolná voči poveternostným vplyvom a UV), silikón (tepelná odolnosť), CR, FKM a ďalšie. Poradíme s výberom vhodného materiálu pre vašu aplikáciu.",
  },
];

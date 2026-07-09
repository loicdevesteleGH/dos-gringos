import type { Locale } from "@/lib/content";

type LegalPage = {
  title: string;
  description: string;
  intro: string;
  sections: Array<{
    title: string;
    body: string[];
  }>;
};

export const legalLabels = {
  nl: {
    privacy: "Privacy",
    cookies: "Cookies",
    terms: "Voorwaarden",
    back: "Terug naar website",
    updated: "Laatst bijgewerkt: 9 juli 2026",
    legalNotice:
      "Deze juridische informatie hoort bij Dos Gringos, handelsnaam van Stoffelan VOF."
  },
  en: {
    privacy: "Privacy",
    cookies: "Cookies",
    terms: "Terms",
    back: "Back to website",
    updated: "Last updated: 9 July 2026",
    legalNotice:
      "This legal information applies to Dos Gringos, trade name of Stoffelan VOF."
  }
} satisfies Record<Locale, Record<string, string>>;

export const legalPages = {
  nl: {
    privacy: {
      title: "Privacybeleid",
      description:
        "Hoe Dos Gringos omgaat met persoonsgegevens wanneer je ons contacteert voor een offerte of vraag.",
      intro:
        "Dos Gringos verwerkt zo weinig mogelijk persoonsgegevens. Deze website bevat geen contactformulier, geen online betalingen en geen accountomgeving.",
      sections: [
        {
          title: "Wie is verantwoordelijk?",
          body: [
            "Dos Gringos is de handelsnaam van Stoffelan VOF, Kortrijksestraat 449, 8020 Oostkamp.",
            "Ondernemingsnummer: 1019.685.576. Btw-nummer: BE 1019.685.576. Je bereikt ons via info@dos-gringos.be en 0476 79 99 87."
          ]
        },
        {
          title: "Welke gegevens verwerken we?",
          body: [
            "Wanneer je ons mailt of belt, kunnen we je naam, telefoonnummer, e-mailadres, eventdatum, locatie, aantal gasten en bericht verwerken.",
            "We verwerken deze gegevens alleen om je vraag te beantwoorden, een offerte te maken, praktische afspraken te plannen en onze wettelijke administratie te voeren."
          ]
        },
        {
          title: "Rechtsgrond en bewaartermijn",
          body: [
            "We verwerken contact- en offertegegevens op basis van jouw vraag, precontractuele stappen, uitvoering van afspraken en wettelijke verplichtingen.",
            "We bewaren gegevens niet langer dan nodig voor de aanvraag, de samenwerking en wettelijke bewaartermijnen."
          ]
        },
        {
          title: "Delen met derden",
          body: [
            "We verkopen persoonsgegevens niet.",
            "Gegevens kunnen alleen gedeeld worden met dienstverleners die nodig zijn voor administratie, e-mail, hosting of wettelijke verplichtingen."
          ]
        },
        {
          title: "Jouw rechten",
          body: [
            "Je kan vragen om inzage, correctie, verwijdering, beperking of overdracht van je persoonsgegevens, voor zover de wet dat toelaat.",
            "Stuur hiervoor een bericht naar info@dos-gringos.be. Je hebt ook het recht om klacht in te dienen bij de Gegevensbeschermingsautoriteit."
          ]
        }
      ]
    },
    cookies: {
      title: "Cookiebeleid",
      description:
        "Informatie over cookies en vergelijkbare technieken op de website van Dos Gringos.",
      intro:
        "Deze website is opgezet als eenvoudige marketingwebsite zonder advertentiecookies, trackingcookies of analyticscookies.",
      sections: [
        {
          title: "Welke cookies gebruiken we?",
          body: [
            "De website plaatst zelf geen marketingcookies, trackingcookies of analyticscookies.",
            "Strikt noodzakelijke technische cookies of tijdelijke opslag kunnen door de hostingomgeving of browser gebruikt worden om de website veilig en correct te tonen."
          ]
        },
        {
          title: "Geen cookie-banner nodig in deze versie",
          body: [
            "Omdat deze versie geen niet-noodzakelijke cookies plaatst, tonen we geen cookiebanner.",
            "Als later analytics, advertenties, embedded social media of trackingtools worden toegevoegd, moet vooraf een correcte cookietoestemming worden ingebouwd."
          ]
        },
        {
          title: "Browserinstellingen",
          body: [
            "Je kan cookies en lokale opslag beheren of verwijderen via de instellingen van je browser.",
            "Het blokkeren van strikt noodzakelijke technische opslag kan ervoor zorgen dat sommige websites minder goed werken."
          ]
        }
      ]
    },
    terms: {
      title: "Algemene voorwaarden",
      description:
        "Basisvoorwaarden voor het gebruik van de website en offerteaanvragen bij Dos Gringos.",
      intro:
        "Deze voorwaarden gelden voor het gebruik van de website en eerste contactaanvragen. Concrete boekingen worden bevestigd via een offerte of afzonderlijke afspraak.",
      sections: [
        {
          title: "Informatie op de website",
          body: [
            "Dos Gringos doet haar best om de informatie op deze website correct en actueel te houden.",
            "Menu, beschikbaarheid, praktische voorwaarden en prijzen worden altijd bevestigd via een gepersonaliseerde offerte."
          ]
        },
        {
          title: "Offertes en boekingen",
          body: [
            "Een aanvraag via telefoon of e-mail is geen definitieve boeking.",
            "Een boeking is pas definitief wanneer Dos Gringos de aanvraag bevestigt en de partijen akkoord zijn over datum, locatie, aantal gasten, menu, prijs en praktische afspraken."
          ]
        },
        {
          title: "Commercieel gebruik en intellectuele eigendom",
          body: [
            "Teksten, beelden, logo en vormgeving van deze website mogen niet zonder toestemming worden gekopieerd of commercieel hergebruikt.",
            "Beelden van Dos Gringos zijn bedoeld voor de promotie van Dos Gringos zelf."
          ]
        },
        {
          title: "Aansprakelijkheid",
          body: [
            "Dos Gringos is niet aansprakelijk voor tijdelijke onbeschikbaarheid van de website of voor schade door onjuist gebruik van de informatie.",
            "Wettelijke consumentenrechten blijven altijd van toepassing waar die gelden."
          ]
        },
        {
          title: "Toepasselijk recht",
          body: [
            "Voor zover wettelijk toegestaan is Belgisch recht van toepassing.",
            "Stoffelan VOF is gevestigd in Kortrijksestraat 449, 8020 Oostkamp, met ondernemingsnummer 1019.685.576 en btw-nummer BE 1019.685.576."
          ]
        }
      ]
    }
  },
  en: {
    privacy: {
      title: "Privacy policy",
      description:
        "How Dos Gringos handles personal data when you contact us for a question or quote.",
      intro:
        "Dos Gringos processes as little personal data as possible. This website has no contact form, no online payments and no account area.",
      sections: [
        {
          title: "Who is responsible?",
          body: [
            "Dos Gringos is the trade name of Stoffelan VOF, Kortrijksestraat 449, 8020 Oostkamp, Belgium.",
            "Company number: 1019.685.576. VAT number: BE 1019.685.576. You can reach us at info@dos-gringos.be and 0476 79 99 87."
          ]
        },
        {
          title: "Which data do we process?",
          body: [
            "When you email or call us, we may process your name, phone number, email address, event date, location, guest count and message.",
            "We use this data only to answer your question, prepare a quote, plan practical arrangements and meet legal administration duties."
          ]
        },
        {
          title: "Legal basis and retention",
          body: [
            "We process contact and quote details based on your request, pre-contractual steps, performance of agreements and legal obligations.",
            "We keep data no longer than needed for the request, collaboration and legal retention periods."
          ]
        },
        {
          title: "Sharing with third parties",
          body: [
            "We do not sell personal data.",
            "Data may only be shared with service providers needed for administration, email, hosting or legal obligations."
          ]
        },
        {
          title: "Your rights",
          body: [
            "You may request access, correction, deletion, restriction or transfer of your personal data, where allowed by law.",
            "Contact info@dos-gringos.be for privacy requests. You also have the right to lodge a complaint with the Belgian Data Protection Authority."
          ]
        }
      ]
    },
    cookies: {
      title: "Cookie policy",
      description:
        "Information about cookies and similar technologies on the Dos Gringos website.",
      intro:
        "This website is built as a simple marketing website without advertising cookies, tracking cookies or analytics cookies.",
      sections: [
        {
          title: "Which cookies do we use?",
          body: [
            "The website itself does not place marketing cookies, tracking cookies or analytics cookies.",
            "Strictly necessary technical cookies or temporary storage may be used by the hosting environment or browser to display the website safely and correctly."
          ]
        },
        {
          title: "No cookie banner in this version",
          body: [
            "Because this version does not place non-essential cookies, no cookie banner is shown.",
            "If analytics, advertising, embedded social media or tracking tools are added later, proper prior cookie consent must be implemented."
          ]
        },
        {
          title: "Browser settings",
          body: [
            "You can manage or delete cookies and local storage in your browser settings.",
            "Blocking strictly necessary technical storage may cause some websites to work less reliably."
          ]
        }
      ]
    },
    terms: {
      title: "Terms and conditions",
      description:
        "Basic terms for using the website and requesting quotes from Dos Gringos.",
      intro:
        "These terms apply to website use and initial contact requests. Concrete bookings are confirmed through a quote or separate agreement.",
      sections: [
        {
          title: "Website information",
          body: [
            "Dos Gringos aims to keep the information on this website correct and up to date.",
            "Menu, availability, practical conditions and prices are always confirmed through a personalized quote."
          ]
        },
        {
          title: "Quotes and bookings",
          body: [
            "A request by phone or email is not a final booking.",
            "A booking is final only when Dos Gringos confirms the request and the parties agree on date, location, guest count, menu, price and practical arrangements."
          ]
        },
        {
          title: "Commercial use and intellectual property",
          body: [
            "Texts, images, logo and design of this website may not be copied or reused commercially without permission.",
            "Dos Gringos images are intended for the promotion of Dos Gringos itself."
          ]
        },
        {
          title: "Liability",
          body: [
            "Dos Gringos is not liable for temporary website unavailability or damage caused by incorrect use of the information.",
            "Statutory consumer rights remain applicable where they apply."
          ]
        },
        {
          title: "Applicable law",
          body: [
            "Belgian law applies where legally permitted.",
            "Stoffelan VOF is established at Kortrijksestraat 449, 8020 Oostkamp, Belgium, with company number 1019.685.576 and VAT number BE 1019.685.576."
          ]
        }
      ]
    }
  }
} satisfies Record<Locale, Record<"privacy" | "cookies" | "terms", LegalPage>>;

export type LegalPageKey = keyof (typeof legalPages)["nl"];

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
    cookieSettings: "Cookievoorkeuren openen",
    terms: "Voorwaarden",
    back: "Terug naar website",
    updated: "Laatst bijgewerkt: 9 juli 2026",
    legalNotice:
      "Deze juridische informatie hoort bij Dos Gringos, handelsnaam van Stoffelan VOF."
  },
  en: {
    privacy: "Privacy",
    cookies: "Cookies",
    cookieSettings: "Open cookie preferences",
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
        "Dit cookiebeleid legt uit welke opslag deze website gebruikt, waarvoor toestemming gevraagd wordt en hoe je je keuze later kan wijzigen of intrekken.",
      sections: [
        {
          title: "Wat zijn cookies en vergelijkbare technieken?",
          body: [
            "Cookies zijn kleine tekstbestanden die op je toestel kunnen worden geplaatst. Vergelijkbare technieken, zoals localStorage, kunnen ook informatie in je browser bewaren.",
            "Volgens de Belgische en Europese regels mogen niet-noodzakelijke cookies of vergelijkbare technieken pas geplaatst worden nadat je daarvoor vrij, specifiek, geïnformeerd en ondubbelzinnig toestemming hebt gegeven."
          ]
        },
        {
          title: "Welke categorieën gebruiken we?",
          body: [
            "Noodzakelijke opslag: altijd actief. Dit is nodig om de website veilig en correct te tonen en om je cookievoorkeur te bewaren. Rechtsgrond: gerechtvaardigd belang en noodzakelijkheid voor de gevraagde dienst.",
            "Analytische cookies: optioneel. Deze mogen later alleen gebruikt worden om algemene bezoekersstatistieken te meten nadat je toestemming geeft. Momenteel zijn er geen analyticscookies actief.",
            "Marketingcookies: optioneel. Deze mogen later alleen gebruikt worden voor advertenties, remarketing of externe tracking nadat je toestemming geeft. Momenteel zijn er geen marketingcookies actief."
          ]
        },
        {
          title: "Welke gegevens bewaren we nu?",
          body: [
            "De website bewaart je keuze in localStorage onder de naam dos-gringos-cookie-consent-v1.",
            "Deze voorkeur bevat alleen je keuze voor noodzakelijke, analytische en marketingcategorieën, de datum van je keuze en de versie van de toestemmingsbanner. Deze voorkeur blijft bewaard tot je ze wist of wij een nieuwe toestemmingsversie vragen.",
            "Dos Gringos geeft deze cookievoorkeur niet door aan advertentienetwerken of analyticsleveranciers."
          ]
        },
        {
          title: "Toestemming geven, weigeren of wijzigen",
          body: [
            "Bij je eerste bezoek kan je alle optionele cookies accepteren, alle optionele cookies weigeren of je voorkeur per categorie instellen.",
            "Weigeren is even makkelijk als accepteren. Er zijn geen vooraf aangevinkte optionele categorieën.",
            "Je kan je keuze later wijzigen of intrekken via de knop Cookievoorkeuren in de footer van de website."
          ]
        },
        {
          title: "Derde partijen en bewaartermijnen",
          body: [
            "Momenteel gebruikt deze website geen externe analytics-, advertentie- of socialmediacookies.",
            "Als later derde partijen worden toegevoegd, vullen we dit beleid eerst aan met de naam van de partij, het doel, de bewaartermijn, toegang door derden en de juiste toestemmingsinstelling."
          ]
        },
        {
          title: "Cookies verwijderen via je browser",
          body: [
            "Je kan cookies en lokale opslag beheren of verwijderen via de instellingen van je browser.",
            "Als je lokale opslag wist, kan de website je opnieuw vragen om je cookievoorkeur te kiezen."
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
        "This cookie policy explains which browser storage this website uses, when consent is requested and how you can later change or withdraw your choice.",
      sections: [
        {
          title: "What are cookies and similar technologies?",
          body: [
            "Cookies are small text files that may be placed on your device. Similar technologies, such as localStorage, can also store information in your browser.",
            "Under Belgian and European rules, non-essential cookies or similar technologies may only be placed after you have given free, specific, informed and unambiguous consent."
          ]
        },
        {
          title: "Which categories do we use?",
          body: [
            "Necessary storage: always active. This is needed to display the website safely and correctly and to remember your cookie preference. Legal basis: legitimate interest and necessity for the requested service.",
            "Analytics cookies: optional. These may later be used only to measure general visit statistics after you consent. No analytics cookies are currently active.",
            "Marketing cookies: optional. These may later be used only for advertising, remarketing or external tracking after you consent. No marketing cookies are currently active."
          ]
        },
        {
          title: "Which data do we store now?",
          body: [
            "The website stores your choice in localStorage under the name dos-gringos-cookie-consent-v1.",
            "This preference only contains your choice for necessary, analytics and marketing categories, the date of your choice and the version of the consent banner. This preference remains stored until you delete it or we ask for consent again with a new version.",
            "Dos Gringos does not share this cookie preference with advertising networks or analytics providers."
          ]
        },
        {
          title: "Giving, refusing or changing consent",
          body: [
            "On your first visit, you can accept all optional cookies, reject all optional cookies or set your preference per category.",
            "Rejecting is as easy as accepting. Optional categories are not pre-ticked.",
            "You can later change or withdraw your choice through the Cookie preferences button in the website footer."
          ]
        },
        {
          title: "Third parties and retention periods",
          body: [
            "This website currently uses no external analytics, advertising or social media cookies.",
            "If third parties are added later, we will first update this policy with the party name, purpose, retention period, third-party access and the correct consent setting."
          ]
        },
        {
          title: "Deleting cookies through your browser",
          body: [
            "You can manage or delete cookies and local storage in your browser settings.",
            "If you delete local storage, the website may ask you to choose your cookie preference again."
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

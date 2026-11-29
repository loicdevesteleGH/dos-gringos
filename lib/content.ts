export const locales = ["nl", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "nl";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

const phoneDisplay = "0476 79 99 87";
const phoneHref = "tel:+32476799987";
const email = "info@dos-gringos.be";
const emailHref = `mailto:${email}`;

const dishImages = {
  tacos: "/images/dos-gringos/taco.jpg",
  quesadillas: "/images/dos-gringos/quesadilla.jpg",
  enchiladas: "/images/dos-gringos/enchilada.jpg",
  nachos: "/images/dos-gringos/nachos.jpg"
};

export const siteContent = {
  nl: {
    lang: "nl-BE",
    alternate: "EN",
    paths: {
      home: "/nl",
      whatWeDo: "/nl/wat-we-doen",
      about: "/nl/over-ons"
    },
    meta: {
      title: "Dos Gringos | Mexicaanse foodtruck voor feesten en events",
      description:
        "Dos Gringos brengt taco's, quesadilla's, enchiladas en loaded nachos naar verjaardagen, communies, huwelijken, bedrijfsfeesten en private events vanaf 30 gasten."
    },
    nav: {
      whatWeDo: "Wat we doen",
      about: "Over ons",
      booking: "Boeken",
      contact: "Contact"
    },
    hero: {
      title: "Mexicaanse foodtruck voor jouw feest.",
      body: "Wij koken, jij geniet.",
      primary: "Vraag een offerte",
      secondary: "Bel ons"
    },
    dishes: {
      title: "Vier klassiekers.",
      link: "Bekijk wat we doen",
      items: [
        {
          name: "Tacos",
          image: dishImages.tacos,
          alt: "Tacos van Dos Gringos met verse toppings",
          short: "Zacht, vers en rijk gevuld.",
          text: "Zachte maistortillas, rijkelijk gevuld met vlees, groenten en kaas."
        },
        {
          name: "Quesadillas",
          image: dishImages.quesadillas,
          alt: "Goudbruin gebakken quesadilla",
          short: "Krokant buiten, smeuig binnen.",
          text: "Een dubbelgevouwen tortilla met gesmolten kaas en vulling naar keuze."
        },
        {
          name: "Enchiladas",
          image: dishImages.enchiladas,
          alt: "Enchiladas met saus en romige kaas",
          short: "Warm, hartig en gul.",
          text: "Opgerolde maistortillas met kruidige vulling, saus en romige kaas."
        },
        {
          name: "Loaded nachos",
          image: dishImages.nachos,
          alt: "Loaded nachos met kaas, guacamole, salsa en toppings",
          short: "Gemaakt om te delen.",
          text: "Knapperige tortillachips met kaas, guacamole, zure room en salsa."
        }
      ]
    },
    spice: "Pittig of mild? Jij kiest.",
    events: {
      title: "Voor elk feest.",
      items: [
        "Verjaardagen",
        "Communies",
        "Huwelijken",
        "Bedrijfsfeesten",
        "Private feesten"
      ]
    },
    aboutTeaser: {
      title: "Kristof & Ann.",
      body: "Een foodtruckdroom die begon in de eigen keuken.",
      link: "Lees ons verhaal"
    },
    process: {
      title: "Zo boek je ons.",
      steps: [
        {
          title: "Vertel ons je plannen",
          text: "Datum, locatie, aantal gasten en wensen."
        },
        {
          title: "Wij maken een offerte",
          text: "Op maat, met menu en timing."
        },
        {
          title: "Wij komen koken",
          text: "Eten, bediening en sfeer. Jij geniet."
        }
      ]
    },
    cta: {
      title: "Plan je feest met ons.",
      body: "Elke offerte is op maat. Mail of bel, we denken graag mee.",
      primary: "Mail voor offerte",
      secondary: "Bel 0476 79 99 87"
    },
    whatWeDo: {
      meta: {
        title: "Wat we doen | Dos Gringos",
        description:
          "Taco's, quesadilla's, enchiladas en loaded nachos, vers gemaakt op jouw feest. Wij zorgen voor eten, bediening en sfeer, vanaf 30 gasten."
      },
      title: "Wat we doen.",
      intro: "Mexicaanse klassiekers, vers op jouw feest. Wij zorgen voor eten, bediening en sfeer.",
      menuTitle: "Het menu.",
      eventsTitle: "Waar we komen."
    },
    about: {
      meta: {
        title: "Over ons | Dos Gringos",
        description:
          "Kristof en Ann over Dos Gringos: een foodtruckdroom met Mexicaanse goesting die begon in de eigen keuken."
      },
      title: "Kristof & Ann.",
      intro: "Het verhaal achter Dos Gringos.",
      chapters: [
        {
          image: "/images/dos-gringos/steam.jpg",
          alt: "Kristof aan het koken in de foodtruck",
          text: "Kristof kookt al jaren Mexicaans. Eerst gewoon thuis, voor het gezin."
        },
        {
          image: "/images/dos-gringos/team.jpg",
          alt: "Kristof en Ann van Dos Gringos",
          text: "Een eigen foodtruck bleef lang een droom. Tot Ann hem het laatste duwtje gaf."
        },
        {
          image: "/images/dos-gringos/opening.jpg",
          alt: "Dos Gringos foodtruck tijdens een opening",
          text: "Nu brengen ze samen hun smaken naar jouw feest. Met een glimlach."
        }
      ],
      quote: "Proef ons verhaal, hap per hap."
    },
    contact: {
      phoneDisplay,
      phoneHref,
      email,
      emailHref
    }
  },
  en: {
    lang: "en",
    alternate: "NL",
    paths: {
      home: "/en",
      whatWeDo: "/en/what-we-do",
      about: "/en/about"
    },
    meta: {
      title: "Dos Gringos | Mexican foodtruck catering for parties and events",
      description:
        "Dos Gringos brings tacos, quesadillas, enchiladas and loaded nachos to birthdays, communions, weddings, company events and private parties from 30 guests."
    },
    nav: {
      whatWeDo: "What we do",
      about: "About us",
      booking: "Booking",
      contact: "Contact"
    },
    hero: {
      title: "A Mexican foodtruck for your party.",
      body: "We cook, you enjoy.",
      primary: "Request a quote",
      secondary: "Call us"
    },
    dishes: {
      title: "Four classics.",
      link: "See what we do",
      items: [
        {
          name: "Tacos",
          image: dishImages.tacos,
          alt: "Dos Gringos tacos with fresh toppings",
          short: "Soft, fresh and generously filled.",
          text: "Soft corn tortillas generously filled with meat, vegetables and cheese."
        },
        {
          name: "Quesadillas",
          image: dishImages.quesadillas,
          alt: "Golden baked quesadilla",
          short: "Crisp outside, creamy inside.",
          text: "A folded tortilla with melted cheese and your choice of filling."
        },
        {
          name: "Enchiladas",
          image: dishImages.enchiladas,
          alt: "Enchiladas with sauce and creamy cheese",
          short: "Warm, hearty and generous.",
          text: "Rolled corn tortillas with a spiced filling, sauce and creamy cheese."
        },
        {
          name: "Loaded nachos",
          image: dishImages.nachos,
          alt: "Loaded nachos with cheese, guacamole, salsa and toppings",
          short: "Made for sharing.",
          text: "Crunchy tortilla chips with cheese, guacamole, sour cream and salsa."
        }
      ]
    },
    spice: "Spicy or mild? You choose.",
    events: {
      title: "For every party.",
      items: [
        "Birthdays",
        "Communions",
        "Weddings",
        "Company events",
        "Private parties"
      ]
    },
    aboutTeaser: {
      title: "Kristof & Ann.",
      body: "A foodtruck dream that started in their own kitchen.",
      link: "Read our story"
    },
    process: {
      title: "How to book us.",
      steps: [
        {
          title: "Tell us your plans",
          text: "Date, location, guest count and wishes."
        },
        {
          title: "We send a quote",
          text: "Made to measure, with menu and timing."
        },
        {
          title: "We come and cook",
          text: "Food, service and atmosphere. You enjoy."
        }
      ]
    },
    cta: {
      title: "Plan your party with us.",
      body: "Every quote is made to measure. Email or call, we are happy to help.",
      primary: "Email for quote",
      secondary: "Call 0476 79 99 87"
    },
    whatWeDo: {
      meta: {
        title: "What we do | Dos Gringos",
        description:
          "Tacos, quesadillas, enchiladas and loaded nachos, made fresh at your party. We take care of food, service and atmosphere, from 30 guests."
      },
      title: "What we do.",
      intro: "Mexican classics, made fresh at your party. We take care of food, service and atmosphere.",
      menuTitle: "The menu.",
      eventsTitle: "Where we cook."
    },
    about: {
      meta: {
        title: "About us | Dos Gringos",
        description:
          "Kristof and Ann on Dos Gringos: a foodtruck dream with Mexican spirit that started in their own kitchen."
      },
      title: "Kristof & Ann.",
      intro: "The story behind Dos Gringos.",
      chapters: [
        {
          image: "/images/dos-gringos/steam.jpg",
          alt: "Kristof cooking in the foodtruck",
          text: "Kristof has been cooking Mexican food for years. First at home, for the family."
        },
        {
          image: "/images/dos-gringos/team.jpg",
          alt: "Kristof and Ann of Dos Gringos",
          text: "A foodtruck of their own stayed a dream for a long time. Until Ann gave him the final push."
        },
        {
          image: "/images/dos-gringos/opening.jpg",
          alt: "Dos Gringos foodtruck at an opening",
          text: "Now they bring their flavors to your party together. With a smile."
        }
      ],
      quote: "Taste our story, bite by bite."
    },
    contact: {
      phoneDisplay,
      phoneHref,
      email,
      emailHref
    }
  }
} satisfies Record<Locale, unknown>;

export type SiteContent = (typeof siteContent)[Locale];

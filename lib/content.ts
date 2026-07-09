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

export const siteContent = {
  nl: {
    lang: "nl-BE",
    alternate: "EN",
    meta: {
      title: "Dos Gringos | Mexicaanse foodtruck voor feesten en events",
      description:
        "Dos Gringos brengt taco's, quesadilla's, enchiladas en loaded nachos naar verjaardagen, communies, huwelijken, bedrijfsfeesten en private events vanaf 30 gasten."
    },
    nav: {
      menu: "Menu",
      events: "Events",
      story: "Verhaal",
      booking: "Boeken",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Mexicaanse foodtruck uit de buurt",
      title: "Mexicaanse foodtruck voor feesten en events",
      body:
        "Dos Gringos brengt tacos, quesadillas, enchiladas en loaded nachos naar verjaardagen, communies, huwelijken, bedrijfsfeesten en private feesten. Warm, kleurrijk en verzorgd, vanaf 30 gasten.",
      primary: "Vraag een offerte",
      secondary: "Bel Dos Gringos",
      stat: "Vanaf 30 genodigden",
      note: "Pittig of mild? Jij kiest. Wat je altijd krijgt: smaak, sfeer en goesting."
    },
    intro:
      "Een foodtruck die niet alleen eten brengt, maar ook sfeer. Zonnige Latin energie, comfort food met een Mexicaanse twist en een team dat met plezier jouw feest op smaak brengt.",
    dishes: {
      eyebrow: "Wat staat er op het menu?",
      title: "Vier publieksfavorieten, snel geserveerd en makkelijk te delen.",
      body:
        "Het menu blijft bewust herkenbaar en flexibel: ideaal voor gasten die graag iets nieuws proeven, maar ook voor wie het liever toegankelijk houdt.",
      items: [
        {
          name: "Tacos",
          image: "/images/dos-gringos/taco.jpg",
          alt: "Tacos van Dos Gringos met verse toppings",
          text:
            "Zachte maistortillas, rijkelijk gevuld met vlees, groenten en kaas. Licht, smaakvol en handig geserveerd."
        },
        {
          name: "Quesadillas",
          image: "/images/dos-gringos/quesadilla.jpg",
          alt: "Goudbruin gebakken quesadilla",
          text:
            "Een dubbelgevouwen tortilla met gesmolten kaas en vulling naar keuze. Krokant van buiten, smeuig van binnen."
        },
        {
          name: "Enchiladas",
          image: "/images/dos-gringos/enchilada.jpg",
          alt: "Enchiladas met saus en romige kaas",
          text:
            "Opgerolde maistortillas met kruidige vulling, saus en romige kaas. Hartig, warm en gul."
        },
        {
          name: "Loaded nachos",
          image: "/images/dos-gringos/nachos.jpg",
          alt: "Loaded nachos met kaas, guacamole, salsa en toppings",
          text:
            "Knapperige tortillachips met kaas, guacamole, zure room, salsa en toppings. Perfect om te delen."
        }
      ]
    },
    events: {
      eyebrow: "Voor welke feesten?",
      title: "Van tuinfeest tot bedrijfsfeest: Dos Gringos past zich aan jouw event aan.",
      body:
        "Wij zorgen voor eten, bediening en een unieke sfeer. Jij hoeft alleen je gasten te ontvangen en te genieten.",
      items: [
        "Private feesten",
        "Verjaardagen",
        "Communies",
        "Huwelijken",
        "Bedrijfsfeesten"
      ]
    },
    story: {
      eyebrow: "Wie zijn wij?",
      title: "Kristof, Ann en een foodtruckdroom met Mexicaanse goesting.",
      body: [
        "Kristof is al jaren gepassioneerd door de Mexicaanse keuken. De kleurrijke smaken, het pittige karakter en de warme gastvrijheid van Mexico bleven hem inspireren, eerst gewoon thuis in de keuken voor zijn gezin.",
        "Een eigen foodtruck bleef lang een droom, tot Ann hem dat laatste duwtje in de rug gaf. Zij geloofde in zijn talent en passie, en samen maakten ze van Dos Gringos een plek waar eten en sfeer samenkomen.",
        "Vandaag serveren Kristof en Ann met trots tacos, enchiladas, quesadillas en loaded nachos, altijd met een glimlach en een vleugje liefde."
      ],
      quote: "Kom langs en proef hun verhaal, hap per hap, recht uit het hart."
    },
    process: {
      eyebrow: "Hoe werkt boeken?",
      title: "Een offerte op maat, zonder gedoe.",
      stepLabel: "Stap",
      steps: [
        {
          title: "Vertel ons je plannen",
          text: "Stuur je datum, locatie, aantal gasten en wensen door."
        },
        {
          title: "Wij stellen een setup voor",
          text: "We denken mee over menu, timing en praktische flow."
        },
        {
          title: "Wij brengen de smaak",
          text: "Dos Gringos komt langs met eten, bediening en sfeer."
        }
      ]
    },
    cta: {
      title: "Boek Dos Gringos op jouw feestje.",
      body:
        "Mail of bel ons voor een gepersonaliseerde offerte. We luisteren graag naar jouw wensen en maken elk feest op maat.",
      primary: "Mail voor offerte",
      secondary: "Bel 0476 79 99 87"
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
    meta: {
      title: "Dos Gringos | Mexican foodtruck catering for parties and events",
      description:
        "Dos Gringos brings tacos, quesadillas, enchiladas and loaded nachos to birthdays, communions, weddings, company events and private parties from 30 guests."
    },
    nav: {
      menu: "Menu",
      events: "Events",
      story: "Story",
      booking: "Booking",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Mexican foodtruck for local events",
      title: "Mexican foodtruck catering for parties and events",
      body:
        "Dos Gringos brings tacos, quesadillas, enchiladas and loaded nachos to birthdays, communions, weddings, company events and private parties. Warm, colorful and polished, available from 30 guests.",
      primary: "Request a quote",
      secondary: "Call Dos Gringos",
      stat: "From 30 guests",
      note: "Spicy or mild? You choose. What you always get: flavor, atmosphere and genuine enthusiasm."
    },
    intro:
      "A foodtruck that brings more than food. Sunny Latin energy, comfort food with a Mexican twist and a team that makes your event feel easy, generous and alive.",
    dishes: {
      eyebrow: "What is on the menu?",
      title: "Four crowd favorites, served fast and easy to share.",
      body:
        "The menu is intentionally familiar and flexible: ideal for adventurous guests, but approachable enough for everyone at the party.",
      items: [
        {
          name: "Tacos",
          image: "/images/dos-gringos/taco.jpg",
          alt: "Dos Gringos tacos with fresh toppings",
          text:
            "Soft corn tortillas generously filled with meat, vegetables and cheese. Light, flavorful and served neatly."
        },
        {
          name: "Quesadillas",
          image: "/images/dos-gringos/quesadilla.jpg",
          alt: "Golden baked quesadilla",
          text:
            "A folded tortilla with melted cheese and your choice of filling. Crisp outside, creamy inside."
        },
        {
          name: "Enchiladas",
          image: "/images/dos-gringos/enchilada.jpg",
          alt: "Enchiladas with sauce and creamy cheese",
          text:
            "Rolled corn tortillas with a hearty filling, sauce and creamy cheese. Warm, generous and satisfying."
        },
        {
          name: "Loaded nachos",
          image: "/images/dos-gringos/nachos.jpg",
          alt: "Loaded nachos with cheese, guacamole, salsa and toppings",
          text:
            "Crunchy tortilla chips with cheese, guacamole, sour cream, salsa and toppings. Made for sharing."
        }
      ]
    },
    events: {
      eyebrow: "Which events?",
      title: "From garden parties to company events, Dos Gringos adapts to your crowd.",
      body:
        "We take care of food, service and atmosphere. You only need to welcome your guests and enjoy the party.",
      items: [
        "Private parties",
        "Birthdays",
        "Communions",
        "Weddings",
        "Company events"
      ]
    },
    story: {
      eyebrow: "Who are we?",
      title: "Kristof, Ann and a foodtruck dream with Mexican spirit.",
      body: [
        "Kristof has been passionate about Mexican cooking for years. The colorful flavors, the lively spice and the warm hospitality of Mexico kept inspiring him, first at home in the kitchen for his family.",
        "Owning a foodtruck stayed a dream for a long time, until Ann gave him the final push. She believed in his talent and passion, and together they turned Dos Gringos into a place where food and atmosphere meet.",
        "Today Kristof and Ann proudly serve tacos, enchiladas, quesadillas and loaded nachos, always with a smile and a little love."
      ],
      quote: "Taste their story, bite by bite, straight from the heart."
    },
    process: {
      eyebrow: "How booking works",
      title: "A custom quote, without the fuss.",
      stepLabel: "Step",
      steps: [
        {
          title: "Tell us your plans",
          text: "Send your date, location, guest count and wishes."
        },
        {
          title: "We suggest a setup",
          text: "We help shape the menu, timing and practical flow."
        },
        {
          title: "We bring the flavor",
          text: "Dos Gringos arrives with food, service and atmosphere."
        }
      ]
    },
    cta: {
      title: "Book Dos Gringos for your event.",
      body:
        "Email or call us for a personalized quote. We listen to your wishes and shape every party around your guests.",
      primary: "Email for quote",
      secondary: "Call 0476 79 99 87"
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

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: private hosts in Flanders planning a party (birthday, communion, wedding, private celebration) for 30 or more guests. Often first-time caterer bookers, comparing a few options, who want to know quickly what is served, whether Dos Gringos fits their event, and how to ask for a quote.

Secondary (not weighted equally): company event organisers booking a staff or company party.

## Product Purpose

Dos Gringos is a Mexican foodtruck for event catering, run by Kristof and Ann. The website exists to turn a visiting host into a quote request by phone or email. Success is a host who understands the offer (menu, event types, minimum guests, how booking works) and contacts them.

## Positioning

Open decision. The user has not yet confirmed what sets Dos Gringos apart from other foodtrucks. Candidate angles visible in the current copy, all unconfirmed: the owners cook and serve themselves; Mexican food cooked fresh on site; menu and spice level tailored per party via a quote; food, service and atmosphere handled so the host can enjoy. Do not lead with any of these as a claim until confirmed.

## Operating Context

- Event catering only: private parties, birthdays, communions, weddings, company parties. Minimum 30 guests.
- No fixed address, no opening hours, no walk-in sales. The truck comes to the event.
- Booking is by quote only: phone 0476 79 99 87 (+32 476 79 99 87) or email info@dos-gringos.be. No online booking.
- Booking flow as presented on the site: tell us your plans (date, location, guests, wishes), we make a tailored quote (menu and timing), we come and cook.

## Capabilities and Constraints

- Menu: tacos, quesadillas, enchiladas, loaded nachos. Spice level is the guest's choice.
- No prices are published. Never invent prices, hours, an address or social accounts; ask first.
- No social media accounts exist.
- Languages: Dutch (default) and English. Copy lives in `lib/content.ts`, legal texts in `lib/legal-content.ts`.
- Next.js App Router, TypeScript, Tailwind, routes under `app/[locale]`. Deployed on Vercel (https://dos-gringos.vercel.app). Original site: https://dos-gringos.be.
- Strict Content Security Policy in `next.config.mjs` (self only): no third-party scripts, fonts or embeds without changing it deliberately.
- Quote form is mailto-based; there is no backend.
- Legal entity: Stoffelan VOF, Kortrijksestraat 449, 8020 Oostkamp, BTW BE 1019.685.576. This is a registered office, not a restaurant or pickup address; never present it as a place to visit.

## Brand Commitments

- Name: Dos Gringos. Owners named on the site: Kristof and Ann.
- Voice: warm, casual, fun, with a Latin touch. Key line: "Pittig of mild? Jij kiest." (EN: spicy or mild, your choice).
- Logo files: `public/images/dos-gringos/logo.png`, `public/images/dos-gringos/logo-mark.png`, `assets/dos-gringos-logo.png`.
- The user rejected a playful visual direction and chose a commercial, restrained one. Binding constraints volunteered by the user: no eyebrow labels, no offset shadows, no tilts or sparkles. The current palette and type choices live in code (`app/globals.css`, `tailwind.config.ts`), not here.

## Evidence on Hand

- Own photography in `public/images/dos-gringos/`: taco, quesadilla, enchilada, nachos, team, steam (Kristof cooking), opening (truck at an event). Treated as the owners' own photos; confirm before using them off-site.
- The owners' origin story (Kristof cooked Mexican at home for years; Ann pushed the foodtruck dream into reality), as written in `lib/content.ts`.
- Not on hand: customer reviews, testimonials, client names, past-event case studies, press, guest counts served, prices. Do not fabricate any of these.

## Product Principles

1. Every page leads toward a quote request by phone or email; make contacting them effortless.
2. Answer the host's practical questions fast: what is served, which events, from how many guests, how booking works.
3. Stay truthful: only real photos and facts; never invent prices, reviews, locations or claims.
4. Let the owners and the food carry the warmth, without gimmicks.
5. Dutch first, English as an equal second language.

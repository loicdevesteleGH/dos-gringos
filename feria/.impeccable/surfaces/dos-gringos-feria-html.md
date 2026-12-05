---
version: 1
slug: "dos-gringos-feria-html"
primary_target: "dos-gringos-feria.html"
related_targets: []
---

Scope: dos-gringos-feria.html, the full one-page site plus its quote sheet (#offerte). Mode: Persuade.
Audience and job: private people and companies planning a party; they want to know what they get and book the truck. Action: "Boek de truck" opens the 4-step quote flow (mailto). Proof: real food photos, literal owner story, practical requirements. No reviews, client logos, prices, address, hours or guest minimum on the page.
Build path: this session ran code-led. The user chose comp-first (recorded buildPath stays comp), but GPT Image and Recraft need a paid Higgsfield plan and Z Image stayed queued, so the user was told and picked the direction from HTML sketches instead (answer: "1 Feria-kraam"). No words from the user explicitly accepting code-led for the build; confirm before treating this as final.
User decisions after the build: removed the Tickets booth section ("ik vind de tickets pagina overbodig"); wanted visible checkboxes at "Wat is al in orde?". Critique reference: .impeccable/mocks/decision/assigned.jpg (HTML sketch of the first viewport).

## Direction contract

THESIS: The site is the front of the truck's stall at your party, a Mexican feria crossed with a Flemish kermis: you walk up, read the boards, and buy your ticket. It refuses the category default of a full-bleed photo hero over a row of rounded menu cards.

OWN-WORLD: Deep teal painted plank front (#2f5f5b, night #1f403d) as the ground; bone #f4f1ea boards with near-black #141414 lettering; marigold #f2b13f is law, only on the bulb sign and the booking ticket; chili #d8462e only for ticket stamps and perforations. Bungee for every board headline, Figtree for reading. Shapes: an arched bone signboard ringed by bulbs, scalloped awnings over hatches, notched kermis tickets, menu boards with hairline rules.

STORY: The visitor sees the stall and the offer, reads the menu boards (nachos at the apero, then the truck), learns the practical needs and who Kristof and Ann are, and buys a ticket: the quote flow, whose four steps are stamped like tickets.

FIRST VIEWPORT: Teal plank front edge to edge. Centered at the top, the arched bone signboard with the logo, ringed by bulbs. Left of center, a hatch under a scalloped awning holding the hero photo (placeholder: truck front with hatch open). Right, the Bungee headline "Mexicaans feest, recht uit onze foodtruck." at about 72px, a two-line lead, the marigold "Boek de truck" ticket and "of bel 0476 79 99 87". Nav links flank the sign; the bottom edge shows the tops of four menu tickets.

FORM: Feria-kraam, candidate 6 of 7 on the grounded list (assigned by the roll); seed:945b1820d4b9bef5. Raises: the signboard frame is the page grid (elbow panel); marigold is law (arcade); steps stamped as tickets, one leg at a time (orienteering); dishes as identical units in one row (VU bridge). Signature interaction: the bulbs chase once around the sign on load and flash when the booking ticket is hovered or focused; the quote flow stamps each finished step.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

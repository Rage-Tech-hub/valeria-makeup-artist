/* ============================================================================
   ALL FACTS ABOUT THE BUSINESS ARE LABELLED:
   [VERIFIED: url] · [INFERRED: reasoning] · [UNKNOWN]
   Nothing below invents prices, reviews, ratings, awards or credentials.
   ========================================================================== */

export const SITE = "https://makeup-artist-london.co.uk";

export const BIZ = {
  name: "Valeria — Makeup Artist London", // [VERIFIED: makeup-artist-london.co.uk JSON-LD]
  person: "Valeria Peslyak", // [VERIFIED: /about/ + JSON-LD founder]
  altName: "Lera Peslyak", // [VERIFIED: /about/]
  phoneDisplay: "+44 7493 018656", // [VERIFIED: site footer + JSON-LD telephone]
  phoneTel: "+447493018656",
  whatsapp: "447493018656",
  instagram: "valeriapesliak", // [VERIFIED: site + JSON-LD sameAs]
  instagramUrl: "https://www.instagram.com/valeriapesliak/",
  locality: "London", // [VERIFIED: JSON-LD address.addressLocality]
  streetAddress: null as string | null, // [UNKNOWN: no street address published — mobile/on-location only]
  hours: "By appointment", // [VERIFIED: site-wide "By appointment, across London"]
  hoursDetail: null as string | null, // [UNKNOWN: no opening hours published anywhere on the site]
  email: null as string | null, // [UNKNOWN: no email address published on the site]
  gbp: null as string | null, // [UNKNOWN: owner supplied "Nil" — no Google Business Profile]
  yearsInBusiness: null as string | null, // [UNKNOWN: not stated on the site]
  prices: null as string | null, // [UNKNOWN: no prices published on any page of the site]
  rating: null as { value: string; count: number; source: string } | null, // [UNKNOWN: no review profile found]
};

export const AREAS = [
  "Mayfair",
  "Kensington",
  "Chelsea",
  "Knightsbridge",
  "Notting Hill",
  "Hampstead",
  "St John's Wood",
  "Belgravia",
  "Richmond",
  "The City",
]; // [VERIFIED: areaServed in homepage JSON-LD]

export const HERO_IMAGE = `${SITE}/images/bridal-hero.jpg`;
export const PORTRAIT = `${SITE}/images/valeria-portrait.jpg`;

export const VERIFIED_PROMISES = [
  { t: "A trial before every wedding", s: "Stated as standard on the bridal page." },
  { t: "Fully insured — public liability", s: "Stated on the homepage and bridal page." },
  { t: "Trained & qualified", s: "Stated on the homepage and About page." },
  { t: "A personal reply, usually within 24 hours", s: "“Never an auto-responder.” — site enquiry panel." },
  { t: "I come to you, with a full professional kit", s: "Home, hotel suite or venue." },
  { t: "20% deposit secures your date", s: "Bridal page; dates taken 3–6 months ahead." },
]; // [VERIFIED: makeup-artist-london.co.uk/ and /bridal-makeup/]

export const SERVICES = [
  {
    id: "bridal",
    name: "Bridal & Wedding",
    img: `${SITE}/images/service-wedding.jpg`,
    alt: "Bridal makeup by Valeria, a London makeup artist — soft, radiant bridal look",
    copy: "We settle your look at a trial, so nothing about the morning is a surprise. On the day I come to you and work calmly through the hours before — skin that lasts the ceremony, the photographs and the last dance.",
    inc: ["Trial before every wedding", "On-location, to your schedule", "Wedding party coordinated", "Touch-up kit where booked"],
    url: `${SITE}/bridal-makeup/`,
  },
  {
    id: "occasion",
    name: "Special Occasions",
    img: `${SITE}/images/service-special-occasions.jpg`,
    alt: "Special occasion makeup by Valeria, London — polished evening look",
    copy: "For galas, parties and the evenings that matter — a face that holds its own under chandeliers and flash alike, meets the dress, and still looks like you at midnight.",
    inc: ["Black tie, galas, milestone birthdays", "Built for flash photography", "Hair can be booked alongside"],
    url: `${SITE}/special-occasions-makeup/`,
  },
  {
    id: "editorial",
    name: "Editorial & Fashion",
    img: `${SITE}/images/model-white-dress.webp`,
    alt: "Editorial and fashion makeup by Valeria, London — clean contemporary finish",
    copy: "For shoots, lookbooks and campaigns — clean beauty or a stronger concept, built for how the lens actually reads skin, and steady through a long day on set.",
    inc: ["Works alongside photographer & stylist", "Clean beauty through to concept", "Steady across a long shoot day"],
    url: `${SITE}/editorial-makeup/`,
  },
  {
    id: "commercial",
    name: "Music Videos & Commercials",
    img: `${SITE}/images/model-red-bg.webp`,
    alt: "Music video and commercial makeup by Valeria, London",
    copy: "On set I work fast and to brief — beauty that survives hot lights and continuity, or a creative look when the director wants one. Calm on the day, reliable between takes.",
    inc: ["Continuity across takes", "Comfortable on closed sets", "NDA signed where a production needs one"],
    url: `${SITE}/commercial-makeup/`,
  },
  {
    id: "lessons",
    name: "Makeup Lessons",
    img: `${SITE}/images/service-makeup-lessons.jpg`,
    alt: "One-to-one makeup lesson with Valeria in London",
    copy: "One-to-one, at your pace, on your own face — the few techniques and colours that genuinely suit you, and an honest verdict on what is in your bag. You leave able to do it yourself.",
    inc: ["Taught on your own face", "An honest kit edit", "Also: Natural & Organic Masterclass"],
    url: `${SITE}/makeup-lessons/`,
  },
  {
    id: "hair",
    name: "Hairstyling",
    img: `${SITE}/images/bridal-portrait.jpg`,
    alt: "Bridal hairstyling by Valeria, London — soft waves worn down",
    copy: "Hair and makeup from one chair — soft waves, a sleek blow-dry, a half-up or an occasion updo, styled to sit with the look and last the day. Booked on its own or alongside makeup.",
    inc: ["One chair, one timeline", "Blow-dry, waves, half-up, updo", "Booked alone or with makeup"],
    url: `${SITE}/hairstyling/`,
  },
]; // [VERIFIED: copy and imagery from makeup-artist-london.co.uk/services/]

export const PORTFOLIO = [
  { src: `${SITE}/images/bridal-hero.jpg`, alt: "Soft, radiant bridal makeup on a London bride", tall: true },
  { src: `${SITE}/images/bridal-getting-ready.jpg`, alt: "Valeria applying bridal makeup on the morning of a wedding", tall: false },
  { src: `${SITE}/images/model-blue-garden.webp`, alt: "Editorial beauty look photographed among greenery", tall: true },
  { src: `${SITE}/images/model-cream.webp`, alt: "Polished everyday glam with softly defined eyes", tall: false },
  { src: `${SITE}/images/model-statue.webp`, alt: "Fashion editorial makeup with a clean, contemporary finish", tall: false },
  { src: `${SITE}/images/model-blue-nature.jpeg`, alt: "Natural, radiant beauty look from a commercial shoot", tall: true },
  { src: `${SITE}/images/model-striped.webp`, alt: "Editorial makeup look in striped styling", tall: false },
  { src: `${SITE}/images/model-beige.jpeg`, alt: "Neutral beauty look with luminous skin", tall: false },
  { src: `${SITE}/images/model-blue-patterned.webp`, alt: "Beauty look photographed on patterned backdrop", tall: true },
]; // [VERIFIED: image URLs found in the markup of makeup-artist-london.co.uk]

export const PAINS = [
  {
    n: "01",
    complaint: "“It was too heavy — I didn't look like me.”",
    where: "The single most repeated complaint in public bridal-makeup threads.",
    quote:
      "“Everything about this makeup is heavy, weighed down, and ages you.” / “The foundation is too heavy, cakey and warm toned.”",
    src: "https://www.reddit.com/r/MakeupAddiction/comments/1mjs6i9/disappointed_with_bridal_make_up_trial/",
    srcLabel: "r/MakeupAddiction — “Disappointed with bridal make up trial”",
    fix: "Skin that still looks like skin",
    fixCopy:
      "I work to your features, your colouring and the light you will actually be standing in. The aim is a face that reads beautifully on camera and across the room — and that, in the photographs, looks like you on a very good morning.",
  },
  {
    n: "02",
    complaint: "“The trial was rushed, then I paid again to fix it.”",
    where: "Brides report trials cut short for “other commitments”, then a second paid trial to correct it.",
    quote:
      "“I was advised it would need to be cut short due to other commitments… which took me off guard as I paid a lot of extra money for the trial.”",
    src: "https://www.reddit.com/r/MakeupAddiction/comments/1jrvn5e/wedding_make_up_trial_gone_wrong/",
    srcLabel: "r/MakeupAddiction — “Wedding make up trial gone wrong”",
    fix: "An unhurried trial, before every wedding",
    fixCopy:
      "A trial before every wedding is standard here, not an upsell. We usually take around an hour and a half and we keep going until it feels unmistakably you. By the time your date arrives, the morning holds no surprises.",
  },
  {
    n: "03",
    complaint: "“Extras appeared on the bill that I never agreed to.”",
    where: "Mileage, London surcharges, lashes and parking are commonly added after the quote.",
    quote:
      "Published London-area price lists add mileage per mile, a London surcharge of £150, and £20–£30 for lashes on top of the headline price.",
    src: "https://rhiarosemakeupartist.co.uk/bridal-makeup-prices/",
    srcLabel: "Published competitor price list (example)",
    fix: "One written price, agreed before you pay",
    fixCopy:
      "Your reply sets out what is included and what it costs for your date, your venue and your party — so the number you agree is the number you pay.",
    draft: true, // DRAFT — requires owner approval before it can be published as a promise.
  },
];

export const STEPS = [
  {
    n: "01",
    t: "Tell me your date",
    c: "Three details: the date, the occasion, the best way to reach you. Every enquiry comes straight to me, and so does the reply — a personal answer, usually within 24 hours, never an auto-responder.",
  },
  {
    n: "02",
    t: "The trial",
    c: "We meet beforehand and perfect the look together, unhurried — usually around an hour and a half. Nothing is rushed, and nothing about the wedding morning is left to chance.",
  },
  {
    n: "03",
    t: "The day itself",
    c: "I come to you — home, hotel suite or venue — with a full professional kit, and work to schedule while the room fills around you. Long-wearing formulas, and a touch-up kit where it is booked.",
  },
]; // [VERIFIED: condensed from “How we'll work together” on makeup-artist-london.co.uk]

export const FAQS = [
  {
    q: "Will it look heavy in person?",
    a: "That is the most common worry brides bring me, and it is the thing I work hardest to avoid. The look is built on your skin, for the light you will be in, and we agree it together at a trial first — so you see it in daylight and in photographs before your wedding day, not on the morning of it.",
    tag: "From review mining",
  },
  {
    q: "What happens at the trial, and how long does it take?",
    a: "We meet beforehand and work through the look together, unhurried — usually around an hour and a half. We keep going until it feels unmistakably you and camera-ready. A trial comes before every wedding I take.",
    tag: "Verified on site",
  },
  {
    q: "How far ahead should I book?",
    a: "Wedding dates are reserved well in advance. I take bookings three to six months ahead, and a 20% deposit secures your date in the diary. If your date is further off, get in touch early and I will pencil it in.",
    tag: "Verified on site",
  },
  {
    q: "What does it cost?",
    a: "Prices are not published on the website, so the honest answer is: it depends on the date, the venue and how many people are getting ready. Send the three details and your reply will set out exactly what is included and what it costs. For context, published London bridal rates in 2026 run from about £250 to £800+ for the bride, with a UK average of £394 for bridal makeup.",
    tag: "Price UNKNOWN — owner to supply",
  },
  {
    q: "Do you travel to my venue, and is there a travel charge?",
    a: "Yes — I come to your home, hotel suite or venue across London and just beyond, with a full professional kit. Any travel cost for your postcode is confirmed in writing in your reply, before you pay anything, so it never appears as a surprise later.",
    tag: "Travel fee UNKNOWN — owner to confirm",
  },
  {
    q: "Can you do my whole bridal party?",
    a: "Yes. Mothers, bridesmaids and family — a coordinated look across everyone getting ready with you, so the photographs feel of a piece. Tell me the numbers in your enquiry and I will plan the timings around your ceremony.",
    tag: "Verified on site",
  },
  {
    q: "Do you do hair as well?",
    a: "Yes — hair and makeup from one chair. Soft waves, a sleek blow-dry, a half-up or a proper occasion updo, styled to sit with the makeup and last the day. It can be booked on its own or alongside.",
    tag: "Verified on site",
  },
  {
    q: "Are you insured, and do you work on closed sets?",
    a: "Fully insured for public liability, and trained and qualified. I am comfortable with private clients, public figures and closed sets, and happy to sign an NDA where a production needs one.",
    tag: "Verified on site",
  },
  {
    q: "Who actually answers my enquiry?",
    a: "Me. Every enquiry comes straight to me and so does the reply — usually within 24 hours. There is no studio, no booker and no auto-responder between us.",
    tag: "Verified on site",
  },
];

export const OCCASIONS = [
  "Bridal / Wedding",
  "Special occasion",
  "Editorial or commercial",
  "Makeup lesson",
  "Hair as well",
  "Something else",
]; // [VERIFIED: mirrors the occasion <select> on the live site's enquiry form]

/* --------------------------------- STAGE 2 -------------------------------- */
export const COMPETITORS = [
  {
    name: "Verity Makeup",
    url: "https://www.veritymakeup.com/",
    price: "Bronze £350 · Silver £430 · Gold £500 (bride, incl. trial). Party from £80–£90pp. Deposit from £150. Travel 50p/mile.",
    cta: "“Book A Trial”",
    note: "Full tiered pricing published. Surrey-based, works UK-wide. Extra hours £75/hr.",
  },
  {
    name: "Makeup Studio 42",
    url: "https://www.makeupstudio42.com/pages/bridal-hair-and-makeup-pricing-makeup-studio42-london",
    price: "Bridal makeup £250 · hair & makeup £350 · trial £150–£200 · guest £110–£160.",
    cta: "Price list → enquiry",
    note: "Includes a wedding-day touch-up kit. Hair and makeup sold as one booking.",
  },
  {
    name: "Rhia Rose MUA",
    url: "https://rhiarosemakeupartist.co.uk/bridal-makeup-prices/",
    price: "2026: trial £150 · bridal makeup £170 · party £120 · lashes £20–£30 extra.",
    cta: "Investment page → enquiry",
    note: "Mileage 70p/mile after 10 miles, £150 London surcharge, £300 minimum booking.",
  },
  {
    name: "Traceys Brides",
    url: "https://www.traceysbrides.co.uk/services",
    price: "Trial £125 (travel included within London & Enfield) · wedding day £250.",
    cta: "Price list → contact",
    note: "Only competitor found bundling travel into the headline trial price.",
  },
  {
    name: "CLJ London",
    url: "https://www.clj-ldn.com/wedding-prices-packages",
    price: "Hair + makeup packages £740 / £870 / £1,110 / £1,250. Extra artist £150.",
    cta: "Packages → enquiry",
    note: "Premium package framing with an assistant artist for larger parties.",
  },
];

export const MARKET = [
  "London bridal packages run £250 (entry) to £800+ (session-trained); UK average bridal makeup £394 per Bridebook 2026 data.",
  "Standalone bridal trials in London run £85–£150; party members from £85 each.",
  "London Congestion Charge rose from £15 to £18 on 2 January 2026 — a real cost most MUAs pass on.",
  "Deposit norm in London is a non-refundable £150–£200, deducted from the balance.",
];

export const CHECKLIST = [
  { i: "Prices", d: "No prices are published anywhere on the site. Supply bridal trial, wedding-day, per-party-member and hair rates — or approve “price on enquiry”.", s: "high" },
  { i: "The all-in quote promise", d: "Section 3 of the page carries a DRAFT promise (one written price agreed before payment, travel included). Approve it, edit it, or remove it.", s: "high" },
  { i: "Reviews", d: "No Google Business Profile, Yelp or Trustpilot presence found. Supply real attributed reviews, or set up a Google profile so the page can carry a rating.", s: "high" },
  { i: "Google Business Profile NAP", d: "No street address is published (mobile service). Confirm the exact name / address / phone to match once a profile exists.", s: "high" },
  { i: "Opening hours", d: "Only “By appointment” is published. Supply hours for the schema and the footer.", s: "med" },
  { i: "Years in business & training", d: "“Trained & qualified” is stated but no school, qualification or year is named. Supply specifics if you want them on the page.", s: "med" },
  { i: "Insurance detail", d: "“Fully insured — public liability” is claimed on the site. Supply the insurer or policy level if you want it shown.", s: "med" },
  { i: "Form destination", d: "The live site posts to /api/contact. This page hands off to WhatsApp. Confirm where enquiries should land (email, CRM, WhatsApp).", s: "high" },
  { i: "Travel fee policy", d: "Not published. Confirm the rule (per mile? zones? congestion charge?) so the FAQ can answer it directly.", s: "med" },
  { i: "Photography rights", d: "Portfolio images are hotlinked from makeup-artist-london.co.uk. Confirm they are yours to use here, or supply files.", s: "low" },
];

export const AB_TESTS = [
  {
    rank: 1,
    t: "Primary CTA wording",
    a: "“Check my date”",
    b: "“Get my all-in price”",
    why: "Date scarcity is the strongest qualifier in bridal; price certainty is the strongest objection-killer in a market where every competitor publishes numbers and you do not. Winner defines the whole page.",
    m: "form_submit rate",
  },
  {
    rank: 2,
    t: "Price transparency",
    a: "“Price on enquiry”",
    b: "“Bridal from £___ — trial included”",
    why: "All five audited competitors publish prices. Publishing a “from” price filters out price-mismatched enquiries and lifts qualified-enquiry rate, at the cost of raw form volume.",
    m: "qualified enquiries per 100 sessions",
  },
  {
    rank: 3,
    t: "Form length",
    a: "Current live form: 7 fields + consent",
    b: "This page: 3-field date check",
    why: "Every extra field costs completions on mobile, where this traffic lands. Measure completion, then re-add fields only if lead quality drops.",
    m: "form_start → form_submit",
  },
];

export const TRACKING = [
  { e: "view_hero", d: "Hero in view ≥1s", t: "Denominator for all rates" },
  { e: "click_call", d: "Any tel: link (hero, nav, sticky bar, footer)", t: "Primary phone goal" },
  { e: "click_whatsapp", d: "Any wa.me link", t: "Primary phone goal" },
  { e: "cta_check_date", d: "Any “Check my date” button", t: "Intent" },
  { e: "form_start", d: "First keystroke in the date-check form", t: "Funnel step" },
  { e: "form_submit", d: "Valid submit of the date-check form", t: "PRIMARY CONVERSION" },
  { e: "whatsapp_handoff", d: "Post-submit WhatsApp button", t: "Secondary conversion" },
  { e: "service_enquiry", d: "“Enquire about this” on a service card", t: "Service interest" },
  { e: "portfolio_view", d: "Lightbox opened", t: "Engagement" },
  { e: "faq_open", d: "FAQ item expanded", t: "Objection tracking" },
  { e: "scroll_depth", d: "25 / 50 / 75 / 100%", t: "Copy diagnostics" },
];

export const BENCHMARKS = [
  { k: "Beauty & personal care — search landing page conversion", v: "≈ 5–7%", s: "[ESTIMATE — verify against the current WordStream/LocalIQ industry benchmark before quoting to the client]" },
  { k: "Single-offer local-service landing page, mobile, warm traffic", v: "≈ 10–20%", s: "[ESTIMATE — practitioner range, not a published source]" },
  { k: "UK average bridal makeup spend", v: "£394", s: "[VERIFIED: Bridebook 2026 data, cited at makeupartistslondon.com/blog/makeup-artist-london]" },
];
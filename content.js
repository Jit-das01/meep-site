/* Marine Engineering Enterprises Pvt. Ltd. — site content.
   Everything on the site is read from this file. Use the on-page edit mode
   (open the site, add #admin to the address) to change it, then download
   the updated content.js and replace this file. */
window.SITE = {
  rev: 3,
  adminHash: "", // filled by app.js on first run (default password: meep@2026)
  brand: {
    name: "Marine Engineering Enterprises Pvt. Ltd.",
    short: "MEEP",
    tagline: "Ship repairs and maintenance company, Kolkata"
  },
  intro: {
    cta1: "See our work",
    cta2: "Report a problem"
  },
  hero: {
    title: "We provide prompt and efficient services",
    sub: "Ship repairs and maintenance, around the clock, with pan-India availability.",
    cta1: "Report a problem",
    cta2: "Call 24/7",
    image: "img/painting-1.jpg",
    facts: [
      { t: "25+ years", d: "of ship repair and maintenance experience" },
      { t: "24/7", d: "rapid response for emergencies and scheduled repairs" },
      { t: "CDC fitters", d: "who can sail onboard for repair jobs" },
      { t: "Own workshop", d: "office and factory at Gopal Doctor Road, Kolkata" }
    ]
  },
  services: {
    title: "What we repair",
    sub: "",
    items: [
      { title: "Cargo crane repair",
        text: "Working aloft, renewal of sheaves and crane wires, and fabrication and renewal of hydraulic hoses, unions, couplings and sealing rings. We carry staging material to reach remote crane booms.",
        images: ["img/cranes-1.jpg","img/cranes-2.jpg","img/cranes-3.jpg","img/cranes-4.jpg","img/cranes-5.jpg","img/cranes-6.jpg","img/cranes-7.jpg","img/cranes-8.jpg"] },
      { title: "Deck repairs",
        text: "Gratings and frames in cross-deck areas, shipside railings and stanchions, wire rope renewal, slant ladder steps, galvanising of corroded pipes, windlass and winch covers, clutch levers and more.",
        images: ["img/deck-1.jpg","img/deck-2.jpg","img/deck-3.jpg","img/deck-4.jpg","img/deck-5.jpg","img/deck-6.jpg"] },
      { title: "Main and auxiliary engine overhaul",
        text: "Our fitters carry out major overhaul of main engines in port and auxiliary engines at sea or in shore installations. Overhaul and calibration reports are submitted to the satisfaction of the Chief Engineer.",
        images: ["img/engines-1.jpg","img/engines-2.jpg","img/engines-3.jpg","img/engines-4.jpg","img/engines-5.jpg","img/engines-6.jpg"] },
      { title: "Sea water and ballast pipes",
        text: "Renewal of large-size ballast water, sea water and other pipelines in the engine room, with galvanising where required.",
        images: ["img/pipes-1.jpg","img/pipes-2.jpg"] },
      { title: "Shipside and accommodation painting",
        text: "Complete painting of the shipside and accommodation areas, including remote areas reached by rope access and staging.",
        images: ["img/painting-1.jpg","img/painting-2.jpg","img/painting-3.jpg","img/painting-4.jpg"] },
      { title: "Ventilation fans and ducting",
        text: "Complete renewal of ventilation fan casing, fitting and test run to the satisfaction of the Chief Engineer. Ventilation grids made in our workshop are fitted onboard.",
        images: ["img/ventilation-1.jpg","img/ventilation-2.jpg","img/ventilation-3.jpg","img/ventilation-4.jpg"] },
      { title: "Motor rewinding",
        text: "Motors are rewound in our workshop and issued with a test certificate after rewinding.",
        images: ["img/rewinding-1.jpg","img/rewinding-2.jpg","img/rewinding-3.jpg","img/rewinding-4.jpg"] },
      { title: "Shaft generator and alternator",
        text: "The shaft generator is dismantled onboard and taken ashore for rotor balancing and correction. We box it back in our workshop, transport it to the vessel, fit it on the foundation and laser align it, to the satisfaction of the Chief Engineer.",
        images: ["img/shaftgen-1.jpg","img/shaftgen-2.jpg","img/shaftgen-3.jpg","img/shaftgen-4.jpg","img/shaftgen-5.jpg"] },
      { title: "Cell guide renewal in cargo holds",
        text: "Renewal carried out by our fitters, with access by hanging staging or build-up staging in an empty cargo hold.",
        images: ["img/cellguide-1.jpg","img/cellguide-2.jpg"] },
      { title: "Drive gear fabrication",
        text: "A one-off job: several teeth of a cargo crane's drive gear were broken, so we cast a new drive gear and fitted it on the crane's wire drum.",
        images: ["img/gear-1.jpg","img/gear-2.jpg","img/gear-3.jpg"] },
      { title: "Refrigeration and AC leak test and repair",
        text: "Our workshop vacuum-tests refrigerant pipelines and pressure-tests them with nitrogen to find leaks. We repair the leaks, charge gas and test run to the satisfaction of the Chief Engineer.",
        images: ["img/cooling-1.jpg","img/cooling-2.jpg","img/cooling-3.jpg"] },
      { title: "Windlass and mooring winch",
        text: "Heavy jobs done in our workshop: the windlass is removed, the bush is made and fitted, then aligned and refitted onboard and test run. On another vessel we took the entire mooring winch gear casing ashore, made new drive gears and fitted new bearings, then returned it, aligned it and test ran it to the satisfaction of the Master and Chief Engineer.",
        images: ["img/windlass-1.jpg","img/windlass-2.jpg","img/windlass-3.jpg","img/windlass-4.jpg","img/windlass-5.jpg","img/windlass-6.jpg"] },
      { title: "Spider couplings and mechanical seals",
        text: "We supply fabricated spider couplings and mechanical seals to ship requirements.",
        images: ["img/coupling-1.jpg"] }
    ]
  },
  ports: {
    title: "Working across India",
    sub: "Our teams are available all over India. We also hold a licence to provide services at these ports and anchorages.",
    items: [
      { name: "Kolkata", note: "Ports and anchorages" },
      { name: "Diamond Harbour", note: "Ports and anchorages" },
      { name: "Haldia", note: "Ports and anchorages" },
      { name: "Sagar Island", note: "Anchorages" }
    ]
  },
  clients: {
    title: "Approved vendor to leading ship managers",
    sub: "We are an approved vendor for these companies.",
    items: [
      { name: "Providence Ship Management Pte Ltd", place: "Singapore" },
      { name: "Shreyas World Navigation Pte Ltd", place: "Singapore" },
      { name: "Eastaway Ship Management Pte Ltd", place: "Singapore" },
      { name: "Great Eastern Shipping Company", place: "Mumbai" },
      { name: "Nautica Ship Management Sdn. Bhd", place: "" },
      { name: "Fleet Management Pte Ltd", place: "Hong Kong" },
      { name: "Transworld Shipmanagement Pvt. Ltd.", place: "India" },
      { name: "Apeejay Shipmanagement Pvt. Ltd.", place: "" }
    ]
  },
  why: {
    title: "Why shipowners call us",
    sub: "",
    items: [
      { t: "Expertise", d: "Our marine engineers, fitters and technicians handle a wide range of repair and maintenance work, from a hydraulic hose on a cargo crane to the overhaul of a main engine. Our fitters hold CDC, so they can sail onboard when the job needs them there. The same team works onboard and in our workshop, so nothing gets lost between the two." },
      { t: "Modern facilities", d: "Our own workshop and factory in Kolkata lets us take heavy work ashore: rotor balancing, windlass bushes, mooring winch gear casings, motor rewinding, pipe fabrication and ventilation grids. We use up-to-date technology for efficient, high-quality repairs, from routine maintenance to complex overhauls." },
      { t: "Prompt and reliable", d: "We know what downtime costs a fleet. Rapid response teams are available 24/7 for emergencies and scheduled repairs, with pan-India availability. Call at any hour and a team will respond." },
      { t: "Safety and compliance", d: "Safety comes first. We follow industry standards and regulations so your ships stay within safety and environmental rules. We are an approved vendor for several international ship management companies, and we work to the standards they expect." },
      { t: "Proof on every job", d: "We test run our work and hand it over to the satisfaction of the Chief Engineer or Master. Overhaul and calibration reports are submitted, and every rewound motor is issued with a test certificate." },
      { t: "Fair pricing", d: "Competitive prices without compromising on quality, built to meet your budget. Tell us the job and your deadline, and we will quote against both." }
    ],
    closing: "Tell us the problem and we will tell you how fast we can fix it."
  },
  reviews: {
    title: "What shipowners say",
    sub: "Worked with us? Tell us how it went. Reviews are checked before they appear here.",
    empty: "No reviews are published yet. Be the first to share your experience.",
    items: []
  },
  directors: {
    title: "The people you will deal with",
    quote: "Whether you own a small fleet or manage a large maritime operation, we are here to serve you. Tell us what you need and we will show you how we can add value to your business.",
    items: [
      { name: "Mr. Narayan", role: "Director", phone: "8420402300", bio: "", photo: "" },
      { name: "Suchismita Chandra", role: "Director", phone: "9073108076", bio: "", photo: "" }
    ]
  },
  contact: {
    title: "Tell us about your vessel",
    sub: "Send the vessel name, port and the job. We will call you back.",
    address: "4/3 Gopal Doctor Road, Kolkata 700023",
    landline: "033-2459 8700",
    mobile1: "8420402300",
    mobile2: "9073108076",
    email: "marineengi@yahoo.com",
    gstin: "19AABCM7312B1ZV",
    mapQuery: "4/3 Gopal Doctor Road, Kolkata 700023",
    mapUrl: ""
  }
};

/*
  Homepage section 4, What we do (docs/COPY-HOME.md). Each card is flagged like a fact: an unconfirmed card is
  left out of a production build. Links are the final service URLs (src/routes.ts). The four images are CGI stand-ins
  taken from the old site's renders (design/img/src) until the Gemini image quota resets; none shows a real project.
*/
const AMEER = "Ameer, 13 Nov 2026 (Business Profile)";
const FACT = "Client fact sheet, 30 Nov 2026";

export type ServiceCard = {
  title: string;
  text: string;
  link: string;
  href: string;
  alt: string;
  imagePending: boolean;
  image?: { src: string; width: number; height: number };
  confirmed: boolean;
  source: string;
};

const cards: ServiceCard[] = [
  {
    title: "Homes",
    text: "Rooftop solar from 1.2 kW to 25 kW, sized to your monthly bill. On-grid, hybrid or off-grid, with the net metering filed for you.",
    link: "See home solar",
    href: "/services/residential-solar/",
    alt: "Solar panels on the roof of a Pakistani family home",
    imagePending: false,
    image: { src: "/images/service-homes-800.webp", width: 800, height: 600 },
    confirmed: true,
    source: AMEER,
  },
  {
    title: "Business and industry",
    text: "Solar for shops, offices and factories, from 25 kW to 1 MW. Free site survey, written PDF quotation, and a lower daytime bill.",
    link: "See business solar",
    href: "/services/commercial-solar/",
    alt: "Rows of solar panels in evening light below high-voltage power lines",
    imagePending: false,
    image: { src: "/images/service-business-800.webp", width: 800, height: 600 },
    confirmed: true,
    source: AMEER,
  },
  {
    title: "Farms and tubewells",
    text: "Solar tubewells from 3.5 HP to 45 HP. Run your pump on sunlight: less diesel, less dependence on the grid.",
    link: "See farm solar",
    href: "/services/agricultural-solar/",
    alt: "Solar panels beside a tubewell on farmland",
    imagePending: false,
    image: { src: "/images/service-farms-800.webp", width: 800, height: 600 },
    confirmed: true,
    source: FACT,
  },
  {
    title: "Net metering",
    text: "Send spare power to the grid and earn credit on your bill. We prepare and file the application with your DISCO.",
    link: "See net metering",
    href: "/services/net-metering-support/",
    alt: "Solar panels on a flat roof beside an inverter and a meter box",
    imagePending: false,
    image: { src: "/images/service-netmetering-800.webp", width: 800, height: 600 },
    confirmed: true,
    source: AMEER,
  },
];

export const servicesSection = {
  id: "what-we-do",
  title: "Solar for every kind of meter.",
  lead: "Pick your type. We size it, supply it and install it.",
  cards,
};

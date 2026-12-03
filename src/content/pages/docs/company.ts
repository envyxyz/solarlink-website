import { business, outlets } from "@/content";
import { show } from "@/lib/facts";
import { faq, make, pics } from "./shared";
import type { PageDoc } from "../types";

/* Company pages, written 23 Nov 2026, updated 30 Nov 2026 from the client fact sheet (SOURCE below; the full sheet is
   in ../growth/Documents/). Warranty lengths, brands, team size, awards, payments and system sizes come from it. SolarLink facts are limited to what src/content.ts marks confirmed (services,
   outlets, addresses). Public facts (NEPRA rules, sun data, tariffs) name their source and date in the text; the
   research behind them is docs/research/agy-2026-11-23/. */

const LASTMOD = "2026-12-03";
// scripts/check-content.mjs reads this line: it clears the claims the fact sheet states.
const SOURCE = "Client fact sheet, 30 Nov 2026; Client answers, 3 Dec 2026 (growth/Documents/SolarLink Fact Sheet and Answers from client - 3 Dec.pdf); public facts name their own source in the text";
const mk = (d: Parameters<typeof make>[0]): PageDoc => ({ ...make(d), lastmod: LASTMOD, source: SOURCE });
const email = show(business.email);
const entities = show(business.entities)?.join(", ");

const outletLinks = outlets.map((o) => {
  const parts = [show(o.addressLines)?.join(", "), show(o.phones)?.join(", "), show(o.hours)].filter(Boolean);
  return {
    label: `SolarLink ${o.city}`,
    text: parts.length ? parts.join(". ") : "Visit the outlet page for the address and how to reach the shop.",
    href: o.path,
  };
});

export const companyDocs: PageDoc[] = [
  mk({
    path: "/about-us/", kind: "company",
    title: "About SolarLink Pakistan | Solar Supply and Installation",
    description: "SolarLink installs solar for homes, shops and factories, files net metering, and sells panels, inverters and batteries in Lahore, Islamabad and Sargodha.",
    h1: "About SolarLink",
    lead: "SolarLink designs and installs solar systems for homes, shops, offices and factories. We file the net metering application and sell panels, inverters, batteries and UPS over the counter.",
    image: pics.hero,
    blocks: [
      { type: "prose", heading: "What SolarLink does", paragraphs: [
        "We have company outlets on The Mall in Lahore, in Islamabad and in Sargodha. We install solar at homes and at business and factory sites. We handle net metering and after-sales support. SolarLink offers after-installation maintenance and solar panel washing, on monthly and yearly plans. We also sell panels, inverters, batteries and UPS without an installation.",
        "Solar is a big purchase and it stays on your roof for years. Ask us as many questions as you like before you sign.",
      ] },
      { type: "facts", heading: "SolarLink at a glance", items: [
        { label: "Experience", value: "In the solar business since 2018. The company was established in 2023." },
        { label: "Team", value: "26 to 50 people." },
        { label: "Installed", value: "About 110 MW in total." },
        { label: "Awards", value: "FAKT Exhibition shields, 10 to 12 March 2023 and 27 to 29 February 2024. Growatt Platinum Partner 2026." },
        { label: "Registration", value: `${entities}. Registered with ${show(business.registeredWith)}.` },
        { label: "Contact", value: `${show(business.contactPerson)}, ${show(business.contactRole)}.` },
        { label: "Email", value: `${email}` },
      ] },
      { type: "prose", heading: "System sizes", paragraphs: [
        "Home systems run from 1.2 kW to 25 kW: on-grid, hybrid or off-grid. Shops, offices and small industrial units get 25 to 100 kW. Factories get 100 kW to 1 MW. For farms, we do solar tubewells from 3.5 HP to 45 HP. We support net metering where our branches work.",
      ] },
      { type: "feature", heading: "Solar, supplied and installed", text: "We size the system from your bills and your roof, supply the equipment, install it and prepare the net metering application.", image: pics.hero, tone: "sunken" },
      { type: "links", heading: "Four kinds of work", items: [
        { label: "Solar for homes", text: "Rooftop systems sized to your units, on-grid or with a battery.", href: "/services/residential-solar/" },
        { label: "Solar for business", text: "Shops and offices that use power all day.", href: "/services/commercial-solar/" },
        { label: "Solar for industry", text: "Factories and bigger plants, where a load study matters most.", href: "/services/industrial-solar/" },
        { label: "Net metering support", text: "We file the application and follow it to the meter.", href: "/services/net-metering-support/" },
      ] },
      { type: "steps", heading: "How a job runs", items: [
        { title: "You send a bill", text: "A photo of your latest bill shows your monthly units. We size the system from units, not rupees, because tariffs change." },
        { title: "We look at the site", text: "The site survey is free. We check the roof or land, shade, meter and distribution board before anything is final." },
        { title: "We propose a system", text: "You get the system type (on-grid, hybrid or off-grid), the size in kW, the equipment list and a written PDF quotation." },
        { title: "We supply and install", text: "We fit the structure, panels, inverter, cables, earthing and protection. We test the system before switching it on." },
        { title: "We file net metering", text: "For grid-connected systems, we prepare the application for your electricity company and follow it to the meter." },
        { title: "We stay reachable", text: "The outlet that served you handles after-sales support. Call or visit if the inverter shows a fault." },
      ] },
      { type: "prose", heading: "What we supply", paragraphs: [
        "You can buy equipment from us directly: solar panels, inverters, lithium-ion batteries, UPS, mounting structures, cables, breakers, lightning arresters and earthing material. Ask the outlet what is in stock.",
        "We do not publish a price list. Prices move with the exchange rate, so ask the outlet for a written quotation and note its date.",
      ] },
      { type: "prose", heading: "Brands we sell", paragraphs: [
        "Inverters: Huawei, Sungrow, GoodWe, Growatt, Solis, Solax, Inverex, Solarmax, Maxpower, Infinix, Fronus, Crown and Coretech. Panels: Canadian, Jinko, JA, LONGi, Risen, Trina, Jolywood, Aiko and Astronergy.",
        "SolarLink is an authorised distributor for Fronus, Jolta Batteries, Solarmax, Infinix, Maxpower, GWM Batteries, Maxify Batteries, WSE (Renesola), Hopetrek, Voltax Power, Baykee, Novatech and Trox. For Lahore, SolarLink is also the exclusive Jolta dealer.",
      ] },
      { type: "prose", heading: "Payment and warranty", paragraphs: [
        "You can pay by cash, bank transfer, cheque, online transfer or card machine. Panels have a 12-year product warranty and a 25-year performance warranty. IP20 and IP21 inverters have 2 years on parts. IP65 and IP66 inverters have a 5-year replacement warranty. Lithium-ion batteries have a replacement warranty of at least 5 years, and some inverter and battery combinations up to 10 years. The installation work warranty is 60 to 180 days, depending on system size.",
      ] },
      { type: "prose", heading: "What to ask any solar installer", paragraphs: [
        "Ask for the system size in kW and the number and rating of the panels. Ask for the inverter make and model, and where its service centre is. Ask for warranty terms in writing for each part.",
        "Ask who files the net metering papers and what the electricity company charges. Ask to see a finished job of a similar size. Be careful if the answers are vague or you are pushed to decide fast.",
      ] },
      { type: "prose", heading: "Who we work with", paragraphs: [
        "A home worries about the monthly bill and, often, power cuts. Shops and offices use power while the sun is up, which suits solar. Factories need a proper load study and three-phase wiring.",
        "A farm mostly needs to run a pump. We do solar tubewells from 3.5 HP to 45 HP, and the outlet can tell you what suits your pump.",
      ] },
      { type: "prose", heading: "What a safe installation looks like", paragraphs: [
        "You should see a DC isolator between the panels and the inverter, breakers that match the cable, surge protection and earthing. Cables should run in conduit or tray, not loose on the roof.",
        "The structure should be fixed at proper points, braced for wind and sealed where it meets the slab. Ask the installer to show you how to switch the system off in an emergency.",
      ] },
      { type: "prose", heading: "Sizing from units, not rupees", paragraphs: [
        "Your bill in rupees changes with slabs, the fuel charge adjustment and taxes. The units (kWh) printed on it show how much power you really use. We size the system from those units, the sun at your address and the space you have.",
        "The Global Solar Atlas (World Bank Group, ESMAP, Solargis; accessed 23 November 2026) gives about 1,466 kWh per kW a year in Lahore, 1,559 in Islamabad and 1,513 in Sargodha for a fixed, well-tilted system. That is 4.0 to 4.3 kWh per kW per day on a yearly average, with far less in December and January than in May.",
      ] },
      { type: "links", heading: "Where to find us", items: [
        { label: "Our outlets", text: "Lahore, Islamabad and Sargodha: addresses and how to reach each shop.", href: "/outlets/" },
        { label: "Our projects", text: "Installations we have completed, with details as each one is confirmed.", href: "/projects/" },
        { label: "Solar calculator", text: "A rough system size from your bill, before you talk to anyone.", href: "/solar-calculator/" },
        { label: "How solar works", text: "A plain explanation of panels, inverters, batteries and the meter.", href: "/how-solar-works/" },
      ] },
      { type: "prose", heading: "What this page does not say", paragraphs: [
        "You will not find a price list, a star rating, a savings percentage or a promise about your bill here. Prices move, and your saving depends on your own units and tariff. The best proof is to visit a shop and see a finished system.",
      ] },
    ],
    related: [{ label: "Contact us", href: "/contact-us/" }, { label: "Get a quote", href: "/get-quote/" }, { label: "Our outlets", href: "/outlets/" }, { label: "FAQs", href: "/faqs/" }],
  }),
  mk({
    path: "/contact-us/", kind: "company",
    title: "Contact SolarLink | Lahore, Islamabad, Sargodha",
    description: "Contact SolarLink in Lahore, Islamabad or Sargodha. Find each shop's address and phone, or send your bill through the quote form to get a solar quotation.",
    h1: "Contact SolarLink",
    lead: "Call, message or visit the shop nearest to you. To get a system priced, the quote form is the quickest way to start.",
    blocks: [
      { type: "links", heading: "Our shops", items: outletLinks },
      { type: "prose", heading: "Email and opening hours", paragraphs: [
        `Email us at ${email}.`,
        "Opening hours are 10:00 AM to 8:00 PM. The Lahore outlet is open Monday to Saturday and closed on Sunday. The Islamabad and Sargodha outlets are open Saturday to Thursday, Sunday included, and closed on Friday.",
      ] },
      { type: "prose", heading: "Which way to reach us", paragraphs: [
        "For a system, send a photo of your latest bill with your city and area. The units matter more than the amount. For a product, tell us the brand or type and the size. For net metering, tell us which electricity company is on your bill.",
        "For something already installed, tell us when it went in and what the inverter shows. A photo of the fault code helps.",
      ] },
      { type: "steps", heading: "What to have ready", items: [
        { title: "Your latest bill", text: "A clear photo showing the units used, the sanctioned load and the electricity company." },
        { title: "Your location", text: "City, area, and whether it is a home, shop, factory or farm." },
        { title: "Your roof or land", text: "A photo from above if you can, or a rough sketch with measurements." },
        { title: "What you want to run", text: "Air conditioners, a tubewell, a workshop machine, or lights and fans in a power cut." },
      ] },
      { type: "prose", heading: "Visiting a shop", paragraphs: [
        "The Lahore shop is at Shop No. 05, Munawar Center, opposite the State Bank building on The Mall. The Islamabad outlet is at House No. 514, North Service Road, Sector I-14/3. The Sargodha outlet is at Block No. 05, Aslahy Wali Gali, near Company Bagh.",
        "Phone numbers are listed above. Bring your latest bill and any roof photos. The site survey is free, and the quotation comes in writing as a PDF.",
      ] },
      { type: "prose", heading: "Which shop should I contact?", paragraphs: [
        "The Islamabad outlet also serves Rawalpindi, Taxila and nearby cities. Sargodha serves Sargodha and its district. If you live between two shops, pick the one that is easier to reach.",
        "You do not have to visit. Most people start by sending a bill and a few photos by message.",
      ] },
      { type: "prose", heading: "Before you call about net metering", paragraphs: [
        "Find three things on your bill: your electricity company's name, your sanctioned load in kW and your reference number. They decide the size you can connect and which office handles your file. The net metering guide explains the 2026 rules.",
      ] },
    ],
    related: [{ label: "Get a quote", href: "/get-quote/" }, { label: "All outlets", href: "/outlets/" }, { label: "FAQs", href: "/faqs/" }, { label: "Net metering support", href: "/services/net-metering-support/" }],
  }),
  mk({
    path: "/get-quote/", kind: "company",
    title: "Get a Free Solar Quote | SolarLink",
    description: "Ask SolarLink for a solar quotation. Send your bill, city and property type. We suggest a system size, then do a free site survey before anything is final.",
    h1: "Get a solar quotation",
    lead: "Tell us about your home, business or farm. We use your bill and roof to suggest a system, then arrange a free site survey.",
    image: pics.homes,
    blocks: [
      { type: "quoteForm", heading: "Ask for a quote", lead: "Fill in the form and WhatsApp opens with your message, ready to send to the nearest outlet. Share a photo of your latest bill there if you have one." },
      { type: "steps", heading: "How a quote starts", items: [
        { title: "Send your details", text: "Your name, phone number, city, and whether it is a home, business or farm." },
        { title: "Share a recent bill", text: "A clear photo of your last bill shows how much power you use." },
        { title: "We suggest a system", text: "We recommend a system type and size, and answer your questions." },
        { title: "Site survey", text: "The survey is free. We check the roof, shade and meter before anything is confirmed." },
      ] },
      { type: "sizing", heading: "Size it from your bill", lead: "Move the slider to see a rough system size for your bill. It is an estimate. The site survey confirms it." },
      { type: "prose", heading: "What affects the answer", paragraphs: [
        "Your units, your roof or land, shade, and backup for power cuts all change the system. That is why the survey comes before the final quotation.",
        "Two honest quotes for the same house can differ a lot, because the equipment differs. Compare them line by line: panel brand and rating, inverter, battery, structure, cables and who files net metering.",
      ] },
      { type: "prose", heading: "Your quotation and payment", paragraphs: [
        `SolarLink gives you a written quotation as a PDF. You can pay by cash, bank transfer, cheque, online transfer or card machine. If you have a question before you send the form, email ${email}.`,
      ] },
      { type: "prose", heading: "What a good quotation lists", paragraphs: [
        "It lists the system size in kW, the panels, the inverter, the battery (if any), the structure, cables, breakers, surge protection and earthing. It says what is included for net metering.",
        "It should also show the date, how long the prices hold, the payment schedule and the warranty terms in writing.",
      ] },
      { type: "links", heading: "Before you ask", items: [
        { label: "Solar calculator", text: "A rough size, and an estimate of what the system could supply.", href: "/solar-calculator/" },
        { label: "Net metering guide", text: "What the 2026 rules mean for power you send to the grid.", href: "/net-metering-guide/" },
        { label: "Paying for solar", text: "Payment methods, and how to judge any offer to pay over time.", href: "/solar-financing/" },
      ] },
    ],
    related: [{ label: "Contact us", href: "/contact-us/" }, { label: "Solar calculator", href: "/solar-calculator/" }, { label: "FAQs", href: "/faqs/" }, { label: "Our services", href: "/services/" }],
  }),
  mk({
    path: "/faqs/", kind: "guide",
    title: "Frequently Asked Questions: Solar in Pakistan | SolarLink",
    description: "Plain answers to common questions about solar in Pakistan: sizing, cost, installation, equipment, net metering, warranty and payment.",
    h1: "Frequently asked questions about solar in Pakistan",
    lead: "The questions people ask before they buy solar, answered simply. For your own roof and bills, ask a shop or request a quote.",
    blocks: [
      { type: "prose", heading: "How to use this page", paragraphs: [
        "The questions follow this order: how solar works, cost and savings, installation, equipment, net metering, warranty and support. Use your browser's search to find a word.",
        "If an answer depends on SolarLink's own price or timing, we say so and tell you to ask the outlet in writing. For public rules and data, we name the source and date.",
      ] },
      faq("Every question, by topic", [
        ["What is a solar energy system?", "It turns sunlight into electricity you can use. Panels make direct current (DC). An inverter changes it to alternating current (AC), which your sockets use at about 230 V and 50 Hz. On a grid-connected system, extra power can go to the grid, and the grid supplies you when the panels cannot, such as at night."],
        ["Is solar energy worthwhile in Pakistan?", "The sun is strong. The Global Solar Atlas (World Bank Group, ESMAP, Solargis; accessed 23 November 2026) shows roughly 5.1 kWh per square metre per day on a tilted panel in Lahore, 5.4 in Islamabad and 5.3 in Sargodha. Whether it pays for you depends on your units, your tariff slab and the system price."],
        ["What types of solar systems does SolarLink install?", "Three types. On-grid is connected to the grid with no battery. Hybrid is connected to the grid with a battery for backup. Off-grid has no grid, only panels and batteries. Home systems run from 1.2 kW to 25 kW, commercial from 25 to 100 kW and industrial from 100 kW to 1 MW. We also do solar tubewells from 3.5 HP to 45 HP."],
        ["How long do solar panels last?", "Panels have no moving parts and work for decades, but they lose a little output each year. Datasheets typically allow around half a percent a year. The exact figure and the maker's performance guarantee are on the datasheet of the model you buy. Read it and keep a copy."],
        ["How much electricity does a solar panel generate per day?", "Using the Global Solar Atlas yearly yield for a fixed, well-tilted system (1,466 kWh per kW per year in Lahore, 1,559 in Islamabad, 1,513 in Sargodha), a 580 W panel gives about 2.3 kWh a day in Lahore, 2.5 in Islamabad and 2.4 in Sargodha, on a yearly average. May gives more. December gives much less."],
        ["What is the difference between an on-grid and off-grid solar system?", "An on-grid system works with the grid. It uses solar power first and takes from the grid when the panels are not enough. It needs no battery. An off-grid system has no grid link and stores power in batteries, so it must be sized for your worst days. A hybrid sits between the two."],
        ["Can a solar system power my home during load-shedding?", "A plain on-grid inverter switches off when the grid goes down. This protects line workers. A hybrid system with a battery can keep chosen loads running, if they are on a separate backup circuit. Tell us what you want to run in a power cut and we will build the quote around it."],
        ["What happens on cloudy or rainy days?", "Panels still make power in diffuse light, just less. In Lahore, the Global Solar Atlas shows average daily irradiation falling from 6.3 kWh per square metre in May to 4.76 in July, when monsoon clouds arrive, and to 3.5 in January. Rain washes off loose dust, but not bird droppings or dried mud."],
        ["How much does a solar system cost in Pakistan in 2026?", "We do not print a price here, because panel, inverter and battery prices move with the exchange rate. The cost depends on the size in kW, the brands, whether there is a battery, the structure, the roof and the cable runs. Ask the outlet for a dated, written quotation."],
        ["How much can I save on my electricity bill with solar?", "It depends on how much of your use the system covers and when you use it. Power you use as it is made saves you the full rate you pay. Power you send to the grid is credited at a lower rate under net billing. A system sized to your daytime use saves more per rupee spent."],
        ["What is the solar payback period in Lahore and Islamabad?", "Payback is the system price divided by what it saves each year. We do not quote a payback figure, because it depends on your tariff slab, your daytime use and the price you pay. Work it out from a quotation: the system price, divided by the yearly units it makes times the rate you would otherwise pay."],
        ["What is the approximate cost of a 5kW solar system?", "We do not publish prices, so ask the outlet for a dated quotation. A 5 kW system with a hybrid inverter and battery costs more than a 5 kW on-grid system with no battery. As a size guide, 5 kW of panels makes roughly 20 kWh a day on a yearly average in Lahore, which suits a small to mid-sized home."],
        ["What is the approximate cost of a 10kW solar system?", "Ask for a written, dated quotation and compare it line by line. On Global Solar Atlas yearly averages, 10 kW of panels makes about 40 kWh a day in Lahore, 43 in Islamabad and 41 in Sargodha. That suits a large home or a small shop. At this size, net metering rules and sanctioned load start to matter."],
        ["What is the approximate cost of a 15kW solar system?", "Again, a quotation, not a guess. At 15 kW, what matters most is your sanctioned load (the new rules cap a system at 100% of it; see the net metering guide), three-phase wiring, and whether the roof has enough unshaded space. We survey first and price after."],
        ["Does solar increase my property value?", "We have no Pakistani sales data, so we will not promise it. A working system lowers the running cost of a building, and a buyer may value that. Keep the datasheets, the net metering agreement, the warranty papers and the commissioning report. A buyer will ask for them."],
        ["Are there ongoing costs after solar installation?", "Very few. You clean the panels, check the inverter display or app, and sometimes check connections and shade. A battery wears out and needs replacing in time. Your bill also keeps its fixed charges and taxes. Under the February 2026 tariff, fixed charges are billed per kW of sanctioned load per month (NEPRA decision of 11 February 2026), solar or not."],
        ["How do rising electricity tariffs affect my solar ROI?", "Higher tariffs make every unit you make and use yourself worth more. Lower or flat tariffs do the opposite. NEPRA's decision of 11 February 2026 sets base rates for unprotected domestic consumers from Rs 22.44 per kWh in the first slab to Rs 47.20 above 700 units, before taxes, fuel and quarterly adjustments. These figures are dated and they change."],
        ["Is solar cheaper than grid electricity in Pakistan right now?", "Check your own numbers. Divide the installed price by the units the system will make over its life (roughly 1,500 kWh per kW per year in our cities, less a small loss each year). Compare that with the rate you pay now. Add a battery replacement if you have one, and remember exports earn less than you pay."],
        ["How long does a solar installation take?", "Usually one day for 1 to 12 kW, two to three days for 15 to 25 kW and about a week for 30 to 100 kW. Larger systems depend on the site. Stock, the roof and the weather can change this, so ask for a written schedule. Net metering is separate, and the electricity company's part is outside the installer's control."],
        ["What happens during a site survey?", "SolarLink's site survey is free. An engineer checks the roof or land: area, direction, tilt, shade at different times, the condition of the structure and the cable route. They also look at your meter, distribution board, sanctioned load and phase. Ask for the findings in writing."],
        ["Will the installation damage my roof?", "It should not, if done properly. The structure is fixed at set points, and any hole in a flat concrete roof must be sealed and waterproofed. Ask how it will be fixed on your roof, how it will be waterproofed and who is responsible if a leak appears. Check the roof before work starts and take photos."],
        ["Do I need to be home during installation?", "Someone responsible should be there for the survey and on the first day, to agree where the panels, inverter and battery go and to show the team the distribution board. After that, ask the outlet what it needs from you. Keep children and visitors away from the work."],
        ["What permits or approvals does solar installation require?", "For a grid-connected system, you need your electricity company's net metering approval. Under the NEPRA (Prosumer) Regulations, 2026 (S.R.O. 251(I)/2026, 9 February 2026), systems up to 25 kW need the company's approval and no separate NEPRA concurrence (S.R.O. 1330(I)/2026, 6 August 2026). Bigger systems have more steps. Tenants may need the owner's consent."],
        ["How do you determine the right solar system size for my home?", "We start from the units on your bills, ideally the last twelve months. Then we look at the sun at your address, roof space and shade, your sanctioned load and what you want to run in a power cut. Under net billing, the best size usually covers your daytime use well. It is not the biggest the roof can hold."],
        ["Can solar panels be installed on any type of roof?", "Most roofs can carry panels: flat concrete, sloped and metal sheet roofs, each with its own structure. The survey checks strength, space, shade and access. Fix a weak or leaking roof first. If you plan to rebuild the roof soon, install after that work."],
        ["What happens when the installation is complete?", "We test the system, check the connections, set up the inverter and install the monitoring app on your phone. You should get the datasheets, system diagram and warranty papers, and an explanation of the inverter display. For grid-connected systems, the net metering application follows, and the electricity company supplies the two-way meter."],
        ["What solar panel brands does SolarLink use?", "We sell Canadian, Jinko, JA, LONGi, Risen, Trina, Jolywood, Aiko and Astronergy panels. Stock changes, so ask the outlet what is available and what it suggests for your job. When you compare quotes, compare the model number and datasheet, not only the brand: power rating, efficiency, temperature coefficient and warranty."],
        ["What inverter brands does SolarLink use?", "We sell Huawei, Sungrow, GoodWe, Growatt, Solis, Solax, Inverex, Solarmax, Maxpower, Infinix, Fronus, Crown and Coretech inverters. SolarLink is an authorised distributor for Fronus, Solarmax, Infinix and Maxpower. Ask which model suits your system, where its service centre is, and whether spare parts and the app are available."],
        ["What is a tier one solar panel?", "\"Tier one\" comes from a BloombergNEF list of makers whose panels banks have financed in large volume without problems. It shows bankability, not quality, and does not guarantee how a model will perform. We make no such promise here. Read the datasheet and warranty of the exact model you are offered."],
        ["What is the difference between monocrystalline and polycrystalline solar panels?", "Monocrystalline cells are cut from a single silicon crystal and are more efficient, so your roof gives more power. Polycrystalline cells use several crystals, are less efficient and are now hard to find for rooftops. Most rooftop panels sold today are monocrystalline. Efficiency in the low twenties of percent is typical. The datasheet has the exact figure."],
        ["Do I need a battery with my solar system?", "Not if you only want lower bills and have few power cuts. An on-grid system uses the grid when the sun is down. You need a battery and a hybrid inverter if you want power during cuts or in the evening from your own supply. Batteries cost money and wear out, so size one for the loads you must keep."],
        ["What battery brands does SolarLink supply?", "We supply lithium-ion batteries. SolarLink is an authorised distributor for Jolta Batteries, GWM Batteries, Maxify Batteries and WSE (Renesola). Ask the outlet what is in stock and which inverters it works with. For any battery, ask four things: the chemistry, the usable kWh, the cycle life on the datasheet and the depth of discharge it assumes. Also check the inverter maker lists it as compatible."],
        ["What size inverter do I need?", "The inverter is chosen against the panel array and your loads. It is usually sized close to the array's rating, sometimes a little under. On a hybrid system, the loads you want to back up also set the size, because the inverter must carry them all at once, including the surge when a motor or compressor starts. The survey settles it."],
        ["What is a hybrid inverter and when do I need one?", "A hybrid inverter manages the panels, battery and grid together. It runs the house from solar, charges the battery from extra power, exports what is left and uses the battery when the grid fails. You need one if you want backup power. A standard on-grid inverter gives no power when the grid is down."],
        ["Are imported solar panels better than locally assembled ones?", "Neither origin decides quality. Judge the specific model: independent test reports, the datasheet, the maker's warranty and whether the maker honours it in Pakistan. Ask the seller who handles a claim and how. Be careful with panels that have no model number, no datasheet or a price far below the market."],
        ["What is net metering and how does it work in Pakistan?", "Net metering lets a solar owner connect to the grid through a two-way meter. Since the NEPRA (Prosumer) Regulations, 2026 came into force on 9 February 2026, new connections use net billing. Imports are billed at the normal tariff. Exports are credited at a separate, lower rate. The two are offset on your bill. Our guide has a worked example."],
        ["Who is eligible for net metering in Pakistan?", "Anyone with an electricity connection from a distribution company can apply, for a system that meets the rules. The size cannot exceed 100% of the connection's sanctioned load and is capped at 1 MW. The total on one distribution transformer is limited to 80% of its rating (S.R.O. 251(I)/2026, 9 February 2026). Check your sanctioned load on your bill."],
        ["How do I apply for net metering in Pakistan?", "You apply to your electricity company with the system design and equipment details. The steps are: design and documents, scrutiny by the company, a demand notice and payment, inspection and testing, an agreement, and the meter. SolarLink prepares the application and follows it through. The net metering guide lists the steps and documents."],
        ["How long does the net metering process take?", "It depends on the electricity company, whether your file is complete and how busy the office is. We do not promise a number of weeks. Ask for the application date in writing and keep your reference number. A missing document restarts the clock. If the file stalls, the outlet can tell you where it is stuck."],
        ["What is the net metering export tariff in Pakistan?", "Under the 2026 net billing rules, exports are credited at the national average energy purchase price, Rs 8.13 per kWh in NEPRA's 2026 determination, against legacy levels of Rs 22 to 27 (S.R.O. 251(I)/2026, 9 February 2026; the rate is reviewed, so check nepra.org.pk for the current figure). That is far below the rate you pay for imports, so using your own power matters."],
        ["Which DISCOs support net metering?", "Every electricity distribution company (DISCO) under NEPRA's rules handles these applications. That includes LESCO in Lahore, IESCO in Islamabad and FESCO in Faisalabad. Your company is the one named on your bill. Check the top of the bill, or ask the outlet, before you plan the timing."],
        ["Can I get net metering for a commercial solar system?", "Yes. Commercial and industrial connections can apply under the same rules, with the same limits: no more than the sanctioned load, up to 1 MW, and a load flow study for systems of 250 kW and above (S.R.O. 251(I)/2026). Businesses usually use more power in the daytime, which suits solar well."],
        ["What is a bi-directional meter and why do I need one?", "A bi-directional (two-way) meter records the power you import from the grid and the power you export, separately. Under net billing the two are priced differently, so the meter must keep them apart. The electricity company supplies and installs it and charges a fee for the meter and testing. SolarLink coordinates the visit."],
        ["What warranty does SolarLink provide on installations?", "Panels have a 12-year product warranty and a 25-year performance warranty. IP20 and IP21 inverters have 2 years on parts. IP65 and IP66 inverters have a 5-year replacement warranty. Lithium-ion batteries have a replacement warranty of at least 5 years, and some inverter and battery combinations up to 10 years. The installation work warranty is 60 to 180 days, depending on system size. Ask for each term in writing before you sign: what is covered, for how long, what voids it and who to call."],
        ["What is the solar panel performance warranty?", "It promises that output will not fall below a stated percentage of rated power by a stated year. SolarLink states 25 years performance and 12 years product warranty for panels. The guaranteed percentage differs by maker and model and is on the datasheet. Ask who handles claims in Pakistan and who ships a replacement panel."],
        ["What is the inverter warranty period?", "It depends on the inverter's protection rating. IP20 and IP21 inverters have 2 years on parts. IP65 and IP66 inverters have a 5-year replacement warranty. Check the rating on the datasheet of the model in your quotation. Read the warranty document, and ask how long a claim takes and whether you get a loan unit."],
        ["How do I make a warranty claim for my solar system?", "Start with the shop that installed the system. Have your invoice, the model and serial numbers, and a photo of the fault code or display. For equipment under the maker's warranty, the claim goes through the supplier's service channel. Keep a record of dates and names, and ask for written confirmation of what was agreed."],
        ["What after-sales support does SolarLink provide?", `Contact the shop in Lahore, Islamabad or Sargodha that served you, or email ${email}. Common needs are inverter faults, lower output, cleaning advice and questions about your net metering bill. SolarLink offers after-installation maintenance and solar panel washing, on monthly and yearly plans. Ask what a plan covers and what it costs, and get it in writing.`],
        ["How do I monitor my solar system's performance?", "Most inverters come with a phone app or web portal showing what the panels make, what the house uses and what goes to the grid. Growatt's app, for example, is called ShinePhone. The outlet should set up your account at handover. Compare the yearly total with your expected yield and watch for sudden drops."],
        ["What maintenance does a solar system need?", "Clean the panels when they are dusty, early in the morning or in the evening, not when the glass is hot. Check the inverter display or app each month and look for new shade. Have the connections and structure checked from time to time. For larger systems, ask about a yearly inspection."],
        ["How much does a 10kW solar system cost in Pakistan?", "We do not publish prices. Ask for a written quotation that lists every item, and compare it with at least one other. Size, panel and inverter brand, a battery and the structure cause most of the difference. See the 10 kW system page for what goes into a system of that size."],
        ["What is net metering in Pakistan?", "It is the arrangement where a grid-connected solar owner exchanges power with the electricity company through a two-way meter. Since 9 February 2026, new connections follow net billing under the NEPRA (Prosumer) Regulations, 2026. Imports are billed at the tariff, exports are credited at a lower rate, and the credit is taken off your bill."],
        ["Which solar panel is best in Pakistan?", "No single panel is best for everyone. Compare the rating, efficiency, temperature coefficient (how much output falls as the panel heats), degradation allowance, warranty and who honours it locally. Hot roofs make the temperature coefficient matter. A panel that loses less per degree above 25 degrees Celsius gives more in a Pakistani summer."],
        ["How many units does a 10kW solar system produce per day?", "From Global Solar Atlas yearly yields: about 40 kWh a day in Lahore, 43 in Islamabad and 41 in Sargodha, as a yearly average. That is roughly 1,220 to 1,300 units a month, with more in April and May and less in December and January. Real output depends on shade, tilt, dust and the inverter."],
        ["Is solar energy profitable in Pakistan?", "It can be. It depends on three things you can check: what the system costs, how many units you use in the daytime, and the rate you would otherwise pay. Since February 2026, exports earn far less than imports cost. So a system sized to your own daytime use is worth more per rupee than one sized to export."],
        ["What is the life of solar panels in Pakistan?", "Panels last for decades and lose a little output each year. Heat, dust and bad mounting can shorten that. The datasheet states the guaranteed output over time. Keep the panels clean and watch the shade and wiring. The inverter and battery usually need replacing before the panels do."],
        ["How to apply for net metering in Pakistan?", "Design a system within your sanctioned load. Send the application and documents to your electricity company. Pass its technical check and pay the demand notice. Get the system inspected, sign the agreement and have the two-way meter fitted. SolarLink prepares the application and follows it up. Details and fees are in the net metering guide."],
        ["Which inverter is best for home use in Pakistan?", "It depends on the system type, your load and the local service. For homes with frequent power cuts, use a hybrid inverter with a compatible battery. For homes with few cuts, an on-grid inverter is enough. Ask where the service centre is, how long a repair takes and whether spare parts are kept in Pakistan."],
        ["Is Growatt a good inverter for Pakistan?", "Growatt is a well-known inverter brand sold in Pakistan. SolarLink sells it and was named a Growatt Platinum Partner for 2026. Judge any Growatt model, like any other, by its datasheet, protection features, local service and the warranty terms you are given in writing."],
        ["What are the WAPDA net metering requirements?", "Electricity distribution is now handled by companies such as LESCO, IESCO and FESCO, under NEPRA's rules. You need a system no larger than your sanctioned load, within the 1 MW cap and the 80% transformer limit. You send a design and documents, then the company reviews, issues a demand notice and inspects. Then comes an agreement and a two-way meter."],
        ["What is a Hybrid Solar System?", "A hybrid system has panels, a hybrid inverter, a battery and a grid connection. It runs the house from solar, stores extra power in the battery, exports what is left and switches to the battery when the grid fails. You get backup power and lower bills in one system, at a higher price than on-grid."],
        ["What does kW or kWp mean?", "kW is a rate of power. kWp is the same, measured at the panel's peak rating under standard test conditions (1,000 watts per square metre of sunlight at a cell temperature of 25 degrees Celsius). A 10 kWp array is rated 10 kW under those conditions. kWh is energy: a 10 kWp array in Lahore makes about 40 kWh on an average day."],
        ["Is the site survey free?", "Yes. SolarLink's site survey is free."],
        ["Will I get a written quotation?", "Yes. SolarLink gives you a written quotation as a PDF. Check its date, the equipment model numbers and the warranty terms."],
        ["How can I pay SolarLink?", "By cash, bank transfer, cheque, online transfer or card machine. SolarLink does not offer instalment plans directly."],
      ]),
      { type: "links", heading: "Read next", items: [
        { label: "How solar works", text: "A plain explanation of panels, inverters, batteries and the meter.", href: "/how-solar-works/" },
        { label: "Net metering guide", text: "The 2026 rules, the application steps and a worked bill.", href: "/net-metering-guide/" },
        { label: "Solar calculator", text: "A rough system size from your bill.", href: "/solar-calculator/" },
        { label: "Warranty and support", text: "How to read a warranty and what to ask for.", href: "/warranty-and-support/" },
      ] },
      { type: "prose", heading: "Sources", paragraphs: [
        "Solar data: Global Solar Atlas 2.0 (World Bank Group, ESMAP, Solargis), long-term averages for a fixed system at optimal tilt, accessed 23 November 2026. Net billing: NEPRA (Prosumer) Regulations, 2026, S.R.O. 251(I)/2026, notified 9 February 2026; S.R.O. 547(I)/2026, 2 April 2026; S.R.O. 1330(I)/2026, 6 August 2026. Tariffs: NEPRA decision of 11 February 2026 (TRF-100/2935-57) and S.R.O. 279(I)/2026, 12 February 2026. Figures are dated and the regulator reviews them. Check nepra.org.pk for the current version.",
      ] },
    ],
    related: [{ label: "How solar works", href: "/how-solar-works/" }, { label: "Net metering guide", href: "/net-metering-guide/" }, { label: "Get a quote", href: "/get-quote/" }, { label: "Contact us", href: "/contact-us/" }],
  }),
  mk({
    path: "/solar-financing/", kind: "service",
    title: "Paying for Solar: Payment Methods | SolarLink",
    description: "Pay SolarLink by cash, bank transfer, cheque, online transfer or card machine. Plus how to check the real cost of any loan or plan to pay for solar over time.",
    h1: "Paying for solar",
    lead: "How you can pay SolarLink, and how to check the real cost if you borrow or pay over time.",
    blocks: [
      { type: "prose", heading: "How you can pay SolarLink", paragraphs: [
        "SolarLink accepts cash, bank transfer, cheque, online transfer and card machine. The site survey is free, and you get a written PDF quotation, so you see the full price before you decide. SolarLink does not offer instalment plans directly.",
        "If you plan to borrow, or someone offers you a way to pay over time, the checks below help you judge it.",
      ] },
      { type: "steps", heading: "How to judge any payment plan", items: [
        { title: "Start from the cash price", text: "Ask for the full price in writing, as if you were paying all at once. Compare every plan with that number, not with a monthly figure." },
        { title: "Add up what you will pay", text: "Multiply the monthly amount by the months. Add any upfront payment, fees, insurance and early settlement charge. The gap from the cash price is the cost of the plan." },
        { title: "Set it against your bill", text: "Compare the monthly payment with what the system should save. If the payment is bigger, you cover the difference yourself until the plan ends." },
        { title: "Check who you owe", text: "Is the plan run by the outlet, a bank or someone else? Who holds the papers? What happens if the equipment fails or the company closes?" },
        { title: "Ask about paying late or early", text: "Ask about penalties, whether the rate is fixed, and whether you can settle early without a charge." },
      ] },
      { type: "prose", heading: "Questions to ask whoever offers a plan", paragraphs: [
        "Is the price the same for cash and for paying over time? What is the total, and over how many months? Is there a set-up fee? What papers do I need? Who owns the equipment until I finish paying?",
        "If the answers are vague, or the price changes in a way nobody explains, compare with a second quotation before you commit.",
      ] },
      { type: "prose", heading: "Other ways to spread the cost", paragraphs: [
        "You can start with a smaller system sized to your daytime use and add more later. But under the 2026 net billing rules, a connected system cannot exceed your sanctioned load. Plan the final size before you build the first stage.",
        "Some people use bank loans, workplace advances or savings groups. Apply the same test: total paid against the cash price, and monthly payment against your bill saving.",
      ] },
      { type: "prose", heading: "A worked comparison, with made-up numbers", paragraphs: [
        "Say a system has a cash price of Rs 1,000,000. A seller offers it over 24 months at Rs 46,000 a month, with nothing upfront. The total is Rs 1,104,000. You pay Rs 104,000 more than the cash price, about 10 percent. If the system saves Rs 40,000 a month, you are Rs 6,000 short each month during the plan and ahead after it.",
        "These numbers are invented to show the method. They are not an offer or a SolarLink price. Put your own quotation into the same sum.",
      ] },
      { type: "prose", heading: "Watch the saving, not just the payment", paragraphs: [
        "Output is lower in winter. The Global Solar Atlas shows Lahore's December and January irradiation at about half of April's and May's. Use the yearly figure, not the best month, to test whether a plan pays for itself.",
        "A connected system cannot exceed your sanctioned load, and exports earn less than imports cost. A plan that assumes the meter will run backwards and wipe out your bill ignores the 2026 net billing rules.",
      ] },
      { type: "prose", heading: "What affects the saving", paragraphs: [
        "The saving is not a fixed number. It depends on your tariff slab (NEPRA's decision of 11 February 2026 sets domestic base rates from Rs 22.44 to Rs 47.20 per kWh for unprotected consumers, before taxes and adjustments), how much of your use falls in daylight, and the export rate. Be careful with anyone who promises a fixed bill reduction.",
      ] },
    ],
    related: [{ label: "Get a quote", href: "/get-quote/" }, { label: "Solar calculator", href: "/solar-calculator/" }, { label: "Net metering guide", href: "/net-metering-guide/" }, { label: "Contact us", href: "/contact-us/" }, { label: "FAQs", href: "/faqs/" }],
  }),
  mk({
    path: "/warranty-and-support/", kind: "company",
    title: "Solar System Warranty Pakistan | SolarLink Support",
    description: "Panels: 12 years product, 25 years performance. Inverters: 2 years parts or 5 years replacement, by IP rating. How to read the terms and make a claim.",
    h1: "Warranty and support",
    lead: "A solar system has several warranties from different companies. Good support after the install matters as much as the paper. Here is how to read them.",
    blocks: [
      { type: "prose", heading: "What this page covers", paragraphs: [
        "Below are the warranty terms SolarLink states for panels, inverters, lithium-ion batteries and installation work. Structure warranty terms are not listed here. Ask your outlet for every term in writing and keep it with your invoice.",
        "A solar system is not one product with one warranty. The panels, inverter, battery, structure, cables and the installer's work each have their own cover.",
      ] },
      { type: "facts", heading: "Warranty terms", items: [
        { label: "Panels, product", value: "12 years." },
        { label: "Panels, performance", value: "25 years." },
        { label: "IP20 and IP21 inverters", value: "2 years, parts." },
        { label: "IP65 and IP66 inverters", value: "5 years, replacement." },
        { label: "Lithium-ion batteries", value: "At least 5 years, replacement. Some inverter and battery combinations up to 10 years." },
        { label: "Installation work", value: "60 to 180 days, depending on system size." },
      ] },
      { type: "prose", heading: "Finding your inverter's rating", paragraphs: [
        "The IP code shows how well the inverter's case keeps out dust and water. It is on the datasheet and usually on the label. Check it on the model in your quotation, because it decides which of the two inverter terms applies.",
      ] },
      { type: "facts", heading: "Who covers what", items: [
        { label: "Panels", value: "Two warranties on the datasheet: one for defects in build, one for output (the share of rated power the panel should still give by a stated year). Both come from the maker." },
        { label: "Inverter", value: "A product warranty from the maker, sometimes extendable for a fee. It is the part most likely to need service, so read the terms closely." },
        { label: "Battery", value: "Usually stated in years and in cycles, with a minimum capacity at the end. Whichever limit comes first ends it." },
        { label: "Mounting structure", value: "The maker's cover, often for rust and structural defects. Ask what it assumes about wind and the roof." },
        { label: "Workmanship", value: "The installer's own cover for fixing, wiring, earthing and commissioning. The installer writes this one, so ask for it on paper." },
      ] },
      { type: "steps", heading: "What to read in any warranty", items: [
        { title: "What is covered, and what is not", text: "Look for exclusions: dust damage, voltage surges, lightning, flooding, use beyond the rated limits and work by someone else." },
        { title: "How long, and counted from when", text: "The start date should be the commissioning date or invoice date. Check which one, and check it is written down." },
        { title: "Who handles a claim", text: "The maker, a local distributor or the installer? Get the name and phone number, and ask where a faulty unit is sent." },
        { title: "Repair or replace", text: "Does the company repair, replace or refund? Do you get a loan unit? Who pays freight and the labour to remove and refit?" },
        { title: "What voids it", text: "Ask whether moving the system, adding panels or changing the inverter voids the cover, and whether servicing needs an approved technician." },
      ] },
      { type: "prose", heading: "Support after the install", paragraphs: [
        "SolarLink offers after-installation maintenance and solar panel washing, on monthly and yearly plans.",
        "Ask who you call, what hours they answer, whether they visit or help by phone first, and whether visits cost money. This matters most when the inverter shows a fault at eight in the evening.",
        "Keep one folder with the invoice, quotation, datasheets, serial numbers, commissioning report, net metering agreement and warranty papers. Photograph the system and the inverter label. Clean and inspect the system, and note the dates.",
      ] },
      { type: "prose", heading: "Warranty traps to watch for", paragraphs: [
        "Be careful if the warranty needs the seller to service the system at the seller's price, or starts counting when the equipment shipped, not when it was installed. Also be careful if it names a maker abroad and gives no local contact.",
        "Check the exclusions against Pakistani conditions. Voltage swings, dust, heat and monsoon storms are normal here. A warranty that excludes voltage damage, with no surge protection fitted, leaves the likeliest cause of failure uncovered.",
      ] },
      { type: "prose", heading: "If you have a problem now", paragraphs: [
        `Note what you see: the inverter display, the fault code, the time, and whether the grid was on. Take a photo. Call the outlet that served you, or email ${email}, and tell us when the system went in. A clear report saves a visit.`,
        "If you smell burning, or see damaged cable or water in a box, switch the breakers off and keep away until a technician has checked it.",
      ] },
      { type: "links", heading: "Need help now", items: [
        { label: "Contact a shop", text: "Phone, message or visit the outlet nearest you.", href: "/contact-us/" },
        { label: "All outlets", text: "Find the shop that served your area.", href: "/outlets/" },
        { label: "Questions about solar", text: "Short answers about running and looking after a system.", href: "/faqs/" },
        { label: "Products", text: "Panels, inverters and batteries, and what to compare.", href: "/products/" },
      ] },
    ],
    related: [{ label: "Contact us", href: "/contact-us/" }, { label: "Products", href: "/products/" }, { label: "FAQs", href: "/faqs/" }, { label: "How solar works", href: "/how-solar-works/" }],
  }),
];

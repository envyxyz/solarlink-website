/*
  The published FAQ. Only questions whose answers are general solar background or facts the client stated in writing
  (free site survey, written PDF quotation, payment methods; fact sheet of 30 Nov 2026; card machine, instalments and
  maintenance plans from the answers of 3 Dec 2026). No prices, sizes-with-cost,
  brands, warranty lengths, install times or payback. Imports only ./shared helpers so no draft page reaches the bundle.
*/
import { faq, pics } from "./shared";
import type { PageDoc } from "../types";

export const faqsDoc: PageDoc = {
  path: "/faqs/", kind: "guide",
  title: "Frequently Asked Questions: Solar in Pakistan | SolarLink",
  description: "Plain answers to common questions about solar in Pakistan: how it works, sizing, roofs, batteries, net metering and maintenance.",
  h1: "Frequently asked questions about solar in Pakistan",
  lead: "The questions people ask before they buy solar, answered simply. For your own roof and bills, ask a shop or request a quote.",
  image: pics.homes,
  lastmod: "2026-12-03",
  confirmed: true,
  source: "Client fact sheet, 30 Nov 2026 (survey, quotation, payment); Client answers, 3 Dec 2026 (growth/Documents/SolarLink Fact Sheet and Answers from client - 3 Dec.pdf) (card machine, instalments, maintenance); general solar background; public rules name their own source",
  blocks: [
    faq("Common questions", [
      [
        "What is a solar energy system?",
        "It turns sunlight into electricity you can use. Panels make direct current (DC). An inverter changes it to alternating current (AC), which your sockets use at about 230 V and 50 Hz. On a grid-connected system, extra power can go to the grid, and the grid supplies you when the panels cannot, such as at night."
      ],
      [
        "What types of solar systems does SolarLink install?",
        "Three types. On-grid is connected to the grid with no battery. Hybrid is connected to the grid with a battery for backup. Off-grid has no grid, only panels and batteries. Home systems run from 1.2 kW to 25 kW, commercial from 25 to 100 kW and industrial from 100 kW to 1 MW. We also do solar tubewells from 3.5 HP to 45 HP."
      ],
      [
        "What is the difference between an on-grid and off-grid solar system?",
        "An on-grid system works with the grid. It uses solar power first and takes from the grid when the panels are not enough. It needs no battery. An off-grid system has no grid link and stores power in batteries, so it must be sized for your worst days. A hybrid sits between the two."
      ],
      [
        "Can a solar system power my home during load-shedding?",
        "A plain on-grid inverter switches off when the grid goes down. This protects line workers. A hybrid system with a battery can keep chosen loads running, if they are on a separate backup circuit. Tell us what you want to run in a power cut and we will build the quote around it."
      ],
      [
        "What happens on cloudy or rainy days?",
        "Panels still make power in diffuse light, just less. In Lahore, the Global Solar Atlas shows average daily irradiation falling from 6.3 kWh per square metre in May to 4.76 in July, when monsoon clouds arrive, and to 3.5 in January. Rain washes off loose dust, but not bird droppings or dried mud."
      ],
      [
        "How do you determine the right solar system size for my home?",
        "We start from the units on your bills, ideally the last twelve months. Then we look at the sun at your address, roof space and shade, your sanctioned load and what you want to run in a power cut. Under net billing, the best size usually covers your daytime use well. It is not the biggest the roof can hold."
      ],
      [
        "Can solar panels be installed on any type of roof?",
        "Most roofs can carry panels: flat concrete, sloped and metal sheet roofs, each with its own structure. The survey checks strength, space, shade and access. Fix a weak or leaking roof first. If you plan to rebuild the roof soon, install after that work."
      ],
      [
        "Will the installation damage my roof?",
        "It should not, if done properly. The structure is fixed at set points, and any hole in a flat concrete roof must be sealed and waterproofed. Ask how it will be fixed on your roof, how it will be waterproofed and who is responsible if a leak appears. Check the roof before work starts and take photos."
      ],
      [
        "What happens during a site survey?",
        "SolarLink's site survey is free. An engineer checks the roof or land: area, direction, tilt, shade at different times, the condition of the structure and the cable route. They also look at your meter, distribution board, sanctioned load and phase. Ask for the findings in writing."
      ],
      [
        "Do I need a battery with my solar system?",
        "Not if you only want lower bills and have few power cuts. An on-grid system uses the grid when the sun is down. You need a battery and a hybrid inverter if you want power during cuts or in the evening from your own supply. Batteries cost money and wear out, so size one for the loads you must keep."
      ],
      [
        "What is a hybrid inverter and when do I need one?",
        "A hybrid inverter manages the panels, battery and grid together. It runs the house from solar, charges the battery from extra power, exports what is left and uses the battery when the grid fails. You need one if you want backup power. A standard on-grid inverter gives no power when the grid is down."
      ],
      [
        "What size inverter do I need?",
        "The inverter is chosen against the panel array and your loads. It is usually sized close to the array's rating, sometimes a little under. On a hybrid system, the loads you want to back up also set the size, because the inverter must carry them all at once, including the surge when a motor or compressor starts. The survey settles it."
      ],
      [
        "What is a bi-directional meter and why do I need one?",
        "A bi-directional (two-way) meter records the power you import from the grid and the power you export, separately. Under net billing the two are priced differently, so the meter must keep them apart. The electricity company supplies and installs it and charges a fee for the meter and testing. SolarLink coordinates the visit."
      ],
      [
        "What is net metering and how does it work in Pakistan?",
        "Net metering lets a solar owner connect to the grid through a two-way meter. Since the NEPRA (Prosumer) Regulations, 2026 came into force on 9 February 2026, new connections use net billing. Imports are billed at the normal tariff. Exports are credited at a separate, lower rate. The two are offset on your bill. Our guide has a worked example."
      ],
      [
        "Who is eligible for net metering in Pakistan?",
        "Anyone with an electricity connection from a distribution company can apply, for a system that meets the rules. The size cannot exceed 100% of the connection's sanctioned load and is capped at 1 MW. The total on one distribution transformer is limited to 80% of its rating (S.R.O. 251(I)/2026, 9 February 2026). Check your sanctioned load on your bill."
      ],
      [
        "How do I apply for net metering in Pakistan?",
        "You apply to your electricity company with the system design and equipment details. The steps are: design and documents, scrutiny by the company, a demand notice and payment, inspection and testing, an agreement, and the meter. SolarLink prepares the application and follows it through. The net metering guide lists the steps and documents."
      ],
      [
        "How do I monitor my solar system's performance?",
        "Most inverters come with a phone app or web portal showing what the panels make, what the house uses and what goes to the grid. Growatt's app, for example, is called ShinePhone. The outlet should set up your account at handover. Compare the yearly total with your expected yield and watch for sudden drops."
      ],
      [
        "What maintenance does a solar system need?",
        "Clean the panels when they are dusty, early in the morning or in the evening, not when the glass is hot. Check the inverter display or app each month and look for new shade. Have the connections and structure checked from time to time. For larger systems, ask about a yearly inspection. SolarLink offers after-installation maintenance and solar panel washing, on monthly and yearly plans."
      ],
      [
        "What does kW or kWp mean?",
        "kW is a rate of power. kWp is the same, measured at the panel's peak rating under standard test conditions (1,000 watts per square metre of sunlight at a cell temperature of 25 degrees Celsius). A 6 kWp array is rated 6 kW under those conditions. kWh is energy: a 6 kWp array in Lahore makes about 24 kWh on an average day."
      ],
      [
        "Is the site survey free?",
        "Yes. SolarLink's site survey is free."
      ],
      [
        "Will I get a written quotation?",
        "Yes. SolarLink gives you a written quotation as a PDF. Check its date, the equipment model numbers and the warranty terms."
      ],
      [
        "How can I pay SolarLink?",
        "By cash, bank transfer, cheque, online transfer or card machine. SolarLink does not offer instalment plans directly."
      ],
      [
        "Are there ongoing costs after solar installation?",
        "Very few. You clean the panels, check the inverter display or app, and sometimes check connections and shade. A battery wears out and needs replacing in time. Your bill also keeps its fixed charges and taxes. Under the February 2026 tariff, fixed charges are billed per kW of sanctioned load per month (NEPRA decision of 11 February 2026), solar or not."
      ],
      [
        "How do I make a warranty claim for my solar system?",
        "Start with the shop that installed the system. Have your invoice, the model and serial numbers, and a photo of the fault code or display. For equipment under the maker's warranty, the claim goes through the supplier's service channel. Keep a record of dates and names, and ask for written confirmation of what was agreed."
      ]
    ]),
    { type: "prose", heading: "Sources", paragraphs: [
      "Net billing: NEPRA (Prosumer) Regulations, 2026, S.R.O. 251(I)/2026, notified 9 February 2026. Check nepra.org.pk for the current rules.",
    ] },
  ],
  related: [{ label: "Solar calculator", href: "/solar-calculator/" }, { label: "Contact us", href: "/contact-us/" }],
};

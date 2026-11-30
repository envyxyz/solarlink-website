# Client fact sheet, 30 Nov 2026: where each item is

Source: the top section of `../growth/Notes/Business Profile.md`. "Status" is the site as found at commit 97e7d58.
"Done" is what this job changes. Page docs stay `confirmed: false` (the page itself still awaits sign-off).

| Item | Status | Where (old value if stale) | Done |
|---|---|---|---|
| Legal entities (sole proprietor, SMC PVT LTD, PVT LTD; SECP and FBR) | missing | `business.legalName` is a placeholder | Add a confirmed registration fact; name all three on About. Not in schema until the trading name is known |
| Established 2023, solar since 2018 | on site | `src/content.ts` (founded, aboutStats), `docs/company.ts`; 2023 not in schema | Add `established` fact and `foundingDate` |
| Contact: Abdul Gaffar, MD, co-founder | missing | `business.contactPerson` is never shown | Add role fact; show on About and in schema |
| Email | on site | `src/content.ts`, About, Contact, Organization schema | none |
| Team 26 to 50 | on site | `src/content.ts` aboutStats, About; not in schema | Add `numberOfEmployees` |
| Hours Mon to Sat 10 to 8, Sunday closed | on site | Lahore outlet fact, Contact | none |
| Islamabad and Sargodha Friday off | on site | Contact prose. Outlet hours facts stay unconfirmed (Sunday open question) | none |
| Home solar 1.2 to 25 kW, on-grid, hybrid, off-grid | on site | `home/services.ts`, `docs/company.ts`, `hubs.ts`, `services.ts` | none |
| Commercial 25 to 100 kW | on site | same files | none |
| Industrial 100 kW to 1 MW | on site | same files | none |
| Tubewells 3.5 to 45 HP | stale | Ranges on site; `services` agricultural-solar entry is `confirmed: false` (website says) | Mark confirmed |
| Net metering where branches operate | on site | `docs/company.ts` | none |
| Products list | stale | On About, hubs, product pages. `home/shop.ts` says "Lithium and lead-acid batteries"; `docs/products.ts` implies the shop sells lead-acid | Fix both lines; add PV inverters to the shop line |
| Inverter brands (13) | stale | Brand belt, About, hubs. Blog Growatt vs Fronus says no statement about stocked brands; Growatt and Fronus pages do not say we sell them | Fix blog; add to brand pages |
| Panel brands (8) | stale | Brand belt, About, hubs. LONGi and Canadian pages do not say we sell them | Add to brand pages |
| Authorised distributor list (12) | stale | About, hubs, products. Blog Growatt vs Fronus says nothing claims authorised status; Fronus page silent | Fix blog; add to Fronus page |
| Awards | stale | About only; not in schema. Growatt page silent on Platinum Partner | Add to Growatt page, blog and schema |
| About 110 MW installed | on site | aboutStats, About | none |
| Payments | on site | About, FAQ, service pages | none |
| Warranty | on site | About, warranty page, hubs. Growatt vs Fronus blog quotes manufacturer documents, not SolarLink terms | Add the sheet terms beside them |
| Free site survey | on site | Home about, About, Contact, FAQ | none |
| Written PDF quotation | on site | same | none |
| AEDB / PSA not registered | on site | No claim anywhere (blog mentions AEDB only as general rules) | none |
| Lahore address and numbers | on site | `src/content.ts` | none |
| Islamabad address and numbers | stale | Second WhatsApp 0323-5551795 only in a source string | Show it on the outlet page |
| Sargodha address and numbers | on site | The sheet leaves "Mobile" blank; the site also lists 0313-7084973 as a phone (confirmed on WhatsApp, 30 Nov) | none, ask |
| Postcodes 54700, 44000, 40100 | stale | Islamabad and Sargodha postcodes `confirmed: false` | Mark confirmed |
| Closed: Rawalpindi shop, separate head office | on site | Not listed as an outlet; Islamabad FAQ says it closed; one project draft names the old listing. "Head office" wording unchanged (open) | none |
| Multan and Gilgit | on site | Not listed (redirects only) | none |
| Socials (6) | on site | `src/content.ts`, footer, schema | none |
| Munawar Center spelling | on site | all files | none |

## Open with the client

- Which legal entity is the trading name.
- Whether Islamabad and Sargodha open on Sunday (their hours stay hidden in production until then).
- Whether Lahore is still called "head office" (wording unchanged).
- Whether Sargodha has a mobile, or 0313-7084973 is WhatsApp only.

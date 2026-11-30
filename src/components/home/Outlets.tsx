import type { CSSProperties } from "react";
import { footer, outlets, outletsSection as section } from "@/content";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { CallLink } from "@/components/quote/CallLink";
import { Chip } from "@/components/ui/Chip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppGlyph } from "@/components/ui/WhatsAppGlyph";
import { show } from "@/lib/facts";
import { mapsHref, outletWhatsApp, telHref } from "@/lib/links";

/**
 * Heading, then one card per shop. The confirmed address always shows; phones, WhatsApp and hours show field by field
 * once confirmed. Same technique as the footer: from lg the three cards sit side by side and share five row tracks
 * (heading, address, phones, hours, actions) through subgrid, so every row lines up whatever a card holds; an absent
 * field leaves an empty cell (lg only). Stacked, an absent field renders nothing, so there are no gaps.
 */
export function Outlets() {
  const reachable = outlets.some((o) => show(o.phones) || show(o.whatsapp));
  return (
    <section id="outlets" className="page-width mb-section flex flex-col gap-12">
      <div data-reveal="">
        <SectionHeading title={section.title} lead={reachable ? section.lead : section.leadWalkIn} />
      </div>
      <ul className="grid gap-4 lg:grid-cols-3 lg:gap-y-0">
        {outlets.map((o, i) => {
          const address = show(o.addressLines);
          const phones = show(o.phones);
          const whatsapp = outletWhatsApp(o.slug, section.whatsappText);
          const hours = show(o.hours);
          return (
            <li key={o.slug} data-reveal="" style={{ "--i": i + 1 } as CSSProperties} className="lg:row-span-5 lg:grid lg:grid-rows-subgrid">
              <Card className="lg:row-span-5 lg:grid lg:grid-rows-subgrid">
                <CardBody className="gap-3 p-5 lg:row-span-5 lg:grid lg:grid-rows-subgrid">
                  <div className="flex flex-wrap content-start items-center gap-x-4 gap-y-2">
                    <h3 className="text-h3">{o.city}</h3>
                    <Chip>{o.role === "head-office" ? footer.headOffice : footer.cityOffice}</Chip>
                  </div>
                  {address ? <p className="text-body text-tone-ink-2">{address.slice(0, -1).join(", ")}</p> : <div className="hidden lg:block" />}
                  {phones ? (
                    <p className="flex flex-col text-body">
                      {phones.map((p) => (
                        <CallLink key={p} href={telHref(p)} outlet={o.slug} place="card-number" className="focus-ring tabular inline-flex min-h-control items-center self-start rounded-pill underline-offset-4 hover:underline focus-visible:underline">
                          {p}
                        </CallLink>
                      ))}
                    </p>
                  ) : (
                    <div className="hidden lg:block" />
                  )}
                  {hours ? <p className="text-small text-tone-ink-2">{hours}</p> : <div className="hidden lg:block" />}
                  <div className="grid grid-cols-4 content-end gap-2 pt-2">
                    {address && (
                      <Button variant="dark" tight className="col-span-4" href={mapsHref(address)} ev={["directions_click", { outlet: o.slug }]}>
                        {section.directions}
                      </Button>
                    )}
                    {phones && (
                      <Button variant="quiet" tight className="col-span-2" href={telHref(phones[0])} ev={["call_click", { outlet: o.slug, place: "card" }]}>
                        {section.call}
                      </Button>
                    )}
                    {whatsapp && (
                      <Button variant="quiet" tight className="col-span-2" href={whatsapp} ev={["whatsapp_click", { outlet: o.slug, place: "card" }]}>
                        <WhatsAppGlyph />
                        <span>
                          {section.message}
                          <span className="sr-only">{section.messageHidden}</span>
                        </span>
                      </Button>
                    )}
                  </div>
                </CardBody>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

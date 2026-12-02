import type { CSSProperties } from "react";
import {
  Activity, BatteryCharging, BookOpen, Brush, Cable, Calculator, CalendarClock, ChartColumn, CircleDot, ClipboardCheck, CloudSun, Cpu,
  DraftingCompass, Droplets, Eye, FileSearch, FileText, Gauge, Handshake, House, IdCard, KeyRound, LifeBuoy, ListChecks, MapPin,
  MessageCircle, PackageCheck, Plug, Power, Receipt, Scale, Send, ShieldCheck, Sun, Target, TriangleAlert, Truck, UtilityPole, Wallet,
  Wrench, Zap, ZapOff, type LucideIcon,
} from "lucide-react";
import { icon } from "@/components/ui/icons";
import { stepIcons } from "@/content/pages/stepIcons";
import type { PageBlock, StepIcon } from "@/content/pages/types";

const ICONS: Record<StepIcon, LucideIcon> = {
  activity: Activity, battery: BatteryCharging, book: BookOpen, brush: Brush, cable: Cable, calculator: Calculator, calendar: CalendarClock,
  chart: ChartColumn, survey: ClipboardCheck, weather: CloudSun, inverter: Cpu, design: DraftingCompass, water: Droplets, eye: Eye,
  review: FileSearch, document: FileText, meter: Gauge, agreement: Handshake, home: House, id: IdCard, handover: KeyRound,
  support: LifeBuoy, checklist: ListChecks, location: MapPin, message: MessageCircle, delivered: PackageCheck, load: Plug, power: Power,
  bill: Receipt, compare: Scale, send: Send, safety: ShieldCheck, panels: Sun, target: Target, warning: TriangleAlert, supply: Truck,
  grid: UtilityPole, payment: Wallet, install: Wrench, electricity: Zap, isolate: ZapOff,
};

/** Past this count a path across would squeeze each stage into a tall column. */
const MAX_ACROSS = 8;

/* Drawn in a stretched box from one node to the next: down from a high node, up from a low one. */
const CURVE = { down: "M0 0C50 0 50 100 100 100", up: "M0 100C50 100 50 0 100 0" };

type Steps = Extract<PageBlock, { type: "steps" }>;

/** The steps block as a roadmap: one path, a node per stage (steps-road in globals.css). `wide` lets it run across. */
export function StepsBlock({ block, wide }: { block: Steps; wide: boolean }) {
  const n = block.items.length;
  return (
    <ol className="steps-road" data-across={wide && n <= MAX_ACROSS ? "" : undefined} style={{ "--n": n } as CSSProperties}>
      {block.items.map((s, i) => {
        const key = s.icon ?? stepIcons[s.title];
        const Icon = key ? ICONS[key] : CircleDot;
        const rise = { "--i": i } as CSSProperties;
        return (
          <li key={s.title} className="road-stage" style={{ "--col": i + 1 } as CSSProperties}>
            <span aria-hidden="true" data-reveal="" style={rise} className="road-node">
              <Icon {...icon} size={24} />
            </span>
            {i < n - 1 && (
              <span aria-hidden="true" className="road-seg">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d={i % 2 ? CURVE.up : CURVE.down} vectorEffect="non-scaling-stroke" />
                </svg>
              </span>
            )}
            <div data-reveal="" style={rise} className="road-text flex flex-col gap-2">
              <h3 className="text-title">{s.title}</h3>
              <p className="text-caption text-tone-ink-2">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

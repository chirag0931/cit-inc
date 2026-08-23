import {
  Factory,
  Cog,
  BadgeCheck,
  ChartColumn,
  ArrowRight,
  HardHat,
  Compass,
  Scissors,
  Snowflake,
  ListChecks,
  PackageCheck,
  Boxes,
  Settings,
  Droplet,
  Wind,
  ChevronRight,
  SearchX,
  Search,
  X,
  Menu,
  MapPin,
  Headset,
  CircleDollarSign,
  Globe,
  type LucideProps,
} from "lucide-react";

const icons = {
  factory: Factory,
  precision_manufacturing: Cog,
  verified: BadgeCheck,
  analytics: ChartColumn,
  arrow_forward: ArrowRight,
  engineering: HardHat,
  architecture: Compass,
  content_cut: Scissors,
  ac_unit: Snowflake,
  rule: ListChecks,
  inventory_2: PackageCheck,
  conveyor_belt: Boxes,
  settings: Settings,
  water_drop: Droplet,
  air: Wind,
  chevron_right: ChevronRight,
  search_off: SearchX,
  search: Search,
  close: X,
  menu: Menu,
  location_on: MapPin,
  support_agent: Headset,
  monetization_on: CircleDollarSign,
  public: Globe,
} as const;

export type IconName = keyof typeof icons;

export default function Icon({
  name,
  ...props
}: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component {...props} />;
}

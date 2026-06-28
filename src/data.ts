import type { INavItems } from "./types/index";
import { LayoutDashboard, LucideBox, TrendingUp} from "lucide-react";

export const navItems: INavItems[] = [
  { id: new Date(), title: "Overview", link: "/", icon: LayoutDashboard },
  {
    id: new Date(),
    title: "Inventory",
    link: "/inventory",
    icon: LucideBox,
  },
  {
    id: new Date(),
    title: "Sales Preformance",
    link: "/sales-performance",
    icon: TrendingUp,
  },
];

import { type ForwardRefExoticComponent } from "react";
import type { LucideProps } from "lucide-react";

export interface INavItems {
  id: Date;
  title: string;
  link: string;
  icon: ForwardRefExoticComponent<LucideProps>;
}

export interface ICartProps {
  title: string;
  amount: number;
  icon: ForwardRefExoticComponent<LucideProps>;
}

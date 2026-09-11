import type { LucideIcon } from "lucide-react";

export type PortfolioProps = {
  isHomePage?: boolean;
};

export type OtherProject = {
  title: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  href?: string;
};

export type Screenshot = {
  src: string;
  label: string;
};

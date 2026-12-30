import { NavItem } from "@/types";

/** Items with `href` open a page; the others scroll to the home section with that id. */
export const navItems: NavItem[] = [
  { id: "home", label: "Início", icon: "home" },
  { id: "projetos", label: "Projetos", icon: "projects" },
  { id: "servicos", label: "Serviços", icon: "services" },
  { id: "sobre", label: "Sobre mim", icon: "about" },
  { id: "experiencia", label: "Formação & Experiência", icon: "experience" },
  { id: "diario-dev", label: "Diário Dev", icon: "diary", href: "/diario-dev" },
];

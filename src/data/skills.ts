import iconAstro from "../assets/icons/astro.svg";
import iconCss from "../assets/icons/css.svg";
import iconHtml from "../assets/icons/html5.svg";
import iconGit from "../assets/icons/git.svg";
import iconJavascript from "../assets/icons/javascript.svg";
import iconReact from "../assets/icons/react.svg";
import iconTailwind from "../assets/icons/tailwindcss.svg";
import iconTypescript from "../assets/icons/typescript.svg";
import iconVite from "../assets/icons/vite.svg";
import iconNextjs from "../assets/icons/nextdotjs.svg";
import iconNodejs from "../assets/icons/nodedotjs.svg";
import iconDocker from "../assets/icons/docker.svg";
import iconNestjs from "../assets/icons/nestjs.svg";
import iconPostgresql from "../assets/icons/postgresql.svg";
import iconLinux from "../assets/icons/linux.svg";
import type { SvgComponent } from "astro/types";

type Skill = {
  name: string;
  icon: SvgComponent;
};

export const skills = {
  Astro: {
    name: "Astro",
    icon: iconAstro,
  },
  CSS: {
    name: "CSS",
    icon: iconCss,
  },
  HTML5: {
    name: "HTML5",
    icon: iconHtml,
  },
  Git: {
    name: "Git",
    icon: iconGit,
  },
  JavaScript: {
    name: "JavaScript",
    icon: iconJavascript,
  },
  React: {
    name: "React",
    icon: iconReact,
  },
  Tailwind: {
    name: "Tailwind CSS",
    icon: iconTailwind,
  },
  TypeScript: {
    name: "TypeScript",
    icon: iconTypescript,
  },
  Vite: {
    name: "Vite",
    icon: iconVite,
  },
  Nextjs: {
    name: "Next.js",
    icon: iconNextjs,
  },
  Nodejs: {
    name: "Node.js",
    icon: iconNodejs,
  },
  Docker: {
    name: "Docker",
    icon: iconDocker,
  },
  NestJS: {
    name: "NestJS",
    icon: iconNestjs,
  },
  PostgreSQL: {
    name: "PostgreSQL",
    icon: iconPostgresql,
  },
  Linux: {
    name: "Linux",
    icon: iconLinux,
  },
} satisfies Record<string, Skill>;

export type SkillId = keyof typeof skills;

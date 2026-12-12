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
  astro: {
    name: "Astro",
    icon: iconAstro,
  },
  css: {
    name: "CSS",
    icon: iconCss,
  },
  html: {
    name: "HTML",
    icon: iconHtml,
  },
  git: {
    name: "Git",
    icon: iconGit,
  },
  javascript: {
    name: "JavaScript",
    icon: iconJavascript,
  },
  react: {
    name: "React",
    icon: iconReact,
  },
  tailwind: {
    name: "Tailwind",
    icon: iconTailwind,
  },
  typescript: {
    name: "TypeScript",
    icon: iconTypescript,
  },
  vite: {
    name: "Vite",
    icon: iconVite,
  },
  nextjs: {
    name: "Next.js",
    icon: iconNextjs,
  },
  nodejs: {
    name: "Node.js",
    icon: iconNodejs,
  },
  docker: {
    name: "Docker",
    icon: iconDocker,
  },
  nestjs: {
    name: "NestJS",
    icon: iconNestjs,
  },
  postgresql: {
    name: "PostgreSQL",
    icon: iconPostgresql,
  },
  linux: {
    name: "Linux",
    icon: iconLinux,
  },
} satisfies Record<string, Skill>;

export type SkillId = keyof typeof skills;

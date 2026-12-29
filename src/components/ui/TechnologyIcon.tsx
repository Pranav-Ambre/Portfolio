import {
  SiJavascript,
  SiPython,
  SiMysql,
  SiLeetcode,
  SiPostgresql,
  SiLinux,
  SiCisco,
  SiGooglegemini,
  SiMarkdown,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
} from "react-icons/si";

import type { IconType } from "react-icons";

const icons: Record<string, IconType> = {
  JavaScript: SiJavascript,
  Python: SiPython,
  SQL: SiMysql,

  "DSA (Java)": SiLeetcode,
  DBMS: SiPostgresql,
  "Operating Systems": SiLinux,
  "Computer Networks": SiCisco,

  "Gemini API": SiGooglegemini,
  "Prompt Engineering": SiMarkdown,

  HTML: SiHtml5,
  CSS: SiCss,
  "React.js": SiReact,
  "Tailwind CSS": SiTailwindcss,

  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "REST APIs": SiFastapi,

  MySQL: SiMysql,
  MongoDB: SiMongodb,

  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  Vercel: SiVercel,
  Render: SiRender,
};

interface TechnologyIconProps {
  name: string;
  className?: string;
}

export default function TechnologyIcon({
  name,
  className,
}: TechnologyIconProps) {
  const Icon = icons[name];

  // Fallback for technologies without an available icon.
  if (!Icon) {
    return (
      <span className={className} aria-label={`${name} icon`} role="img">
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }

  return <Icon className={className} aria-label={`${name} logo`} role="img" />;
}

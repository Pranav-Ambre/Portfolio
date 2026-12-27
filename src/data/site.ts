export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Pranav Ambre",
  email: "pranavambre9579@gmail.com",
  resumeUrl: "/resume.pdf",
  social: [
    { label: "GitHub", href: "https://github.com/Pranav-Ambre" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/pranav-ambre-" },
  ],
} as const;

export const navItems: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Achievements", href: "/achievements" },
  { label: "Contact", href: "/contact" },
];

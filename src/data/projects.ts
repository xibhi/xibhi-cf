export type ProjectItem = {
  name: string;
  description: string;
  category: string;
  git: string;
  url?: string;
};

export const projects: ProjectItem[] = [
  {
    name: "Phake",
    description: "A quieter way to sign up without giving your real details.",
    category: "Browser Extension",
    git: "https://github.com/xibhi/Phake",
  },
];

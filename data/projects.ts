export type Project = {
  name: string;
  url: string;
  blurb: string;
};

export const projects: Project[] = [
  {
    name: "smara",
    url: "https://smara.bitwisedharma.com",
    blurb: "A focused product experiment by Bitwise Dharma.",
  },
  {
    name: "weather",
    url: "https://weather.bitwisedharma.com",
    blurb: "A simple weather experience with a minimal interface.",
  },
  {
    name: "kriya",
    url: "https://kriya.bitwisedharma.com",
    blurb: "A workbench for iterative product and design exploration.",
  },
  {
    name: "bitwisedharma",
    url: "https://bitwisedharma.com",
    blurb: "The studio site and home for broader work.",
  },
  {
    name: "bhashabridge",
    url: "https://bhashabridge.bitwisedharma.com",
    blurb: "A language-bridging concept centered on accessibility.",
  },
];

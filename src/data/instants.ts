export interface Instant {
  id: string;
  title: string;
  image: string;
  caption: string;
  date?: string;
  createdAt: string; // ISO Date String
}


export const INSTANTS: Instant[] = [
  {
    id: "1",
    title: "Where I was?",
    image: "/instants/where-i-was.png",
    caption: "Wrote about my 2026, no filter. It's up in Learnings.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Dossier",
    image: "/instants/dossier.png",
    caption: "Creating a desktop application for managing and organizing files efficiently.",
    createdAt: new Date().toISOString(),
  },
];

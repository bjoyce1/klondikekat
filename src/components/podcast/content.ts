export const pillars = [
  {
    number: "01",
    title: "Music",
    motif: "Frequency / 808",
    copy: "Records, sessions and the stories behind a three-decade Houston catalog.",
  },
  {
    number: "02",
    title: "Wisdom",
    motif: "Mind / Mane",
    copy: "Real lessons on longevity, independence, craft and moving with purpose.",
  },
  {
    number: "03",
    title: "Horsepower",
    motif: "Torque / Legacy",
    copy: "Car culture, performance and the machines that keep the city moving.",
  },
] as const;

export const transmissions = [
  {
    number: "001",
    title: "The doors are opening",
    label: "Series trailer",
    copy: "The first transmission from The Lion’s Den is being tuned now.",
  },
  {
    number: "002",
    title: "Stories behind the records",
    label: "Coming soon",
    copy: "Studio stories, collaborators and the records that shaped the journey.",
  },
  {
    number: "003",
    title: "Built for the long road",
    label: "Coming soon",
    copy: "Independent game, hard-earned perspective and horsepower culture.",
  },
] as const;

/** Who is in the den. Roles are added as they are confirmed. */
export const crew: { name: string; role?: string }[] = [
  { name: "Klondike KAT", role: "Host" },
  { name: "DJ J Chill" },
  { name: "Nikolai Vocals" },
];

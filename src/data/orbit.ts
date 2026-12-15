export type OrbitNodeData = {
  id: string;
  label: string;
  x: number;
  y: number;
  src?: string;
  text?: string;
  imageSize: number;
};

export const orbitView = { width: 532, height: 336 };

export const orbitNodes: OrbitNodeData[] = [
  { id: "prs", label: "PRS for Music", x: 50, y: 50, src: "/orbit/prs.png", imageSize: 40 },
  { id: "gema", label: "GEMA", x: 50, y: 168, src: "/orbit/gema.png", imageSize: 39 },
  { id: "sacem", label: "SACEM", x: 50, y: 286, src: "/orbit/sacem.png", imageSize: 52 },
  { id: "ascap", label: "ASCAP", x: 482, y: 50, src: "/orbit/ascap.png", imageSize: 58 },
  { id: "jasrac", label: "JASRAC", x: 482, y: 168, src: "/orbit/jasrac.png", imageSize: 58 },
  { id: "more", label: "200 or more societies", x: 482, y: 286, text: "200+", imageSize: 0 },
];

export const orbitRails = [
  "M99.1 76.8 L190 126.5",
  "M106 168 L190 168",
  "M99.1 259.2 L190 209.5",
  "M432.9 76.8 L342 126.5",
  "M426 168 L342 168",
  "M432.9 259.2 L342 209.5",
];

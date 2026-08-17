export type Design = {
  slug: string;
  client: string;
  image: string;
  category: string;
};

export const DESIGNS: Design[] = [
  { slug: "khalpan", client: "Khalpan", image: "/designs/khalpan.png", category: "Streamer Logo" },
  { slug: "downside27", client: "downside27", image: "/designs/downside27.png", category: "Streamer Logo" },
  { slug: "tangel", client: "Tangel", image: "/designs/tangel.png", category: "Gaming Logo" },
  { slug: "shadow-saiyan-god", client: "Shadow Saiyan God", image: "/designs/shadow-saiyan-god.png", category: "Gaming Logo" },
  { slug: "takengrimm", client: "TakenGrimm", image: "/designs/takengrimm.png", category: "Streamer Logo" },
  { slug: "arveildir", client: "Arveildir", image: "/designs/arveildir.jpg", category: "Gaming Logo" },
  { slug: "ramzgrim", client: "Ramzgrim", image: "/designs/ramzgrim.png", category: "Streamer Logo" },
  { slug: "xenoraptorbeast", client: "Xenoraptorbeast", image: "/designs/xenoraptorbeast.png", category: "Gaming Logo" },
];

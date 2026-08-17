export type Emote = {
  slug: string;
  client: string;
  image: string;
};

export const EMOTES: Emote[] = [
  { slug: "larka", client: "Larka", image: "/emotes/larka.png" },
  { slug: "micho", client: "Micho", image: "/emotes/micho.png" },
  { slug: "toostiepop", client: "Toostiepop", image: "/emotes/toostiepop.png" },
  { slug: "pitbull-pack", client: "Pitbull Pack", image: "/emotes/pitbull-pack.png" },
  { slug: "pumpkin-pack", client: "Pumpkin Pack", image: "/emotes/pumpkin-pack.webp" },
  { slug: "ghost-pack", client: "Ghost Pack", image: "/emotes/ghost-pack.webp" },
  { slug: "keepingthepeace", client: "Keepingthepeace", image: "/emotes/keepingthepeace.jpg" },
];

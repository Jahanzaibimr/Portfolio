export type Overlay = {
  slug: string;
  client: string;
  media: string;
  type: "image" | "video";
};

export const OVERLAYS: Overlay[] = [
  { slug: "devil-cat", client: "Devil Cat", media: "/overlays/devil-cat.png", type: "image" },
  { slug: "senexium-mystica", client: "Senexium Mystica", media: "/overlays/senexium-mystica.png", type: "image" },
  { slug: "purple-skull-pack", client: "Purple Skull Pack", media: "/overlays/purple-skull-pack.webp", type: "image" },
  { slug: "no-skill", client: "No Skill", media: "/overlays/no-skill.webp", type: "image" },
  { slug: "milo", client: "Milo", media: "/overlays/milo.webp", type: "image" },
  { slug: "animated-pack", client: "Animated Overlay Pack", media: "/overlays/animated-pack.mp4", type: "video" },
  { slug: "twitsted", client: "Twitsted", media: "/overlays/twitsted.mp4", type: "video" },
];

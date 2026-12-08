// Curated, verified, royalty-free photography (Unsplash License — free to use).
// Each entry was checked for actual content before use; none are generic
// "random" stock — see OWNER-REVIEW.md for the authentic-photography gap
// these stand in for until real McCaffery's photography exists.

function unsplash(id: string, w: number) {
  return `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
}

export const images = {
  blueMountainsLookout: {
    src: unsplash("photo-1668250264823-110a6c9a17d6", 1600),
    alt: "The Three Sisters rock formation at Katoomba in the Blue Mountains, NSW",
    credit: "Stephen Tafra",
  },
  gumTreeDirtRoad: {
    src: unsplash("photo-1698659313073-e08a7b67c84a", 1600),
    alt: "A quiet dirt road lined with eucalyptus gum trees",
    credit: "pen_ash",
  },
  treeLinedRoad: {
    src: unsplash("photo-1691117745194-6e25a4fef195", 1600),
    alt: "A paved road winding through lush green trees",
    credit: "Unsplash",
  },
  forestDrivePOV: {
    src: unsplash("photo-1777620659283-58b88ac292de", 1600),
    alt: "Driver's point of view on a winding forest road",
    credit: "Dongsh",
  },
  handsOnWheel: {
    src: unsplash("photo-1449965408869-eaa3f722e40d", 1600),
    alt: "Close-up of hands on the steering wheel while driving at dusk",
    credit: "Unsplash",
  },
} as const;

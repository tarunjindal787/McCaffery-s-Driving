// Curated, verified, royalty-free photography (Unsplash License — free to use).
// Each entry was checked for actual content before use; none are generic
// "random" stock — see OWNER-REVIEW.md for the authentic-photography gap
// these stand in for until real McCaffery's photography exists.

function unsplash(id: string, w: number) {
  return `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
}

export const images = {
  // Supplied directly by the business for the homepage hero — not sourced
  // from Unsplash like the rest of this file, served as a local asset from
  // public/images/ instead of the remote Unsplash CDN.
  licenceDay: {
    src: "/images/licence-day.webp",
    alt: "A smiling new driver leaning out of her car window, holding up her driving licence",
    credit: "Supplied by the business",
  },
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
  joyfulDrive: {
    src: unsplash("photo-1760068670115-6d4e415b0c7a", 1600),
    alt: "A young woman smiling and looking out of her car window on a sunny day",
    credit: "Leonardo Iribe",
  },
  instructorTestPrep: {
    src: unsplash("photo-1630406144797-821be1f35d75", 1600),
    alt: "A driving instructor talks a learner through test-day preparation beside their car",
    credit: "Bas Peperzak",
  },
  countryRoadSunset: {
    src: unsplash("photo-1744235558478-da9b5ed73c7f", 1600),
    alt: "A quiet country road in South Australia under a warm golden sunset sky",
    credit: "Neon Wang",
  },
  lessonInProgress: {
    src: unsplash("photo-1553782097-130fef5d3e27", 1600),
    alt: "Two people inside a car during a daytime drive, seen from behind the driver and passenger seats",
    credit: "Orkun Azap",
  },
  roundaboutAerial: {
    src: unsplash("photo-1752199908720-e5aaa67909e7", 1600),
    alt: "Aerial drone view of a suburban roundabout in Brisbane, Australia, at golden hour, with cars circulating and solar-panelled rooftops nearby",
    credit: "Benny Hassum",
  },
  suburbAerial: {
    src: unsplash("photo-1772326281137-b617cbf77c5f", 1600),
    alt: "Aerial view of a Sydney, NSW suburban neighbourhood with curving streets and houses with solar-panelled roofs",
    credit: "Shanjir H",
  },
  localMarket: {
    src: unsplash("photo-1619109030670-8306b0889666", 1600),
    alt: "A sunny daytime street scene at a Sydney market, with people browsing stalls under market tents",
    credit: "Kate Darmody",
  },
} as const;

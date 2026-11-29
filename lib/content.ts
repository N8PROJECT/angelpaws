export const navigation = [
  ["Home", "/#home"], ["Shop", "/#products"], ["Categories", "/shop#categories"],
  ["Blog", "/blog"], ["About Us", "/#about"],
] as const;

export const money = (minor: number) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD",
}).format(minor / 100);

export const products = [
  { slug: "best-dog-treats", name: "Best Dog Treats", price: 1200, category: "Treats", description: "A crunchy reward for everyday training and walks." },
  { slug: "food-dogs", name: "Food Dogs", price: 2400, category: "Daily food", description: "A dry food concept for everyday meals." },
  { slug: "blue-jelly-joints", name: "Blue Jelly Joints", price: 1800, category: "Soft chews", description: "A soft chew concept for dogs who prefer a softer texture." },
  { slug: "chicken-delights", name: "Chicken Delights", price: 1400, category: "Treats", description: "Chicken-flavored bites for a little reward." },
];

export const articles = [
  { slug: "a-calmer-vet-visit", title: "Preparing for a calmer vet visit", text: "Start by letting your pet explore their carrier at home. Leave it open with a familiar blanket, and give them time to approach it on their own. Ask your clinic what to bring and whether there is a quiet place to wait." },
  { slug: "a-routine-for-a-new-pet", title: "Building a routine for a new pet", text: "Keep meals, rest and play at predictable times while your pet settles in. Set up a quiet place they can retreat to, and let them explore one room at a time." },
];

// data/gallery.ts

export interface GalleryItem {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  priceFrom: number;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    name: "Classic Fondant Birthday Cake",
    category: "Birthday",
    image: "/images/gallery/birthday.png",
    description: "Vibrant tiered celebration cake with bright fondant toppers and lit candles.",
    priceFrom: 2800
  },
  {
    id: "2",
    name: "Artisan Floral Wedding Cake",
    category: "Wedding",
    image: "/images/gallery/wedding.png",
    description: "Elegant 4-tier white wedding cake decorated with handcrafted ivory sugar flowers.",
    priceFrom: 8500
  },
  {
    id: "3",
    name: "Gamer Theme Cake",
    category: "Theme Cake",
    image: "/images/gallery/game-theme.png",
    description: "Wildly creative 2-tier video game themed custom cake with controller elements.",
    priceFrom: 4200
  },
  {
    id: "4",
    name: "Assorted Gourmet Cupcakes",
    category: "Cupcakes & Hampers",
    image: "/images/gallery/cupcakes.png",
    description: "Exquisitely decorated cupcakes with varied frostings and gold sprinkles.",
    priceFrom: 180
  },
  {
    id: "5",
    name: "Brushed Gold Floral Anniversary Cake",
    category: "Anniversary",
    image: "/images/gallery/floral.png",
    description: "Stunning 3-tier anniversary cake with rose and gold leaf details.",
    priceFrom: 5500
  },
  {
    id: "6",
    name: "Luxury Chocolate Truffle Gift Box",
    category: "Other",
    image: "/images/gallery/truffle.png",
    description: "Premium chocolate truffle gift box with handwritten greeting card.",
    priceFrom: 1200
  }
];

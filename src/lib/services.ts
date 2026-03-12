export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
}

export const services: Service[] = [
  {
    id: "classic-cut",
    name: "Classic Haircut",
    description: "Traditional haircut with clippers and scissors. Perfectly styled to your preference.",
    duration: 30,
    price: 25,
  },
  {
    id: "beard-trim",
    name: "Beard Trim",
    description: "Professional beard shaping and trimming with hot towel treatment.",
    duration: 20,
    price: 15,
  },
  {
    id: "hair-beard",
    name: "Hair + Beard Combo",
    description: "Complete package including haircut and beard grooming.",
    duration: 45,
    price: 35,
  },
  {
    id: "kids-cut",
    name: "Kids Cut",
    description: "Gentle and quick haircuts for children under 12.",
    duration: 25,
    price: 18,
  },
  {
    id: "senior-cut",
    name: "Senior Cut",
    description: "Classic styling for gentlemen 60 and older.",
    duration: 30,
    price: 20,
  },
  {
    id: "buzz-cut",
    name: "Buzz Cut",
    description: "Single guard all-over clipper cut. Quick and clean.",
    duration: 15,
    price: 15,
  },
  {
    id: "design-cut",
    name: "Design Cut",
    description: "Custom hair design with fade and patterns.",
    duration: 40,
    price: 40,
  },
  {
    id: "hot-shave",
    name: "Hot Towel Shave",
    description: "Traditional straight razor shave with hot towel and aftershave.",
    duration: 30,
    price: 25,
  },
];

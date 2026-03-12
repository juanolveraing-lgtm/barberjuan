export interface Barber {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

export const barbers: Barber[] = [
  {
    id: "juan",
    name: "Juan",
    specialty: "Owner - Master Barber",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: "carlos",
    name: "Carlos",
    specialty: "Fade Specialist",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: "miguel",
    name: "Miguel",
    specialty: "Beard Expert",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: "pedro",
    name: "Pedro",
    specialty: "Modern Styles",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
  },
];

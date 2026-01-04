export type Cabin = {
  id: string;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  image: string; // путь из /public
  description: string;
};

const CABINS: Cabin[] = [
  {
    id: "001",
    name: "Cabin 001",
    maxCapacity: 2,
    regularPrice: 250,
    discount: 0,
    image: "/about-1.jpg",
    description: "Cozy cabin for two guests with mountain vibes.",
  },
  {
    id: "002",
    name: "Cabin 002",
    maxCapacity: 4,
    regularPrice: 350,
    discount: 25,
    image: "/about-2.jpg",
    description: "Perfect for family отдых. Spacious and calm.",
  },
  {
    id: "003",
    name: "Cabin 003",
    maxCapacity: 6,
    regularPrice: 450,
    discount: 50,
    image: "/bg.png",
    description: "Luxury cabin with the best view and максимальный комфорт.",
  },
];

export async function getCabins(): Promise<Cabin[]> {
  // имитация запроса на сервер (чтобы loading работал)
  await new Promise((r) => setTimeout(r, 300));
  return CABINS;
}

export async function getCabin(id: string): Promise<Cabin | null> {
  await new Promise((r) => setTimeout(r, 200));
  return CABINS.find((c) => c.id === id) ?? null;
}

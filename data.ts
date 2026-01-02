export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  isNew?: boolean;
  category: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Skull Split Hoodie",
    price: 1899,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isNew: true,
    category: "Hoodie",
    description: "Культова модель з розділеним дизайном. Щільна бавовна 400г/м². Оверсайз крій для повної свободи рухів."
  },
  {
    id: 2,
    name: "Rebel Chaos Black",
    price: 1650,
    image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Hoodie",
    description: "Класика вуличного стилю. Глибокий чорний колір, який не випирається. Принт, нанесений методом шовкографії."
  },
  {
    id: 3,
    name: "Urban Ghost Oversize",
    price: 2100,
    image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    isNew: true,
    category: "Hoodie",
    description: "Максимальний оверсайз. Худі, в якому можна сховатися від усього світу. Подвійний капюшон."
  },
  {
    id: 4,
    name: "Night Crawler Zip",
    price: 1950,
    image: "https://images.unsplash.com/photo-1556906781-9a412961d28c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Zip Hoodie",
    description: "Зіп-худі для нічних прогулянок. Металева фурнітура YKK. Зручні кишені та подовжений крій."
  }
];
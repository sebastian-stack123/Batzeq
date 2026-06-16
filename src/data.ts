export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  image: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const MAIN_DISHES: MenuItem[] = [
  {
    name: "Shawarma de Cordero",
    price: "$10.79",
    description: "Sanducho tradicional de Medio Oriente preparado con carne de cordero, vegetales frescos y hummus.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "T-Bone de Cordero",
    price: "$25.00",
    description: "Corte premium acompañado de puré o papas fritas y ensalada fresca.",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80"
  }
];

export const STARTERS: MenuItem[] = [
  {
    name: "Falafel",
    price: "$10.43",
    description: "Croquetas tradicionales de garbanzo acompañadas de tabule, tjina y pan pita.",
    image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Hummus con Pita",
    price: "$5.36",
    description: "Hummus artesanal preparado con limón y tjina.",
    image: "https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=800&q=80"
  }
];

export const PIZZAS_PASTAS: MenuItem[] = [
  {
    name: "Pizza de la Casa",
    price: "$9.41",
    description: "Ragú de carne en reducción de vino tinto y salsa de tomates orgánicos.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80"
  }
];

export const DESSERTS: MenuItem[] = [
  {
    name: "Cheesecake de Cardamomo",
    price: "$4.78",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export const MENU_LINK = "https://tr.ee/YTnIKraCas";
export const WA_LINK = "https://wa.me/593964020853";

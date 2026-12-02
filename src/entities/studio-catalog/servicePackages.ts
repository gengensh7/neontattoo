export type ServicePackage = {
  price: number;
  title: string;
  service: string[];
  photo: { src: string; alt: string; position: string };
};

export const servicePackages: ServicePackage[] = [
  {
    price: 300,
    title: "Тату маленькое",
    photo: {
      src: "/images/portfolio-neon-tattoo-studio-7.webp",
      alt: "Небольшая контурная татуировка на боку",
      position: "62% 65%",
    },
    service: [
      "Небольшие татуировки",
      "Минималистичные эскизы",
      "Надписи и символы",
      "Локальные зоны",
      "Индивидуальный дизайн",
    ],
  },
  {
    price: 1200,
    title: "Тату большое",
    photo: {
      src: "/images/portfolio-neon-tattoo-studio-8.webp",
      alt: "Крупная татуировка рака на плече",
      position: "50% 44%",
    },
    service: [
      "Средние и крупные проекты",
      "Детализированные эскизы",
      "Чёрно-белые и цветные работы",
      "Работа с формой и композицией",
      "Индивидуальный подход",
    ],
  },
  {
    price: 900,
    title: "Перманентный макияж",
    photo: {
      src: "/images/portfolio-neon-tattoo-studio-2.webp",
      alt: "Глаз с перманентной стрелкой крупным планом",
      position: "50% 48%",
    },
    service: [
      "Брови (пудровая техника)",
      "Губы (контур)",
      "Губы (полный закрас)",
      "Межресничная зона",
      "Стрелки",
    ],
  },
  {
    price: 150,
    title: "Пирсинг",
    photo: {
      src: "/images/portfolio-neon-tattoo-studio-3.webp",
      alt: "Пирсинг пупка с голубым камнем",
      position: "50% 56%",
    },
    service: ["Пирсинг ушей", "Пирсинг носа", "Пирсинг бровей", "Пирсинг губ", "Пирсинг пупка"],
  },
];

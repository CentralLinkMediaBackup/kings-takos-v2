export type PackageData = {
  id: string;
  size: string;
  price: string;
  en: { title: string; meats: string; includes: string[]; service: string };
  es: { title: string; meats: string; includes: string[]; service: string };
};

export const packages: PackageData[] = [
  {
    id: "small",
    size: "40–50",
    price: "$900",
    en: {
      title: "The Family Table",
      meats: "Two meats of your choice",
      includes: [
        "Rice & refried beans",
        "1 fresh fruit drink (agua fresca)",
        "Quesadillas",
        "Grilled chili peppers & onions",
        "Limes, chopped onion, cilantro",
        "Green & red salsas",
        "Pineapple for al pastor",
        "Radishes & cucumbers",
        "Cups, plates, forks, napkins",
      ],
      service: "2 hours of live service",
    },
    es: {
      title: "La Mesa Familiar",
      meats: "2 carnes al gusto",
      includes: [
        "Arroz y frijoles refritos",
        "1 agua fresca",
        "Quesadillas",
        "Chiles toreados y cebolla asada",
        "Limones, cebolla picada, cilantro",
        "Salsas verde y roja",
        "Piña para pastor",
        "Rábanos y pepinos",
        "Vasos, platos, tenedores, servilletas",
      ],
      service: "2 horas de servicio en vivo",
    },
  },
  {
    id: "medium",
    size: "60–70",
    price: "$1,200",
    en: {
      title: "The Celebration",
      meats: "Two meats of your choice",
      includes: [
        "Rice & refried/charro beans",
        "2 fresh fruit drinks",
        "Quesadillas",
        "Grilled chili peppers & onions",
        "Limes, chopped onion, cilantro",
        "Green & red salsas",
        "Pineapple for al pastor",
        "Radishes & cucumbers",
        "Cups, plates, forks, napkins",
      ],
      service: "2 hours of live service",
    },
    es: {
      title: "La Celebración",
      meats: "2 carnes al gusto",
      includes: [
        "Arroz y frijoles refritos/charros",
        "2 aguas frescas",
        "Quesadillas",
        "Chiles toreados y cebolla asada",
        "Limones, cebolla picada, cilantro",
        "Salsas verde y roja",
        "Piña para pastor",
        "Rábanos y pepinos",
        "Vasos, platos, tenedores, servilletas",
      ],
      service: "2 horas de servicio en vivo",
    },
  },
  {
    id: "large",
    size: "80–100",
    price: "$2,000",
    en: {
      title: "The Royal Fiesta",
      meats: "Three meats: steak, al pastor, chicken",
      includes: [
        "Rice & refried/charro beans",
        "2 fresh fruit drinks",
        "Quesadillas",
        "Grilled chili peppers & onions",
        "Limes, chopped onion, cilantro",
        "Radishes & cucumbers",
        "Green & red salsas",
        "Pineapple for al pastor",
        "Cups, plates, forks, napkins",
      ],
      service: "2 hours of live service",
    },
    es: {
      title: "La Fiesta Real",
      meats: "3 carnes: bistec, pastor, pollo",
      includes: [
        "Arroz y frijoles refritos/charros",
        "2 aguas frescas",
        "Quesadillas",
        "Chiles toreados y cebolla asada",
        "Limones, cebolla picada, cilantro",
        "Rábanos y pepinos",
        "Salsas verde y roja",
        "Piña para pastor",
        "Vasos, platos, tenedores, servilletas",
      ],
      service: "2 horas de servicio en vivo",
    },
  },
];

export const PHONE = "+12146225023";
export const WHATSAPP = "12146225023";
export const EMAIL = "elkingtakos@gmail.com";

export type Property = {
  id: string;
  name: string;
  location: string;
  price: string;
  type: "Terreno Urbano" | "Terreno Campestre" | "Terreno Rural";
  size: string;
  downPayment: string;
  financing: string;
  tag?: "Exclusivo" | "Últimas unidades" | "En construcción";
  image: string;
  description: string;
};

// Fuente: FINCA RAÍZ — LOTES URBANOS — INMOBILIARIA VALENTIM (brochure oficial).
export const properties: Property[] = [
  {
    id: "las-ramblas-ii",
    name: "Las Ramblas II",
    location: "Melgar, Tolima — Conjunto cerrado",
    price: "Desde $42.000.000",
    type: "Terreno Urbano",
    size: "Desde 72 m²",
    downPayment: "Cuota inicial desde $4.000.000",
    financing: "Financiación hasta 36 meses sin intereses",
    tag: "Exclusivo",
    image: "/images/projects/las-ramblas.jpeg",
    description:
      "Sobre la vía Melgar – Carmen de Apicalá, contiguo al SENA. Urbanismo completo con más de 15 zonas sociales: piscina y aquapark, canchas deportivas, mirador, senderos ecológicos y dog park.",
  },
  {
    id: "attalea-campestre",
    name: "Attalea Campestre",
    location: "Melgar, Tolima — Conjunto cerrado",
    price: "Desde $70.000.000",
    type: "Terreno Campestre",
    size: "Lotes de 300 m² (15 x 20)",
    downPayment: "Cuota inicial desde $7.000.000",
    financing: "Financiación hasta 40 meses sin intereses",
    tag: "Últimas unidades",
    image: "/images/projects/attalea.jpeg",
    description:
      "A 12 minutos del parque principal de Melgar, en entorno natural campestre. Construcción estilo mediterráneo, ideal para su casa de descanso. 95% del proyecto ya vendido.",
  },
  {
    id: "oasis-del-olimpo",
    name: "Parcelación Oasis del Olimpo",
    location: "Carmen de Apicalá, Tolima — Conjunto cerrado",
    price: "Desde $55.000.000",
    type: "Terreno Urbano",
    size: "Lotes de 105 m² (7.5 x 14)",
    downPayment: "Cuota inicial desde $7.000.000",
    financing: "Financiación hasta 24 meses sin intereses",
    tag: "Últimas unidades",
    image: "/images/projects/oasis-urbanizacion.jpeg",
    description:
      "A solo 5 minutos de la iglesia de Carmen de Apicalá. 45% de avance de obra, últimas unidades disponibles con escritura individual y construcción estilo mediterráneo.",
  },
  {
    id: "el-oasis-urbanizacion",
    name: "El Oasis — Urbanización Ecológica",
    location: "Carmen de Apicalá, Tolima — Urbanización abierta",
    price: "Desde $45.000.000",
    type: "Terreno Urbano",
    size: "Lotes de 72 m² (6 x 12)",
    downPayment: "Cuota inicial desde $6.000.000",
    financing: "Financiación hasta 36 meses sin intereses",
    image: "/images/projects/oasis-urbanizacion.jpeg",
    description:
      "A 5 minutos de la iglesia de Carmen de Apicalá. Construcción libre hasta 3 pisos: construya la casa que imagina, a su ritmo y a su gusto.",
  },
  {
    id: "brisas-del-rio",
    name: "Urbanización Brisas del Río",
    location: "Cunday, Tolima — Urbanización abierta",
    price: "Desde $26.000.000",
    type: "Terreno Urbano",
    size: "Lotes de 72 m² (6 x 12)",
    downPayment: "Cuota inicial desde $3.000.000",
    financing: "Financiación hasta 36 meses sin intereses",
    image: "/images/projects/brisas-del-rio.jpeg",
    description:
      "Sobre la vía Cunday – Villa Rica, a 7 minutos del parque principal. La puerta de entrada más accesible a su proyecto de vida en el Tolima.",
  },
  {
    id: "lagos-del-olimpo",
    name: "Lagos del Olimpo — Etapa 4",
    location: "Carmen de Apicalá, Tolima — Conjunto cerrado",
    price: "Desde $45.000.000",
    type: "Terreno Urbano",
    size: "Desde 72 m² (6 x 12)",
    downPayment: "Cuota inicial desde $3.000.000",
    financing: "Financiación hasta 36 meses sin intereses",
    image: "/images/projects/oasis-urbanizacion.jpeg",
    description:
      "Sobre la vía Melgar – Carmen de Apicalá. Se entrega con vías pavimentadas, portería, 5 piscinas, lago social, skate park y polideportivo.",
  },
  {
    id: "fincas-el-paso",
    name: "Fincas Agroturísticas El Paso",
    location: "Carmen de Apicalá, Tolima — Lotes rurales",
    price: "Desde $85.000.000",
    type: "Terreno Rural",
    size: "Desde 1.000 m²",
    downPayment: "Cuota inicial desde $10.000.000",
    financing: "Financiación hasta 24 meses sin intereses",
    tag: "En construcción",
    image: "/images/projects/brisas-del-rio.jpeg",
    description:
      "En la vereda El Paso, a 20 minutos de la iglesia de Carmen de Apicalá. Lotes amplios con lago, ideales para su finca de descanso familiar.",
  },
];

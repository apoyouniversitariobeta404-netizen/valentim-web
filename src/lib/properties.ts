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
  images: string[];
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
};

// Fuente: FINCA RAÍZ — LOTES URBANOS — INMOBILIARIA VALENTIM (brochure oficial)
// + fotos y renders oficiales por proyecto (lote, fachada renderizada, aérea).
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
    images: [
      "/images/projects/las-ramblas-ii/1.png",
      "/images/projects/las-ramblas-ii/2.png",
      "/images/projects/las-ramblas-ii/3.png",
    ],
    description:
      "Sobre la vía Melgar – Carmen de Apicalá, contiguo al SENA. Urbanismo completo con más de 15 zonas sociales: piscina y aquapark, canchas deportivas, mirador, senderos ecológicos y dog park.",
    highlights: [
      "Conjunto cerrado con portería y vías internas pavimentadas",
      "Más de 15 zonas sociales: piscina, aquapark y canchas deportivas",
      "Financiación directa hasta 36 meses sin intereses",
    ],
    specs: [
      { label: "Área del lote", value: "Desde 72 m²" },
      { label: "Tipo de proyecto", value: "Conjunto cerrado" },
      { label: "Vías internas", value: "Pavimentadas" },
      { label: "Servicios públicos", value: "Agua, luz y alcantarillado" },
      { label: "Cuota inicial", value: "Desde $4.000.000" },
      { label: "Financiación", value: "Hasta 36 meses sin intereses" },
      { label: "Zonas sociales", value: "Piscina, aquapark, canchas, mirador, senderos, dog park" },
      { label: "Ubicación", value: "Vía Melgar – Carmen de Apicalá, contiguo al SENA" },
    ],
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
    images: [
      "/images/projects/attalea-campestre/1.png",
      "/images/projects/attalea-campestre/2.png",
      "/images/projects/attalea-campestre/3.png",
    ],
    description:
      "A 12 minutos del parque principal de Melgar, en entorno natural campestre. Construcción estilo mediterráneo, ideal para su casa de descanso. 95% del proyecto ya vendido.",
    highlights: [
      "Vías internas y alumbrado público ya instalados",
      "Servicios públicos completos (agua, luz, alcantarillado)",
      "Financiación directa hasta 40 meses sin intereses",
    ],
    specs: [
      { label: "Área del lote", value: "300 m² (15 x 20)" },
      { label: "Tipo de proyecto", value: "Conjunto cerrado campestre" },
      { label: "Vías internas", value: "Pavimentadas con alumbrado público" },
      { label: "Servicios públicos", value: "Agua, luz y alcantarillado" },
      { label: "Construcción sugerida", value: "Estilo mediterráneo" },
      { label: "Cuota inicial", value: "Desde $7.000.000" },
      { label: "Financiación", value: "Hasta 40 meses sin intereses" },
      { label: "Estado del proyecto", value: "95% vendido" },
      { label: "Ubicación", value: "A 12 min del parque principal de Melgar" },
    ],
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
    images: [
      "/images/projects/oasis-del-olimpo/1.png",
      "/images/projects/oasis-del-olimpo/2.png",
      "/images/projects/oasis-del-olimpo/3.png",
    ],
    description:
      "A solo 5 minutos de la iglesia de Carmen de Apicalá. 45% de avance de obra, últimas unidades disponibles con escritura individual y construcción estilo mediterráneo.",
    highlights: [
      "Piscina / acquapark, cancha sintética y cancha múltiple",
      "Separación desde $1.000.000 · cuota inicial desde $6.000.000",
      "Entrega proyectada: segundo semestre de 2026",
    ],
    specs: [
      { label: "Área del lote", value: "105 m² (7.5 x 14)" },
      { label: "Tipo de proyecto", value: "Conjunto cerrado — Parcelación" },
      { label: "Escrituración", value: "Individual" },
      { label: "Vías internas", value: "Pavimentadas" },
      { label: "Servicios públicos", value: "Agua, luz y alcantarillado" },
      { label: "Separación", value: "Desde $1.000.000" },
      { label: "Cuota inicial", value: "Desde $7.000.000" },
      { label: "Financiación", value: "Hasta 24 meses sin intereses" },
      { label: "Entrega estimada", value: "Segundo semestre de 2026" },
      { label: "Ubicación", value: "A 5 min de la iglesia de Carmen de Apicalá" },
    ],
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
    images: [
      "/images/projects/el-oasis-urbanizacion/1.png",
      "/images/projects/el-oasis-urbanizacion/2.png",
    ],
    description:
      "A 5 minutos de la iglesia de Carmen de Apicalá. Construcción libre hasta 3 pisos: construya la casa que imagina, a su ritmo y a su gusto.",
    highlights: [
      "Construcción libre: diseñe su casa hasta 3 pisos",
      "Urbanización abierta, sin cuotas de administración",
      "Financiación directa hasta 36 meses sin intereses",
    ],
    specs: [
      { label: "Área del lote", value: "72 m² (6 x 12)" },
      { label: "Tipo de proyecto", value: "Urbanización abierta" },
      { label: "Construcción permitida", value: "Libre, hasta 3 pisos" },
      { label: "Cuota inicial", value: "Desde $6.000.000" },
      { label: "Financiación", value: "Hasta 36 meses sin intereses" },
      { label: "Ubicación", value: "A 5 min de la iglesia de Carmen de Apicalá" },
    ],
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
    images: [
      "/images/projects/brisas-del-rio/1.png",
      "/images/projects/brisas-del-rio/2.png",
      "/images/projects/brisas-del-rio/3.png",
    ],
    description:
      "Sobre la vía Cunday – Villa Rica, a 7 minutos del parque principal. La puerta de entrada más accesible a su proyecto de vida en el Tolima.",
    highlights: [
      "Piscina con tobogán, cancha sintética y zona BBQ/picnic",
      "Parque infantil y zona de hamacas",
      "Financiación directa hasta 36 meses sin intereses",
    ],
    specs: [
      { label: "Área del lote", value: "72 m² (6 x 12)" },
      { label: "Tipo de proyecto", value: "Urbanización ecológica abierta" },
      { label: "Cuota inicial", value: "Desde $3.000.000" },
      { label: "Financiación", value: "Hasta 36 meses sin intereses" },
      { label: "Zonas sociales", value: "Piscina/tobogán, cancha sintética, cancha múltiple, BBQ, parque infantil, hamacas" },
      { label: "Ubicación", value: "Vía Cunday – Villa Rica, a 7 min del parque principal" },
    ],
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
    images: [
      "/images/projects/lagos-del-olimpo/1.png",
      "/images/projects/lagos-del-olimpo/2.png",
      "/images/projects/lagos-del-olimpo/3.png",
    ],
    description:
      "Sobre la vía Melgar – Carmen de Apicalá. Se entrega con vías pavimentadas, portería, 5 piscinas, lago social, skate park y polideportivo.",
    highlights: [
      "Portería y seguridad 24/7",
      "Piscina para adultos y niños, salón social y parque infantil",
      "Cuota inicial desde $3.000.000 · 36 meses sin intereses",
    ],
    specs: [
      { label: "Área del lote", value: "Desde 72 m² (6 x 12)" },
      { label: "Tipo de proyecto", value: "Conjunto cerrado" },
      { label: "Vías internas", value: "Pavimentadas" },
      { label: "Seguridad", value: "Portería y seguridad 24/7" },
      { label: "Cuota inicial", value: "Desde $3.000.000" },
      { label: "Financiación", value: "Hasta 36 meses sin intereses" },
      { label: "Zonas sociales", value: "5 piscinas, lago social, skate park, polideportivo, salón social" },
      { label: "Ubicación", value: "Vía Melgar – Carmen de Apicalá" },
    ],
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
    images: [
      "/images/projects/fincas-el-paso/1.png",
      "/images/projects/fincas-el-paso/2.png",
      "/images/projects/fincas-el-paso/3.png",
    ],
    description:
      "En la vereda El Paso, a 20 minutos de la iglesia de Carmen de Apicalá. Lotes amplios con lago, ideales para su finca de descanso familiar.",
    highlights: [
      "Lago social con muelle y zonas de descanso",
      "Piscina, zona de playa y cancha deportiva",
      "Construcción libre · alta proyección de valorización",
    ],
    specs: [
      { label: "Área del lote", value: "Desde 1.000 m²" },
      { label: "Tipo de proyecto", value: "Lotes rurales / fincas agroturísticas" },
      { label: "Construcción permitida", value: "Libre" },
      { label: "Cuota inicial", value: "Desde $10.000.000" },
      { label: "Financiación", value: "Hasta 24 meses sin intereses" },
      { label: "Zonas sociales", value: "Lago social, piscina, zona de playa, cancha deportiva" },
      { label: "Ubicación", value: "Vereda El Paso, a 20 min de la iglesia de Carmen de Apicalá" },
    ],
  },
];

// Contenido del taller. Copiado literal desde el prototipo
// `prototype/design_handoff_karen_silva/design/Karen Silva Sitio.dc.html` (array `tallerAprender`,
// líneas ~1129-1141).
//
// Nota: `tallerVivir` y `tallerTemario` existen en el prototipo pero son código muerto —
// nunca se renderizan en ninguna vista — por lo que no se migran (ver instrucciones de la tarea).

export const tallerAprender: string[] = [
  'Introducción a la radiestesia y energías sutiles',
  'El péndulo como instrumento de trabajo',
  'Respondiendo a las preguntas: cómo, cuándo y por qué de la radiestesia',
  'Cómo elegir, consagrar y sintonizar con tu péndulo',
  'La convención mental',
  'Diagnósticos básicos Sí/No',
  'Mi trabajo personal: autocuidado, conexión y protección al trabajar',
  'Requisitos indispensables para el trabajo',
  'Presencia, ética y responsabilidad en procesos terapéuticos avanzados',
  'Aplicación del péndulo al trabajo terapéutico: cómo potenciar mis sesiones',
  'Conexión con el otro: tipos y formas de relacionarnos',
];

export const talleresRealizados: string[] = [
  'Mi fecha de nacimiento, mi huella álmica',
  'Formación herramientas de sanación egipcias: péndulo Isis y Karnak, Cruz de ankh',
  'Formación péndulo: nivel básico, intermedio y avanzado',
  'Sanación con péndulo',
  'Péndulo evolutivo',
  'Formación sanación angelical',
  'Símbolos de sanación de las Arcangelinas',
  'Pensar distinto, vivir distinto',
  'Taller reserva energética',
];

// Talleres con fecha. La página los reparte entre «Próximos» y «Talleres pasados»
// según `fechaFin` (YYYY-MM-DD, día último del taller, hora de la Ciudad de México):
// al construir, y otra vez en el navegador al cargar. Para anunciar uno nuevo,
// se agrega aquí con su `fechaFin` y no hace falta tocar la página.
export interface Taller {
  titulo: string;
  fechas: string;
  lugar: string;
  descripcion: string;
  fechaFin: string;
  href?: string;
}

export const talleres: Taller[] = [
  {
    titulo: 'El club de los martes',
    fechas: '18 y 25 de agosto, 1 y 8 de septiembre de 2026',
    lugar: 'Online, sólo Chile',
    descripcion: 'Péndulo, meditaciones, arcángeles, conversaciones y experimentos, cada martes.',
    fechaFin: '2026-09-08',
    href: '/club-de-los-martes/',
  },
  {
    titulo: 'Taller de péndulo terapéutico',
    fechas: '5 y 12 de septiembre de 2026',
    lugar: 'Presencial, Col. Nápoles, CDMX',
    descripcion: 'Curso intensivo de radiestesia para apoyar procesos terapéuticos.',
    fechaFin: '2026-09-12',
  },
];

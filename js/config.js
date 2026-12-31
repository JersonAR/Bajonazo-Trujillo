/* Bajonazo · datos que se editan a mano. */
window.BAJONAZO = {
  // Recibe TODOS los pedidos. Por ahora es el de Jerson.
  whatsapp: "51906080756",
  // Cuando el negocio contrate: true = cada pedido va al WhatsApp de su sede.
  usarWhatsappDeSede: false,
  sedes: [
    { id: "paujiles", nombre: "Paujiles", direccion: "Av. Paujiles Mz A lote 19", whatsapp: "51989743028", mapa: "https://www.google.com/maps/search/?api=1&query=-8.1284009,-79.042493" },
    { id: "golf", nombre: "Jardines del Golf", direccion: "Av. Prolongación César Vallejo Mz 8 lote 8", whatsapp: "51997224670", mapa: "https://www.google.com/maps/search/?api=1&query=-8.1334634,-79.0349563" },
    { id: "juan-pablo", nombre: "Juan Pablo II", direccion: "Av. Juan Pablo II 705 y 697", whatsapp: "51946347326", mapa: "https://www.google.com/maps/search/?api=1&query=-8.1186898,-79.0394551" }
  ],
  // Avisos con fecha: se muestran solos entre "desde" y "hasta" (hora de Trujillo).
  avisos: [{ desde: "2026-12-30", hasta: "2026-12-31", texto: "Jueves 31 de diciembre: cerrado en todos los locales." }],
  // Botón "¿Eres el dueño?" y crédito del pie. mostrar: false los oculta.
  vendedor: { nombre: "Jerson", whatsapp: "51906080756", plan: "$35.90 al mes", webUrl: "https://bajonazotrujillo.roxanjer.com/", mostrar: true }
};

// Teléfonos chilenos y enlaces de WhatsApp. Sin dependencias (se prueba con `npm test`, Node puro).

/** Celular chileno -> "+569XXXXXXXX" o null. Acepta 9XXXXXXXX, 569XXXXXXXX, +56 9 XXXX XXXX (igual que el backend). */
export function normalizarTelefono(v: string): string | null {
  let t = v.replace(/[\s().-]/g, "");
  if (t.startsWith("00")) t = t.slice(2);
  t = t.replace(/^\++/, "");
  if (t.length === 11 && t.startsWith("56")) t = t.slice(2);
  return /^9\d{8}$/.test(t) ? `+56${t}` : null;
}

/** "+56912345678" -> "+56 9 1234 5678" (solo para mostrar). */
export function telefonoLegible(t: string): string {
  const m = /^\+56(9)(\d{4})(\d{4})$/.exec(t);
  return m ? `+56 ${m[1]} ${m[2]} ${m[3]}` : t;
}

/** Primer nombre con mayúscula inicial ("carla pérez" -> "Carla"); "" si no hay. */
export function primerNombre(v: string | null | undefined): string {
  const p = (v ?? "").trim().split(/\s+/)[0] ?? "";
  return p ? p.charAt(0).toLocaleUpperCase("es-CL") + p.slice(1) : "";
}

/** Mensaje para el apoderado de un niño con faltas seguidas, ej.:
 *  "Hola Carla, Tomás no ha venido a los últimos 3 entrenamientos, ¿está todo bien?" */
export function mensajeFaltas(d: { tutor?: string | null; nombre: string; faltas?: number | null; nuncaVino?: boolean }): string {
  const tutor = primerNombre(d.tutor);
  const nino = primerNombre(d.nombre) || "tu hijo/a";
  const n = d.faltas ?? null;
  const cuerpo = d.nuncaVino
    ? `${nino} todavía no ha venido a ningún entrenamiento`
    : n === 1
      ? `${nino} no vino al último entrenamiento`
      : n !== null && n > 1
        ? `${nino} no ha venido a los últimos ${n} entrenamientos`
        : `${nino} ha faltado a los últimos entrenamientos`;
  return `Hola${tutor ? ` ${tutor}` : ""}, ${cuerpo}, ¿está todo bien?`;
}

/** Enlace wa.me al celular (chileno) con el texto ya escrito, o null si el número no es un celular chileno. */
export function enlaceWhatsApp(telefono: string | null | undefined, texto: string): string | null {
  const t = normalizarTelefono(telefono ?? "");
  return t ? `https://wa.me/${t.slice(1)}?text=${encodeURIComponent(texto)}` : null;
}

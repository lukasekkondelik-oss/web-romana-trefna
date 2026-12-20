// Romana označuje rezervované nabídky slovem „Rezervováno“ na začátku popisu
// v Urbiu (feed pro ně nemá samostatný stav, vrací stále „Aktivní“).
const RESERVED_PREFIX = /^\s*rezervováno\b[\s.:!–-]*/i;

export function isReserved(property) {
  return property.ourStatus === "active" && RESERVED_PREFIX.test(property.description || "");
}

// Popis bez úvodního slova „Rezervováno“ – stav se zobrazuje štítkem.
export function descriptionWithoutReservedPrefix(property) {
  const description = property.description || "";
  return isReserved(property) ? description.replace(RESERVED_PREFIX, "") : description;
}

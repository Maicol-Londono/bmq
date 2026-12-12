/**
 * Distintivo visual de la marca: BMQ Básica en azul, BMQ+ (Plus) en dorado.
 * Recibe el tipo del formulario ('basica' | 'plus') o la etiqueta que entrega HUB.
 * Sin dato reconocible (pólizas históricas) se usa un color neutro.
 */
export function coverageTextClass(coverage: string | null | undefined): string {
  if (!coverage) return 'text-bmq-ivory';
  if (/\+|plus/i.test(coverage)) return 'text-bmq-gold';
  if (/b[aá]sica/i.test(coverage)) return 'text-bmq-blue';
  return 'text-bmq-ivory';
}

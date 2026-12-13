/**
 * Utilidades para la validación y formateo de RUT chileno.
 */

/**
 * Limpia el RUT de puntos, guiones y espacios.
 */
export const cleanRut = (rut: string): string => {
  return rut.replace(/[^0-9kK]/g, '').toUpperCase();
};

/**
 * Formatea un RUT con puntos y guion (ej: 12345678K -> 12.345.678-K).
 */
export const formatRut = (rut: string): string => {
  const cleaned = cleanRut(rut);
  if (cleaned.length < 2) return cleaned;

  const dv = cleaned.slice(-1);
  const num = cleaned.slice(0, -1);
  
  let formatted = '';
  for (let i = num.length - 1, j = 1; i >= 0; i--, j++) {
    formatted = num[i] + formatted;
    if (j % 3 === 0 && i !== 0) {
      formatted = '.' + formatted;
    }
  }

  return `${formatted}-${dv}`;
};

/**
 * Valida un RUT chileno mediante el algoritmo del Módulo 11.
 */
export const validateRut = (rut: string): boolean => {
  const cleaned = cleanRut(rut);
  if (cleaned.length < 8) return false;

  const dv = cleaned.slice(-1);
  const num = parseInt(cleaned.slice(0, -1));

  let M = 0, S = 1;
  let T = num;
  for (; T; T = Math.floor(T / 10)) {
    S = (S + T % 10 * (9 - M++ % 6)) % 11;
  }
  const expectedDv = S ? (S - 1).toString() : 'K';

  return dv === expectedDv;
};

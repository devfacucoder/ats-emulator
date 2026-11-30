// Diccionario de encabezados habituales en español e inglés
const SECTION_PATTERNS = {
  experiencia: /^(experiencia(\s+laboral|\s+profesional)?|work\s+experience|experience|historial\s+laboral)$/i,
  educacion: /^(educaci[oó]n|formaci[oó]n(\s+acad[eé]mica)?|education|estudios)$/i,
  habilidades: /^(habilidades(\s+t[eé]cnicas)?|tecnolog[ií]as|skills|technical\s+skills|competencias|stack(\s+tecnol[oó]gico)?)$/i,
  proyectos: /^(proyectos(\s+personales|\s+destacados)?|projects|portfolio)$/i,
  idiomas: /^(idiomas|languages)$/i,
  perfil: /^(perfil(\s+profesional)?|resumen|sobre\s+m[ií]|summary|about\s+me)$/i,
};

// Patrones para detectar datos de contacto básicos
const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
const PHONE_REGEX = /(\+?\d{1,3}[\s-]?)?(\(?\d{2,4}\)?[\s-]?)?\d{3,4}[\s-]?\d{4}/;
const LINK_REGEX = /(linkedin\.com\/in\/[^\s]+|github\.com\/[^\s]+|https?:\/\/[^\s]+)/gi;

// Patrón para rangos de fechas (ej: "Ene 2024 - Actualidad", "03/2023 - 08/2024", "2022 - 2025")
const DATE_RANGE_REGEX = /((?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|jan|apr|aug|dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\b20\d{2}\b)\s*(?:-|–|—|a|al|hasta|to)\s*((?:ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|jan|apr|aug|dec)[a-z]*\.?\s*\d{4}|\d{1,2}\/\d{4}|\b20\d{2}\b|actualidad|presente|hoy|current|present)/gi;

export function segmentResume(rawText) {
  // Limpiamos las marcas de página que agregamos en el parser
  const cleanText = rawText.replace(/--- PÁGINA \d+ ---/g, '');
  const lines = cleanText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const sections = {
    encabezado: [], // Todo lo que aparece antes de la primera sección (nombre, contacto)
    perfil: [],
    experiencia: [],
    educacion: [],
    habilidades: [],
    proyectos: [],
    idiomas: [],
  };

  let currentSection = 'encabezado';
  const detectedSectionNames = [];

  for (const line of lines) {
    // Limpiamos posibles dos puntos o símbolos decorativos al evaluar si es título
    const normalizedLine = line.replace(/[:\-•|]/g, '').trim();

    let matchedSection = null;
    // Un encabezado de sección suele ser corto (menos de 40 caracteres)
    if (normalizedLine.length < 40) {
      for (const [sectionKey, regex] of Object.entries(SECTION_PATTERNS)) {
        if (regex.test(normalizedLine)) {
          matchedSection = sectionKey;
          break;
        }
      }
    }

    if (matchedSection) {
      currentSection = matchedSection;
      if (!detectedSectionNames.includes(matchedSection)) {
        detectedSectionNames.push(matchedSection);
      }
    } else {
      sections[currentSection].push(line);
    }
  }

  // Extraer datos de contacto del texto completo
  const emailMatch = cleanText.match(EMAIL_REGEX);
  const phoneMatch = cleanText.match(PHONE_REGEX);
  const linksMatch = cleanText.match(LINK_REGEX) || [];

  // Extraer rangos de fechas principalmente en experiencia (o en todo el CV como respaldo)
  const experienceText = sections.experiencia.join('\n');
  const dateRanges = (experienceText || cleanText).match(DATE_RANGE_REGEX) || [];

  // Alertas de estructura que un ATS suele penalizar
  const warnings = [];
  if (!emailMatch) warnings.push('No se detectó un correo electrónico legible.');
  if (!phoneMatch) warnings.push('No se detectó un número de teléfono.');
  if (sections.experiencia.length === 0 && sections.proyectos.length === 0) {
    warnings.push('No se identificó una sección clara de Experiencia o Proyectos (revisa los títulos de tus bloques).');
  }
  if (sections.habilidades.length === 0) {
    warnings.push('No se detectó una sección explícita de Habilidades o Tecnologías.');
  }
  if (dateRanges.length === 0) {
    warnings.push('No se detectaron rangos de fechas estándar (ej. "Mar 2024 - Actualidad").');
  }

  return {
    sections: {
      encabezado: sections.encabezado.join('\n'),
      perfil: sections.perfil.join('\n'),
      experiencia: sections.experiencia.join('\n'),
      educacion: sections.educacion.join('\n'),
      habilidades: sections.habilidades.join('\n'),
      proyectos: sections.proyectos.join('\n'),
      idiomas: sections.idiomas.join('\n'),
    },
    detectedSections: detectedSectionNames,
    contact: {
      email: emailMatch ? emailMatch[0] : null,
      phone: phoneMatch ? phoneMatch[0] : null,
      links: [...new Set(linksMatch)], // Eliminar duplicados
    },
    dateRanges,
    warnings,
  };
}
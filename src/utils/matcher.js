// Palabras vacías (stopwords) comunes en español e inglés para filtrar ruido
const STOPWORDS = new Set([
  'de', 'la', 'que', 'el', 'en', 'y', 'a', 'los', 'del', 'se', 'las', 'por', 'un', 'para',
  'con', 'no', 'una', 'su', 'al', 'lo', 'como', 'mas', 'pero', 'sus', 'le', 'ya', 'o',
  'este', 'si', 'porque', 'esta', 'entre', 'cuando', 'muy', 'sin', 'sobre', 'tambien',
  'me', 'hasta', 'hay', 'donde', 'quien', 'desde', 'todo', 'nos', 'durante', 'todos',
  'uno', 'les', 'ni', 'contra', 'otros', 'ese', 'eso', 'ante', 'ellos', 'e', 'esto',
  'mi', 'antes', 'algunos', 'que', 'unos', 'yo', 'otro', 'otras', 'otra', 'el', 'tanto',
  'the', 'and', 'to', 'of', 'in', 'for', 'with', 'on', 'as', 'is', 'at', 'by', 'an', 'be',
  'this', 'that', 'are', 'from', 'or', 'have', 'not', 'but', 'what', 'all', 'were', 'we',
  'buscamos', 'requisitos', 'responsabilidades', 'experiencia', 'puesto', 'trabajo', 'empresa',
  'equipo', 'area', 'anos', 'conocimiento', 'conocimientos', 'manejo', 'capacidad', 'habilidades'
]);

// Normaliza texto: minúsculas, sin tildes, sin caracteres privados ni puntuación extra
function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Quita tildes
    .replace(/[\uE000-\uF8FF]/g, ' ') // Quita viñetas rotas de Word/Symbol
    .replace(/[^a-z0-9+#.\s-]/g, ' ') // Conserva caracteres técnicos como C++, C#, Node.js
    .replace(/\s+/g, ' ')
    .trim();
}

// Extrae tokens únicos (unigramas y bigramas) filtrando stopwords
function extractKeywords(text) {
  const clean = normalizeText(text);
  const rawWords = clean.split(' ').filter((w) => w.length > 1 && !STOPWORDS.has(w));

  const unigrams = [...new Set(rawWords)];
  const bigrams = [];

  for (let i = 0; i < rawWords.length - 1; i++) {
    bigrams.push(`${rawWords[i]} ${rawWords[i + 1]}`);
  }

  return {
    unigrams,
    bigrams: [...new Set(bigrams)],
    allTokens: [...new Set([...unigrams, ...bigrams])],
  };
}

// Calcula la distancia de Levenshtein entre dos cadenas
function levenshteinDistance(a, b) {
  const matrix = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,      // Eliminación
        matrix[i][j - 1] + 1,      // Inserción
        matrix[i - 1][j - 1] + cost // Sustitución
      );
    }
  }

  return matrix[a.length][b.length];
}

// Devuelve similitud entre 0 y 1 (1 = idéntico)
function calculateSimilarity(str1, str2) {
  const maxLen = Math.max(str1.length, str2.length);
  if (maxLen === 0) return 1;
  const dist = levenshteinDistance(str1, str2);
  return 1 - dist / maxLen;
}

export function compareCvWithJob(cvText, jobDescriptionText, fuzzyThreshold = 0.82) {
  const cvTokens = extractKeywords(cvText);
  const jdTokens = extractKeywords(jobDescriptionText);

  // Para evitar ruido en la oferta laboral, evaluamos unigramas clave (longitud >= 3)
  // y bigramas que se repiten o son técnicos
  const targetKeywords = jdTokens.unigrams.filter((w) => w.length >= 3);

  const exactMatches = [];
  const fuzzyMatches = [];
  const missingKeywords = [];

  const cvSet = new Set(cvTokens.unigrams);

  for (const jdWord of targetKeywords) {
    // 1. Búsqueda exacta
    if (cvSet.has(jdWord)) {
      exactMatches.push(jdWord);
      continue;
    }

    // 2. Búsqueda difusa (Fuzzy matching)
    let bestMatch = null;
    let highestSim = 0;

    for (const cvWord of cvTokens.unigrams) {
      // Optimización: si la diferencia de longitud es muy grande, saltar cálculo
      if (Math.abs(jdWord.length - cvWord.length) > 3) continue;

      const sim = calculateSimilarity(jdWord, cvWord);
      if (sim >= fuzzyThreshold && sim > highestSim) {
        highestSim = sim;
        bestMatch = cvWord;
      }
    }

    if (bestMatch) {
      fuzzyMatches.push({
        jobTerm: jdWord,
        cvTerm: bestMatch,
        similarity: Math.round(highestSim * 100),
      });
    } else {
      missingKeywords.push(jdWord);
    }
  }

  // Cálculo de puntaje de keywords (exactas valen 1.0, difusas valen 0.7)
  const totalEvaluated = targetKeywords.length || 1;
  const weightedHits = exactMatches.length + fuzzyMatches.length * 0.7;
  const keywordScore = Math.min(100, Math.round((weightedHits / totalEvaluated) * 100));

  return {
    keywordScore,
    totalJobKeywords: targetKeywords.length,
    exactMatches,
    fuzzyMatches,
    missingKeywords,
  };
}
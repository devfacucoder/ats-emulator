import * as pdfjsLib from 'pdfjs-dist';
// Vite resuelve automáticamente la ruta del worker interno
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export async function extractTextFromPdf(file) {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  let fullText = '';

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const textContent = await page.getTextContent();

    // Simulamos la lectura lineal de un parser ATS
    let lastY = null;
    let pageText = '';

    for (const item of textContent.items) {
      if ('str' in item) {
        // item.transform[5] es la coordenada vertical (Y) en el PDF
        const currentY = item.transform[5];

        // Si baja de renglón (umbral > 5 puntos), agregamos salto de línea
        if (lastY !== null && Math.abs(currentY - lastY) > 5) {
          pageText += '\n';
        } else if (pageText.length > 0 && !pageText.endsWith(' ')) {
          pageText += ' ';
        }

        pageText += item.str;
        lastY = currentY;
      }
    }

    fullText += `--- PÁGINA ${pageNum} ---\n${pageText.trim()}\n\n`;
  }

  const trimmed = fullText.trim();
  const textWithoutHeaders = trimmed.replace(/--- PÁGINA \d+ ---/g, '').trim();

  return {
    rawText: trimmed,
    pageCount: pdf.numPages,
    // Si tiene páginas pero casi no hay caracteres, probablemente es una imagen escaneada
    isLikelyScanned: textWithoutHeaders.length < 50,
  };
}
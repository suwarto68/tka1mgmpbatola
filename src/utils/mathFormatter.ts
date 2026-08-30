/**
 * Utility untuk memformat teks matematika standar Indonesia
 * Menghilangkan delimiter $ LaTeX dan mengubah format eksponen (^) serta simbol matematika
 * menjadi penulisan tipografi matematika yang rapi dan benar.
 */
export function formatMathText(text: string | null | undefined): string {
  if (!text) return '';

  return text
    // Hapus simbol pembungkus LaTeX $ atau $$
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    // Ganti LaTeX macros umum
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, ':')
    .replace(/\\pm/g, '±')
    .replace(/\\le(q)?\b/g, '≤')
    .replace(/\\ge(q)?\b/g, '≥')
    .replace(/\\ne(q)?\b/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\parallel/g, '//')
    .replace(/\\angle/g, '∠')
    .replace(/\\triangle/g, '△')
    .replace(/\\cong/g, '≅')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\pi/g, 'π')
    .replace(/\\infty/g, '∞')
    .replace(/\\rightarrow/g, '→')
    .replace(/\\leftarrow/g, '←')
    .replace(/\\circ\\text\{C\}/g, '°C')
    .replace(/\\circ/g, '°')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\sqrt/g, '√')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    // Ganti pecahan LaTeX \frac{a}{b} menjadi (a/b)
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1/$2)')
    // Ganti eksponen berpangkat ^
    .replace(/\^0/g, '⁰')
    .replace(/\^1/g, '¹')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\^4/g, '⁴')
    .replace(/\^5/g, '⁵')
    .replace(/\^6/g, '⁶')
    .replace(/\^7/g, '⁷')
    .replace(/\^8/g, '⁸')
    .replace(/\^9/g, '⁹')
    .replace(/\^n/g, 'ⁿ')
    .replace(/\^x/g, 'ˣ')
    .replace(/\^y/g, 'ʸ')
    .replace(/\^\{\\circ\}/g, '°')
    .replace(/\^\{\\circ\\text\{C\}\}/g, '°C')
    .replace(/\^\{([^}]+)\}/g, '($1)')
    // Format satuan umum m^2, cm^2, m^3, cm^3
    .replace(/m\^2/g, 'm²')
    .replace(/cm\^2/g, 'cm²')
    .replace(/m\^3/g, 'm³')
    .replace(/cm\^3/g, 'cm³')
    .replace(/km\^2/g, 'km²')
    .replace(/dm\^3/g, 'dm³');
}

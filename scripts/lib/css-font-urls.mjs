/** Resolve published font references beside the stylesheet's fonts directory. */
export function normalizeCssFontUrls(css) {
  return css.replace(/url\(\s*(["']?)(?:(?:\.{1,2}\/)*|\/)fonts\/([^)"']+)\1\s*\)/g,
    (_match, quote, file) => `url(${quote}./fonts/${file.trim()}${quote})`);
}

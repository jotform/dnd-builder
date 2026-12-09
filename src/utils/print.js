export const pageSize = ({
  reportLayout,
  reportLayoutHeight,
  reportLayoutWidth,
}) => {
  if (reportLayout === 'A4 Portrait') {
    return 'a4 portrait';
  }
  if (reportLayout === 'A5 Portrait') {
    return '147mm 210mm'; // A5 Portrait quick fix
  }

  const width = Number(reportLayoutWidth);
  const height = Number(reportLayoutHeight);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return 'auto';
  }

  return `${width}px ${height}px`;
};

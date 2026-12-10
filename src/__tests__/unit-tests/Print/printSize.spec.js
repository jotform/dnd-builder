import { pageSize } from '../../../utils/print';

describe('print page size', () => {
  it.each([
    [{
      reportLayout: 'A4 Portrait; } body { background-color: rgb(1, 2, 3) !important; } @page { size: A4 Portrait',
      reportLayoutWidth: '1123',
      reportLayoutHeight: '794',
    }],
    [{
      reportLayout: 'Custom',
      reportLayoutWidth: '1123px; } body { background-color: rgb(1, 2, 3) !important; } @page { size: 1123',
      reportLayoutHeight: '794',
    }],
  ])('keeps report settings from adding rules outside the page stylesheet', settings => {
    const style = document.createElement('style');
    style.innerHTML = `@page { size: ${pageSize(settings)}; margin:0; }`;
    document.head.appendChild(style);

    expect(style.sheet.cssRules).toHaveLength(1);
    expect(window.getComputedStyle(document.body).backgroundColor).not.toBe('rgb(1, 2, 3)');

    style.remove();
  });

  it('preserves supported portrait and custom print dimensions', () => {
    expect(pageSize({ reportLayout: 'A4 Portrait' })).toBe('a4 portrait');
    expect(pageSize({ reportLayout: 'A5 Portrait' })).toBe('147mm 210mm');
    expect(pageSize({ reportLayout: 'Custom', reportLayoutWidth: '1123', reportLayoutHeight: '794' })).toBe('1123px 794px');
  });
});

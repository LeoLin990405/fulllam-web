import type { WorkBook } from 'xlsx';
import type { SpectrumPoint } from '../types/siteData';

type XlsxModule = typeof import('xlsx');

async function loadXlsx(): Promise<XlsxModule> {
  return import('xlsx');
}

const NM_HEADER_PATTERN = /^(nm|wavelength|lambda|波长|wavelength\s*\(nm\))$/i;
const TRANS_HEADER_PATTERN = /^(%t|t%|transmittance|transmission|透过率|透射率|transmittance\s*\(%\))$/i;

function parseNumericCell(cell: unknown): number {
  if (typeof cell === 'number') {
    return Number.isFinite(cell) ? cell : Number.NaN;
  }
  if (typeof cell === 'string') {
    const cleaned = cell.trim().replace(/%$/, '').replace(/,/g, '');
    if (!cleaned) return Number.NaN;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : Number.NaN;
  }
  return Number.NaN;
}

function detectColumns(rows: unknown[][]): {
  nmCol: number;
  transCol: number;
  startRow: number;
} {
  const scanLimit = Math.min(rows.length, 6);
  for (let r = 0; r < scanLimit; r++) {
    const row = rows[r];
    if (!Array.isArray(row)) continue;

    let nmCol = -1;
    let transCol = -1;

    for (let c = 0; c < row.length; c++) {
      const text = String(row[c] ?? '').trim();
      if (!text) continue;
      if (nmCol === -1 && (NM_HEADER_PATTERN.test(text) || /\bnm\b|wavelength|波长/i.test(text))) {
        nmCol = c;
      } else if (
        transCol === -1 &&
        (TRANS_HEADER_PATTERN.test(text) || /%t|transmittance|透过率|透射率/i.test(text))
      ) {
        transCol = c;
      }
    }

    if (nmCol !== -1 && transCol !== -1) {
      return { nmCol, transCol, startRow: r + 1 };
    }
  }

  return { nmCol: 0, transCol: 1, startRow: 0 };
}

function extractPointsFromWorkbook(XLSX: XlsxModule, workbook: WorkBook): SpectrumPoint[] {
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) {
    throw new Error('文件中没有可用的工作表。');
  }

  const worksheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json<unknown[]>(worksheet, { header: 1, defval: '' });
  if (!rows.length) {
    throw new Error('工作表为空，无法解析光谱数据。');
  }

  const { nmCol, transCol, startRow } = detectColumns(rows);
  const points: SpectrumPoint[] = [];

  for (let i = startRow; i < rows.length; i++) {
    const row = rows[i];
    if (!Array.isArray(row)) continue;
    const nm = parseNumericCell(row[nmCol]);
    const transmittance = parseNumericCell(row[transCol]);

    if (Number.isFinite(nm) && Number.isFinite(transmittance)) {
      points.push({ nm, transmittance });
    }
  }

  if (points.length === 0) {
    throw new Error('未在文件中识别到有效的数值型 (nm, %T) 数据行。');
  }

  points.sort((a, b) => a.nm - b.nm);
  return points;
}

export async function parseSpectrumFile(file: File | ArrayBuffer): Promise<SpectrumPoint[]> {
  const XLSX = await loadXlsx();
  let workbook: WorkBook;

  if (file instanceof ArrayBuffer) {
    workbook = XLSX.read(file, { type: 'array' });
  } else {
    const lowerName = file.name.toLowerCase();
    if (lowerName.endsWith('.csv') || file.type === 'text/csv') {
      const text = await file.text();
      workbook = XLSX.read(text, { type: 'string' });
    } else {
      const buffer = await file.arrayBuffer();
      workbook = XLSX.read(buffer, { type: 'array' });
    }
  }

  return extractPointsFromWorkbook(XLSX, workbook);
}

export async function fetchPublicSpectrum(url: string): Promise<SpectrumPoint[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`加载光谱文件失败（HTTP ${response.status}）。`);
  }
  const buffer = await response.arrayBuffer();
  return parseSpectrumFile(buffer);
}

export async function exportSpectrumToXlsx(points: SpectrumPoint[], fileName: string): Promise<void> {
  const XLSX = await loadXlsx();
  const sorted = points.toSorted((a, b) => a.nm - b.nm);
  const sheetData: (string | number)[][] = [
    ['nm', '%T'],
    ...sorted.map((point) => [point.nm, point.transmittance]),
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Spectrum');

  const safeName = fileName.toLowerCase().endsWith('.xlsx') ? fileName : `${fileName}.xlsx`;
  XLSX.writeFile(workbook, safeName);
}

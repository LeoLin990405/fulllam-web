import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import Chart from 'chart.js/auto';
import type { Plugin } from 'chart.js';
import {
  ChevronDown,
  ChevronUp,
  Download,
  FileSpreadsheet,
  ImageDown,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Trash2,
  Upload,
} from 'lucide-react';
import { SectionShell } from '../../components/common/SectionShell';
import { SpectrumBandRibbon } from '../../components/diagrams/SpectrumBandRibbon';
import { useSiteData } from '../../store/SiteDataContext';
import type { SpectrumPoint } from '../../types/siteData';
import {
  exportSpectrumToXlsx,
  fetchPublicSpectrum,
  parseSpectrumFile,
} from '../../utils/excelParser';

const COLOR_SWATCHES = ['#00b4d8', '#8b7cff', '#34d399', '#f59e0b'] as const;

type DataFilterTab = 'uv-transition' | 'all';

const STANDARD_CLEAR_OCA_ANCHORS: readonly SpectrumPoint[] = [
  { nm: 190, transmittance: 18.0 },
  { nm: 220, transmittance: 48.0 },
  { nm: 250, transmittance: 72.0 },
  { nm: 270, transmittance: 82.0 },
  { nm: 280, transmittance: 86.0 },
  { nm: 300, transmittance: 89.5 },
  { nm: 320, transmittance: 92.0 },
  { nm: 340, transmittance: 95.0 },
  { nm: 360, transmittance: 97.2 },
  { nm: 380, transmittance: 98.5 },
  { nm: 400, transmittance: 99.1 },
  { nm: 420, transmittance: 99.2 },
  { nm: 500, transmittance: 99.2 },
  { nm: 600, transmittance: 99.2 },
  { nm: 700, transmittance: 99.2 },
  { nm: 800, transmittance: 99.2 },
  { nm: 1000, transmittance: 99.2 },
];

function interpolateClearOcaAt(nm: number): number {
  const anchors = STANDARD_CLEAR_OCA_ANCHORS;
  if (nm <= anchors[0].nm) return anchors[0].transmittance;
  const last = anchors[anchors.length - 1];
  if (nm >= last.nm) return last.transmittance;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (nm >= a.nm && nm <= b.nm) {
      const ratio = (nm - a.nm) / (b.nm - a.nm);
      return a.transmittance + ratio * (b.transmittance - a.transmittance);
    }
  }
  return last.transmittance;
}

function buildReferenceCurvePoints(minNm: number, maxNm: number): { x: number; y: number }[] {
  const interior = STANDARD_CLEAR_OCA_ANCHORS.filter(
    (pt) => pt.nm > minNm && pt.nm < maxNm
  ).map((pt) => ({ x: pt.nm, y: pt.transmittance }));

  return [
    { x: minNm, y: interpolateClearOcaAt(minNm) },
    ...interior,
    { x: maxNm, y: interpolateClearOcaAt(maxNm) },
  ];
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return `rgba(0, 180, 216, ${alpha})`;
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some((v) => Number.isNaN(v))) {
    return `rgba(0, 180, 216, ${alpha})`;
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function findNearestPoint(
  points: SpectrumPoint[],
  targetNm: number
): SpectrumPoint | null {
  if (!points.length) return null;
  let best = points[0];
  let bestDiff = Math.abs(best.nm - targetNm);
  for (let i = 1; i < points.length; i++) {
    const diff = Math.abs(points[i].nm - targetNm);
    if (diff < bestDiff) {
      best = points[i];
      bestDiff = diff;
    }
  }
  return best;
}

function computeLambda50(sortedPoints: SpectrumPoint[]): number | null {
  for (let i = 0; i < sortedPoints.length - 1; i++) {
    const p1 = sortedPoints[i];
    const p2 = sortedPoints[i + 1];
    if (p2.nm < 300 || p1.nm > 450) continue;

    const d1 = p1.transmittance - 50;
    const d2 = p2.transmittance - 50;
    if (d1 === 0) return p1.nm;
    if ((d1 < 0 && d2 >= 0) || (d1 > 0 && d2 <= 0)) {
      const span = p2.transmittance - p1.transmittance;
      if (span === 0) continue;
      const nm50 = p1.nm + ((50 - p1.transmittance) / span) * (p2.nm - p1.nm);
      if (nm50 >= 300 && nm50 <= 450) {
        return nm50;
      }
    }
  }
  return null;
}

interface EditableNumericCellProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  ariaLabel: string;
  onCommit: (next: number) => void;
}

function EditableNumericCell({
  value,
  min,
  max,
  step = 0.5,
  ariaLabel,
  onCommit,
}: EditableNumericCellProps) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commit = () => {
    const parsed = Number(draft);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    let clamped = parsed;
    if (typeof min === 'number') clamped = Math.max(min, clamped);
    if (typeof max === 'number') clamped = Math.min(max, clamped);
    const rounded = Math.round(clamped * 100) / 100;
    setDraft(String(rounded));
    if (rounded !== value) {
      onCommit(rounded);
    }
  };

  return (
    <input
      type="number"
      step={step}
      min={min}
      max={max}
      aria-label={ariaLabel}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
        if (e.key === 'Enter') {
          e.currentTarget.blur();
        } else if (e.key === 'Escape') {
          setDraft(String(value));
          e.currentTarget.blur();
        }
      }}
      className="w-24 rounded-md border border-white/[0.14] bg-[#111622] px-2 py-1 font-mono text-xs text-[#f4f6f9] tabular-nums transition-colors focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
    />
  );
}

export function SpectrumSection({ id = 'spectrum' }: { id?: string } = {}) {
  const { data, messages, updateData, showToast } = useSiteData();
  const spectrum = data.spectrum;
  const specMsgs = messages.spectrum;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart<'line', { x: number; y: number }[]> | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isReloading, setIsReloading] = useState(false);
  const [showRefCurve, setShowRefCurve] = useState(true);
  const [tableExpanded, setTableExpanded] = useState(true);
  const [filterTab, setFilterTab] = useState<DataFilterTab>('uv-transition');
  const [searchPrefix, setSearchPrefix] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);

  const [newNm, setNewNm] = useState('');
  const [newTransmittance, setNewTransmittance] = useState('');

  const updateSpectrum = (
    updater: (current: typeof spectrum) => typeof spectrum
  ) => {
    updateData((prev) => ({
      ...prev,
      spectrum: updater(prev.spectrum),
    }));
  };

  // Keep an indexed sorted view so edits map back accurately even if duplicate nm exist
  const sortedIndexedPoints = useMemo(() => {
    return spectrum.points
      .map((point, index) => ({ point, index }))
      .toSorted((a, b) => a.point.nm - b.point.nm);
  }, [spectrum.points]);

  const sortedPoints = useMemo(
    () => sortedIndexedPoints.map((entry) => entry.point),
    [sortedIndexedPoints]
  );

  const filteredIndexedPoints = useMemo(() => {
    const min = Math.min(spectrum.minNm, spectrum.maxNm);
    const max = Math.max(spectrum.minNm, spectrum.maxNm);
    return sortedIndexedPoints.filter(
      ({ point }) => point.nm >= min && point.nm <= max
    );
  }, [sortedIndexedPoints, spectrum.minNm, spectrum.maxNm]);

  const filteredPoints = useMemo(
    () => filteredIndexedPoints.map((entry) => entry.point),
    [filteredIndexedPoints]
  );

  // Optical KPI calculations
  const kpis = useMemo(() => {
    const p380 = findNearestPoint(sortedPoints, 380);
    const p400 = findNearestPoint(sortedPoints, 400);

    const visibleBand = sortedPoints.filter(
      (p) => p.nm >= 420 && p.nm <= 780
    );
    const avgVisible =
      visibleBand.length > 0
        ? visibleBand.reduce((acc, p) => acc + p.transmittance, 0) /
          visibleBand.length
        : null;

    const lambda50 = computeLambda50(sortedPoints);

    return {
      uvA380: p380 ? `${p380.transmittance.toFixed(1)}%` : '--',
      uvA380Note: p380 ? `@ ${p380.nm} nm` : '--',
      blue400: p400 ? `${p400.transmittance.toFixed(1)}%` : '--',
      blue400Note: p400 ? `@ ${p400.nm} nm` : '--',
      visibleAvg: avgVisible !== null ? `${avgVisible.toFixed(2)}%` : '--',
      lambda50: lambda50 !== null ? `${lambda50.toFixed(1)} nm` : '--',
      sampleCount: `${filteredPoints.length} / ${spectrum.points.length}`,
    };
  }, [sortedPoints, filteredPoints.length, spectrum.points.length]);

  // Chart.js lifecycle
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    const minNm = Math.min(spectrum.minNm, spectrum.maxNm);
    const maxNm = Math.max(spectrum.minNm, spectrum.maxNm);
    const lineColor = spectrum.lineColor || '#00b4d8';
    const showGuide = spectrum.showUvCutoffGuide;
    const enhancedMsgs = messages.diagrams.spectrumEnhanced;
    const lambda50 = computeLambda50(sortedPoints);
    const refCurveData = showRefCurve
      ? buildReferenceCurvePoints(minNm, maxNm)
      : [];

    const uvCutoffPlugin: Plugin<'line'> = {
      id: 'uvCutoffGuide',
      beforeDraw(chart) {
        const { ctx, width, height } = chart;
        ctx.save();
        ctx.fillStyle = '#0f1520';
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      },
      beforeDatasetsDraw(chart) {
        if (!showGuide) return;
        const { ctx, chartArea, scales } = chart;
        const xScale = scales.x;
        const yScale = scales.y;
        if (!chartArea || !xScale || !yScale) return;

        ctx.save();

        // Shade 280–380 nm UV-Cut region subtly in UV-Violet
        const uvStartNm = Math.max(minNm, 280);
        const uvLeft = Math.max(chartArea.left, xScale.getPixelForValue(uvStartNm));
        const uvRight = Math.min(chartArea.right, xScale.getPixelForValue(380));
        if (uvRight > uvLeft) {
          ctx.fillStyle = 'rgba(109, 94, 246, 0.11)';
          ctx.fillRect(
            uvLeft,
            chartArea.top,
            uvRight - uvLeft,
            chartArea.bottom - chartArea.top
          );
        }

        const markers = [
          { nm: 380, label: specMsgs.uvGuide380Label, color: '#8b7cff' },
          { nm: 400, label: specMsgs.uvGuide400Label, color: '#00b4d8' },
        ];

        markers.forEach((marker) => {
          if (marker.nm < minNm || marker.nm > maxNm) return;
          const xPixel = xScale.getPixelForValue(marker.nm);
          if (xPixel < chartArea.left || xPixel > chartArea.right) return;

          ctx.beginPath();
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = marker.color;
          ctx.moveTo(xPixel, chartArea.top);
          ctx.lineTo(xPixel, chartArea.bottom);
          ctx.stroke();

          ctx.setLineDash([]);
          ctx.font =
            '600 11px "JetBrains Mono", "DM Sans", "Noto Sans SC", "Noto Sans JP", monospace';
          ctx.fillStyle = marker.color;
          ctx.textAlign = marker.nm === 380 ? 'right' : 'left';
          const textX = marker.nm === 380 ? xPixel - 6 : xPixel + 6;
          ctx.fillText(marker.label, textX, chartArea.top + 16);
        });

        // Dashed drop-lines from (lambda50, 50) to X and Y axes
        if (lambda50 !== null && lambda50 >= minNm && lambda50 <= maxNm) {
          const x50 = xScale.getPixelForValue(lambda50);
          const y50 = yScale.getPixelForValue(50);
          if (
            x50 >= chartArea.left &&
            x50 <= chartArea.right &&
            y50 >= chartArea.top &&
            y50 <= chartArea.bottom
          ) {
            ctx.beginPath();
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1.25;
            ctx.strokeStyle = 'rgba(0, 180, 216, 0.72)';
            ctx.moveTo(chartArea.left, y50);
            ctx.lineTo(x50, y50);
            ctx.lineTo(x50, chartArea.bottom);
            ctx.stroke();
          }
        }

        ctx.restore();
      },
      afterDatasetsDraw(chart) {
        if (!showGuide || lambda50 === null || lambda50 < minNm || lambda50 > maxNm) {
          return;
        }
        const { ctx, chartArea, scales } = chart;
        const xScale = scales.x;
        const yScale = scales.y;
        if (!chartArea || !xScale || !yScale) return;

        const x50 = xScale.getPixelForValue(lambda50);
        const y50 = yScale.getPixelForValue(50);
        if (
          x50 < chartArea.left ||
          x50 > chartArea.right ||
          y50 < chartArea.top ||
          y50 > chartArea.bottom
        ) {
          return;
        }

        ctx.save();

        // Glowing plotted circle dot at (lambda50, 50)
        ctx.beginPath();
        ctx.arc(x50, y50, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 180, 216, 0.28)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x50, y50, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = '#00b4d8';
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = '#f4f6f9';
        ctx.stroke();

        // Coordinate callout pill positioned cleanly without clipping
        const labelText = `${enhancedMsgs.lambda50Marker}: ${lambda50.toFixed(1)} nm`;
        ctx.font =
          '600 11px "JetBrains Mono", "DM Sans", "Noto Sans SC", "Noto Sans JP", monospace';
        const textWidth = ctx.measureText(labelText).width;
        const padX = 7;
        const boxW = textWidth + padX * 2;
        const boxH = 21;

        let boxX = x50 + 10;
        if (boxX + boxW > chartArea.right - 6) {
          boxX = x50 - boxW - 10;
        }
        boxX = Math.max(chartArea.left + 6, Math.min(chartArea.right - boxW - 6, boxX));

        let boxY = y50 - boxH - 6;
        boxY = Math.max(chartArea.top + 28, Math.min(chartArea.bottom - boxH - 6, boxY));

        drawRoundedRectPath(ctx, boxX, boxY, boxW, boxH, 5);
        ctx.fillStyle = 'rgba(9, 12, 18, 0.92)';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(0, 180, 216, 0.6)';
        ctx.stroke();

        ctx.fillStyle = '#f4f6f9';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(labelText, boxX + padX, boxY + boxH / 2 + 0.5);

        ctx.restore();
      },
    };

    chartRef.current = new Chart(canvas, {
      type: 'line',
      data: {
        datasets: [
          {
            label: `${spectrum.materialName || specMsgs.materialLabel} (${spectrum.thicknessUm} μm)`,
            data: filteredPoints.map((p) => ({ x: p.nm, y: p.transmittance })),
            borderColor: lineColor,
            backgroundColor: (context) => {
              const { chart } = context;
              const { ctx, chartArea } = chart;
              if (!chartArea) return hexToRgba(lineColor, 0.14);
              const gradient = ctx.createLinearGradient(
                0,
                chartArea.top,
                0,
                chartArea.bottom
              );
              gradient.addColorStop(0, hexToRgba(lineColor, 0.24));
              gradient.addColorStop(1, hexToRgba(lineColor, 0));
              return gradient;
            },
            borderWidth: 2.4,
            fill: true,
            tension: 0.16,
            pointRadius: filteredPoints.length > 140 ? 0 : 3,
            pointHoverRadius: 5,
            pointBackgroundColor: lineColor,
            pointBorderColor: '#0f1520',
            pointBorderWidth: 1.5,
          },
          ...(showRefCurve
            ? [
                {
                  label: enhancedMsgs.refDatasetLabel,
                  data: refCurveData,
                  borderColor: '#64748b',
                  borderDash: [6, 4],
                  borderWidth: 1.6,
                  pointRadius: 0,
                  pointHoverRadius: 4,
                  pointBackgroundColor: '#64748b',
                  fill: false,
                  tension: 0.18,
                },
              ]
            : []),
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 240,
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false,
        },
        plugins: {
          title: {
            display: true,
            text: `${spectrum.chartTitle || specMsgs.chartTitleLabel}  ·  ${spectrum.materialName} (${spectrum.thicknessUm} μm)`,
            color: '#f4f6f9',
            font: {
              size: 15,
              weight: 'bold',
              family:
                '"Space Grotesk", "DM Sans", "Noto Sans SC", "Noto Sans JP", sans-serif',
            },
            padding: { bottom: 16 },
          },
          legend: {
            display: true,
            position: 'top',
            align: 'end',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              color: '#9ba4b5',
              font: { size: 12 },
            },
          },
          tooltip: {
            backgroundColor: 'rgba(9, 12, 18, 0.94)',
            borderColor: 'rgba(255, 255, 255, 0.14)',
            borderWidth: 1,
            titleColor: '#f4f6f9',
            bodyColor: '#9ba4b5',
            padding: 10,
            cornerRadius: 8,
            callbacks: {
              title: (items) => {
                const rawX = items[0]?.parsed?.x;
                return rawX != null ? `${specMsgs.chartTooltipWl}: ${rawX} nm` : '';
              },
              label: (item) => {
                const rawY = item.parsed?.y;
                if (rawY == null) return '';
                const seriesLabel = item.dataset.label || specMsgs.chartTooltipTrans;
                return `${seriesLabel}: ${rawY.toFixed(2)} %T`;
              },
            },
          },
        },
        scales: {
          x: {
            type: 'linear',
            min: minNm,
            max: maxNm,
            title: {
              display: true,
              text: specMsgs.chartXAxis,
              color: '#9ba4b5',
              font: { size: 12, weight: 'bold' },
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.07)',
            },
            ticks: {
              color: '#9ba4b5',
              maxTicksLimit: 12,
            },
          },
          y: {
            min: 0,
            max: 100,
            title: {
              display: true,
              text: specMsgs.chartYAxis,
              color: '#9ba4b5',
              font: { size: 12, weight: 'bold' },
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.07)',
            },
            ticks: {
              color: '#9ba4b5',
              stepSize: 20,
              callback: (value) => `${value}%`,
            },
          },
        },
      },
      plugins: [uvCutoffPlugin],
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [
    filteredPoints,
    sortedPoints,
    showRefCurve,
    spectrum.minNm,
    spectrum.maxNm,
    spectrum.lineColor,
    spectrum.showUvCutoffGuide,
    spectrum.chartTitle,
    spectrum.materialName,
    spectrum.thicknessUm,
    specMsgs,
    messages.diagrams.spectrumEnhanced,
  ]);

  // Visible rows for live data table
  const visibleRows = useMemo(() => {
    const query = searchPrefix.trim();
    if (query) {
      return sortedIndexedPoints.filter(({ point }) =>
        String(point.nm).includes(query)
      );
    }
    if (filterTab === 'uv-transition') {
      return sortedIndexedPoints.filter(
        ({ point }) => point.nm >= 370 && point.nm <= 430
      );
    }
    return filteredIndexedPoints;
  }, [sortedIndexedPoints, filteredIndexedPoints, filterTab, searchPrefix]);

  const displayedRows = useMemo(() => {
    if (showAllRows || visibleRows.length <= 160) return visibleRows;
    return visibleRows.slice(0, 160);
  }, [visibleRows, showAllRows]);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const parsedPoints = await parseSpectrumFile(file);
      updateSpectrum((current) => ({
        ...current,
        sourceFileName: file.name,
        points: parsedPoints,
      }));
      showToast(
        specMsgs.toastImported
          .replace('{file}', file.name)
          .replace('{count}', String(parsedPoints.length))
      );
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : specMsgs.toastInvalidFile
      );
    }
  };

  const handleReloadDefault = async () => {
    setIsReloading(true);
    try {
      const points = await fetchPublicSpectrum(`${import.meta.env.BASE_URL}data/data1.xlsx`);
      updateSpectrum((current) => ({
        ...current,
        sourceFileName: 'data1.xlsx',
        points,
      }));
      showToast(specMsgs.toastReloaded);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : specMsgs.toastInvalidFile
      );
    } finally {
      setIsReloading(false);
    }
  };

  const handleExportXlsx = async () => {
    const baseName = (spectrum.materialName || 'spectrum')
      .trim()
      .replace(/\s+/g, '_');
    await exportSpectrumToXlsx(spectrum.points, `${baseName}.xlsx`);
    showToast(specMsgs.toastExportedXlsx);
  };

  const handleExportPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    const baseName = (spectrum.materialName || 'spectrum')
      .trim()
      .replace(/\s+/g, '_');
    link.href = url;
    link.download = `${baseName}_${spectrum.minNm}-${spectrum.maxNm}nm.png`;
    link.click();
    showToast(specMsgs.toastExportedPng);
  };

  const handlePointUpdate = (
    originalIndex: number,
    field: 'nm' | 'transmittance',
    nextValue: number
  ) => {
    updateSpectrum((current) => {
      const nextPoints = current.points
        .map((pt, idx) => {
          if (idx !== originalIndex) return pt;
          if (field === 'transmittance') {
            const clamped = Math.max(0, Math.min(100, nextValue));
            return { ...pt, transmittance: clamped };
          }
          return { ...pt, nm: nextValue };
        })
        .toSorted((a, b) => a.nm - b.nm);
      return { ...current, points: nextPoints };
    });
  };

  const handleDeletePoint = (originalIndex: number) => {
    updateSpectrum((current) => ({
      ...current,
      points: current.points.filter((_, idx) => idx !== originalIndex),
    }));
  };

  const handleAddPoint = (e: FormEvent) => {
    e.preventDefault();
    const nmVal = Number(newNm);
    const transVal = Number(newTransmittance);
    if (!Number.isFinite(nmVal) || nmVal <= 0 || !Number.isFinite(transVal)) {
      showToast(specMsgs.toastInvalidFile);
      return;
    }
    const clampedTrans = Math.max(0, Math.min(100, transVal));
    updateSpectrum((current) => {
      const nextPoints = [
        ...current.points,
        {
          nm: Math.round(nmVal * 100) / 100,
          transmittance: Math.round(clampedTrans * 100) / 100,
        },
      ].toSorted((a, b) => a.nm - b.nm);
      return { ...current, points: nextPoints };
    });
    setNewNm('');
    setNewTransmittance('');
    showToast(`${nmVal} nm · ${clampedTrans.toFixed(1)} %T`);
  };

  const kpiCards = [
    {
      label: specMsgs.kpiUvA,
      tooltip: specMsgs.kpiTooltips[0],
      value: kpis.uvA380,
      note: kpis.uvA380Note,
      valueClass: 'text-[#8b7cff]',
      colSpanClass: '',
      truncateNote: false,
    },
    {
      label: specMsgs.kpiBlueEdge,
      tooltip: specMsgs.kpiTooltips[1],
      value: kpis.blue400,
      note: kpis.blue400Note,
      valueClass: 'text-[#00b4d8]',
      colSpanClass: '',
      truncateNote: false,
    },
    {
      label: specMsgs.kpiVisibleAvg,
      tooltip: specMsgs.kpiTooltips[2],
      value: kpis.visibleAvg,
      note: '420–780 nm (%T)',
      valueClass: 'text-[#34d399]',
      colSpanClass: '',
      truncateNote: false,
    },
    {
      label: specMsgs.kpiLambda50,
      tooltip: specMsgs.kpiTooltips[3],
      value: kpis.lambda50,
      note: '300–450 nm',
      valueClass: 'text-[#f4f6f9]',
      colSpanClass: '',
      truncateNote: false,
    },
    {
      label: specMsgs.kpiPointsCount,
      tooltip: specMsgs.kpiTooltips[4],
      value: kpis.sampleCount,
      note: spectrum.sourceFileName,
      valueClass: 'text-[#f4f6f9]',
      colSpanClass: 'col-span-2 sm:col-span-1',
      truncateNote: true,
    },
  ];

  return (
    <SectionShell
      id={id}
      surface="obsidian"
      indexLabel="05"
      tag={spectrum.sectionTag}
      title={spectrum.sectionTitle}
      subtitle={spectrum.sectionSubtitle}
      onTagChange={(val) =>
        updateSpectrum((current) => ({ ...current, sectionTag: val }))
      }
      onTitleChange={(val) =>
        updateSpectrum((current) => ({ ...current, sectionTitle: val }))
      }
      onSubtitleChange={(val) =>
        updateSpectrum((current) => ({ ...current, sectionSubtitle: val }))
      }
      className="border-t border-white/[0.08] obsidian-grid-bg"
    >
      <Tooltip.Provider delayDuration={200}>
        {/* Dark Telemetry KPI Bar */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {kpiCards.map((card, idx) => (
            <div
              key={idx}
              className={`${card.colSpanClass} rounded-xl border border-white/[0.09] bg-[#111622] p-4`}
            >
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <button
                    type="button"
                    className="inline-flex cursor-help items-center rounded-sm text-left text-xs font-medium text-[#9ba4b5] underline decoration-white/25 decoration-dotted underline-offset-4 transition-colors hover:text-[#f4f6f9] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                  >
                    {card.label}
                  </button>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    sideOffset={6}
                    className="z-50 max-w-xs rounded-lg border border-white/15 bg-[#111622] px-3 py-2 text-xs leading-relaxed text-[#f4f6f9] shadow-xl"
                  >
                    {card.tooltip}
                    <Tooltip.Arrow className="fill-[#111622]" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
              <p
                className={`mt-1.5 font-mono text-xl font-bold tabular-nums ${card.valueClass}`}
              >
                {card.value}
              </p>
              <p
                className={`mt-0.5 font-mono text-[11px] text-[#9ba4b5]/80 tabular-nums ${
                  card.truncateNote ? 'truncate' : ''
                }`}
              >
                {card.note}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Toolbar & Dark Spectrophotometer Instrument Bench */}
        <div className="overflow-hidden rounded-xl border border-white/[0.09] bg-[#111622]">
          {/* Always-accessible Dark Controls Bar */}
          <div className="space-y-4 border-b border-white/[0.08] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#f4f6f9]">
                <SlidersHorizontal className="h-4 w-4 text-[#00b4d8]" aria-hidden="true" />
                <span>{specMsgs.controlsTitle}</span>
              </div>

              {/* File Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#f4f6f9] px-3 py-1.5 text-xs font-semibold text-[#090c12] transition-colors hover:bg-white"
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{specMsgs.importExcelBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReloadDefault}
                  disabled={isReloading}
                  className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#f4f6f9] transition-colors hover:bg-white/[0.09] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isReloading ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{specMsgs.reloadDefaultBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportXlsx}
                  className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#f4f6f9] transition-colors hover:bg-white/[0.09]"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 text-[#34d399]" aria-hidden="true" />
                  <span>{specMsgs.exportXlsxBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportPng}
                  className="btn-tactile inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#f4f6f9] transition-colors hover:bg-white/[0.09]"
                >
                  <ImageDown className="h-3.5 w-3.5 text-[#00b4d8]" aria-hidden="true" />
                  <span>{specMsgs.exportPngBtn}</span>
                </button>
              </div>
            </div>

            {/* Quick Parameter Inputs */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              <label className="block lg:col-span-2">
                <span className="mb-1 block text-[11px] font-medium text-[#9ba4b5]">
                  {specMsgs.chartTitleLabel}
                </span>
                <input
                  type="text"
                  value={spectrum.chartTitle}
                  onChange={(e) =>
                    updateSpectrum((current) => ({
                      ...current,
                      chartTitle: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-white/[0.14] bg-[#111622] px-3 py-1.5 text-xs text-[#f4f6f9] transition-colors focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-medium text-[#9ba4b5]">
                  {specMsgs.materialLabel}
                </span>
                <input
                  type="text"
                  value={spectrum.materialName}
                  onChange={(e) =>
                    updateSpectrum((current) => ({
                      ...current,
                      materialName: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-white/[0.14] bg-[#111622] px-3 py-1.5 text-xs text-[#f4f6f9] transition-colors focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-medium text-[#9ba4b5]">
                  {specMsgs.thicknessLabel}
                </span>
                <input
                  type="number"
                  min={1}
                  max={2000}
                  value={spectrum.thicknessUm}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    if (Number.isFinite(next) && next > 0) {
                      updateSpectrum((current) => ({
                        ...current,
                        thicknessUm: next,
                      }));
                    }
                  }}
                  className="w-full rounded-lg border border-white/[0.14] bg-[#111622] px-3 py-1.5 font-mono text-xs text-[#f4f6f9] tabular-nums transition-colors focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                />
              </label>

              <div className="lg:col-span-2">
                <span className="mb-1 block text-[11px] font-medium text-[#9ba4b5]">
                  {specMsgs.minNmLabel} / {specMsgs.maxNmLabel}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <input
                    type="number"
                    aria-label={specMsgs.minNmLabel}
                    value={spectrum.minNm}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      if (Number.isFinite(next)) {
                        updateSpectrum((current) => ({ ...current, minNm: next }));
                      }
                    }}
                    className="w-20 rounded-lg border border-white/[0.14] bg-[#111622] px-2.5 py-1.5 font-mono text-xs text-[#f4f6f9] tabular-nums transition-colors focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                  />
                  <span className="text-xs text-[#9ba4b5]">–</span>
                  <input
                    type="number"
                    aria-label={specMsgs.maxNmLabel}
                    value={spectrum.maxNm}
                    onChange={(e) => {
                      const next = Number(e.target.value);
                      if (Number.isFinite(next)) {
                        updateSpectrum((current) => ({ ...current, maxNm: next }));
                      }
                    }}
                    className="w-20 rounded-lg border border-white/[0.14] bg-[#111622] px-2.5 py-1.5 font-mono text-xs text-[#f4f6f9] tabular-nums transition-colors focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateSpectrum((current) => ({
                        ...current,
                        minNm: 280,
                        maxNm: 800,
                      }))
                    }
                    className={`btn-tactile cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      spectrum.minNm === 280 && spectrum.maxNm === 800
                        ? 'bg-[#f4f6f9] text-[#090c12]'
                        : 'border border-white/[0.14] bg-white/[0.04] text-[#9ba4b5] hover:bg-white/[0.09] hover:text-[#f4f6f9]'
                    }`}
                  >
                    {specMsgs.preset280Label}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSpectrum((current) => ({
                        ...current,
                        minNm: 190,
                        maxNm: 800,
                      }))
                    }
                    className={`btn-tactile cursor-pointer rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      spectrum.minNm === 190 && spectrum.maxNm === 800
                        ? 'bg-[#f4f6f9] text-[#090c12]'
                        : 'border border-white/[0.14] bg-white/[0.04] text-[#9ba4b5] hover:bg-white/[0.09] hover:text-[#f4f6f9]'
                    }`}
                  >
                    {specMsgs.preset190Label}
                  </button>
                </div>
              </div>
            </div>

            {/* Swatches & UV Guide Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-[#9ba4b5]">
                  {specMsgs.colorLabel}:
                </span>
                <div className="flex items-center gap-2">
                  {COLOR_SWATCHES.map((hex) => {
                    const active = spectrum.lineColor === hex;
                    return (
                      <button
                        key={hex}
                        type="button"
                        title={hex}
                        aria-label={`${specMsgs.colorLabel} ${hex}`}
                        onClick={() =>
                          updateSpectrum((current) => ({
                            ...current,
                            lineColor: hex,
                          }))
                        }
                        style={{ backgroundColor: hex }}
                        className={`h-6 w-6 cursor-pointer rounded-full transition-opacity ${
                          active
                            ? 'ring-2 ring-[#f4f6f9] ring-offset-2 ring-offset-[#111622]'
                            : 'opacity-80 hover:opacity-100'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#f4f6f9] transition-colors select-none hover:bg-white/[0.09]">
                  <input
                    type="checkbox"
                    checked={showRefCurve}
                    onChange={(e) => setShowRefCurve(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-white/25 bg-[#090c12] accent-[#64748b] focus-visible:ring-[#00b4d8]"
                  />
                  <span>{messages.diagrams.spectrumEnhanced.compareRefToggle}</span>
                </label>

                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/[0.14] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#f4f6f9] transition-colors select-none hover:bg-white/[0.09]">
                  <input
                    type="checkbox"
                    checked={spectrum.showUvCutoffGuide}
                    onChange={(e) =>
                      updateSpectrum((current) => ({
                        ...current,
                        showUvCutoffGuide: e.target.checked,
                      }))
                    }
                    className="h-3.5 w-3.5 rounded border-white/25 bg-[#090c12] accent-[#8b7cff] focus-visible:ring-[#00b4d8]"
                  />
                  <span>{specMsgs.uvGuideToggle}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Dark Instrument Chart.js Canvas */}
          <div className="space-y-3 p-4 sm:p-6">
            <div className="rounded-xl border border-white/[0.1] bg-[#0f1520] p-4 sm:p-6">
              <div className="relative h-[420px] w-full">
                <canvas ref={canvasRef} />
              </div>
            </div>
            <SpectrumBandRibbon
              minNm={Math.min(spectrum.minNm, spectrum.maxNm)}
              maxNm={Math.max(spectrum.minNm, spectrum.maxNm)}
            />
          </div>

          {/* Collapsible Live Data Points Table */}
          <div className="border-t border-white/[0.08] bg-[#090c12]/60">
            <button
              type="button"
              onClick={() => setTableExpanded((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-white/[0.04]"
            >
              <span className="font-display text-sm font-semibold text-[#f4f6f9]">
                {tableExpanded ? specMsgs.tableToggleHide : specMsgs.tableToggleShow}
              </span>
              {tableExpanded ? (
                <ChevronUp className="h-4 w-4 text-[#9ba4b5]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#9ba4b5]" aria-hidden="true" />
              )}
            </button>

            {tableExpanded && (
              <div className="space-y-4 border-t border-white/[0.08] p-4 sm:p-5">
                {/* Filter Presets + Search + Add Point Form */}
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setFilterTab('uv-transition');
                        setSearchPrefix('');
                        setShowAllRows(false);
                      }}
                      className={`btn-tactile cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        filterTab === 'uv-transition' && !searchPrefix.trim()
                          ? 'bg-[#f4f6f9] text-[#090c12]'
                          : 'border border-white/[0.14] bg-white/[0.04] text-[#9ba4b5] hover:bg-white/[0.09] hover:text-[#f4f6f9]'
                      }`}
                    >
                      {specMsgs.tabUvTransition}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFilterTab('all');
                        setSearchPrefix('');
                        setShowAllRows(false);
                      }}
                      className={`btn-tactile cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        filterTab === 'all' && !searchPrefix.trim()
                          ? 'bg-[#f4f6f9] text-[#090c12]'
                          : 'border border-white/[0.14] bg-white/[0.04] text-[#9ba4b5] hover:bg-white/[0.09] hover:text-[#f4f6f9]'
                      }`}
                    >
                      {specMsgs.tabAllPoints} ({filteredPoints.length})
                    </button>

                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9ba4b5]"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        spellCheck={false}
                        aria-label={specMsgs.searchNmPlaceholder.replace(/\.\.\./g, '…')}
                        value={searchPrefix}
                        onChange={(e) => {
                          setSearchPrefix(e.target.value);
                          setShowAllRows(false);
                        }}
                        placeholder={specMsgs.searchNmPlaceholder.replace(/\.\.\./g, '…')}
                        className="w-52 rounded-lg border border-white/[0.14] bg-[#111622] py-1.5 pr-3 pl-8 text-xs text-[#f4f6f9] transition-colors placeholder:text-[#9ba4b5]/60 focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                      />
                    </div>
                  </div>

                  {/* Inline Add Point Form */}
                  <form
                    onSubmit={handleAddPoint}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <input
                      type="number"
                      step="0.5"
                      aria-label={specMsgs.colNm}
                      placeholder={specMsgs.addPointNmPlaceholder}
                      value={newNm}
                      onChange={(e) => setNewNm(e.target.value)}
                      className="w-24 rounded-lg border border-white/[0.14] bg-[#111622] px-2.5 py-1.5 font-mono text-xs text-[#f4f6f9] tabular-nums transition-colors placeholder:text-[#9ba4b5]/60 focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                    />
                    <input
                      type="number"
                      step="0.1"
                      min={0}
                      max={100}
                      aria-label={specMsgs.colTrans}
                      placeholder={specMsgs.addPointTransPlaceholder}
                      value={newTransmittance}
                      onChange={(e) => setNewTransmittance(e.target.value)}
                      className="w-24 rounded-lg border border-white/[0.14] bg-[#111622] px-2.5 py-1.5 font-mono text-xs text-[#f4f6f9] tabular-nums transition-colors placeholder:text-[#9ba4b5]/60 focus:border-[#00b4d8] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                    />
                    <button
                      type="submit"
                      className="btn-tactile inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#f4f6f9] px-3 py-1.5 text-xs font-semibold text-[#090c12] transition-colors hover:bg-white"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{specMsgs.addPointBtn}</span>
                    </button>
                  </form>
                </div>

                {/* Scrollable Data Table */}
                <div className="max-h-72 overflow-y-auto rounded-xl border border-white/[0.09] bg-[#090c12]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="sticky top-0 z-10 border-b border-white/[0.09] bg-[#111622] font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9ba4b5]">
                      <tr>
                        <th className="px-4 py-2.5">{specMsgs.colNm}</th>
                        <th className="px-4 py-2.5">{specMsgs.colTrans}</th>
                        <th className="px-4 py-2.5">%T</th>
                        <th className="w-16 px-4 py-2.5 text-center">{specMsgs.colAction}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {displayedRows.map(({ point, index }) => (
                        <tr
                          key={`${index}-${point.nm}`}
                          className="transition-colors hover:bg-white/[0.03]"
                        >
                          <td className="px-4 py-2">
                            <EditableNumericCell
                              value={point.nm}
                              min={100}
                              max={2000}
                              step={0.5}
                              ariaLabel={`${specMsgs.colNm} #${index + 1}`}
                              onCommit={(next) =>
                                handlePointUpdate(index, 'nm', next)
                              }
                            />
                          </td>
                          <td className="px-4 py-2">
                            <EditableNumericCell
                              value={point.transmittance}
                              min={0}
                              max={100}
                              step={0.1}
                              ariaLabel={`${specMsgs.colTrans} ${point.nm} nm`}
                              onCommit={(next) =>
                                handlePointUpdate(index, 'transmittance', next)
                              }
                            />
                          </td>
                          <td className="px-4 py-2">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/[0.08]">
                                <div
                                  style={{
                                    width: `${Math.max(
                                      0,
                                      Math.min(100, point.transmittance)
                                    )}%`,
                                    backgroundColor:
                                      spectrum.lineColor || '#00b4d8',
                                  }}
                                  className="h-full rounded-full transition-[width] duration-150"
                                />
                              </div>
                              <span className="font-mono text-[11px] text-[#9ba4b5] tabular-nums">
                                {point.transmittance.toFixed(1)}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-2 text-center">
                            <button
                              type="button"
                              onClick={() => handleDeletePoint(index)}
                              title={specMsgs.deletePointTitle}
                              aria-label={`${specMsgs.deletePointTitle} (${point.nm} nm)`}
                              className="inline-flex cursor-pointer rounded p-1 text-[#9ba4b5] transition-colors hover:bg-red-500/15 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {displayedRows.length === 0 && (
                        <tr>
                          <td
                            colSpan={4}
                            className="px-4 py-6 text-center text-xs text-[#9ba4b5]"
                          >
                            —
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {visibleRows.length > 160 && !showAllRows && (
                  <div className="flex items-center justify-between text-xs text-[#9ba4b5]">
                    <span className="font-mono tabular-nums">
                      160 / {visibleRows.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAllRows(true)}
                      className="cursor-pointer font-medium text-[#00b4d8] hover:underline"
                    >
                      {specMsgs.tabAllPoints} ({visibleRows.length})
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-end text-[11px] text-[#9ba4b5]">
                  <button
                    type="button"
                    onClick={handleExportXlsx}
                    className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#9ba4b5] transition-colors hover:text-[#00b4d8]"
                  >
                    <Download className="h-3 w-3" aria-hidden="true" />
                    <span>{specMsgs.exportXlsxBtn}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </Tooltip.Provider>
    </SectionShell>
  );
}

import type { Locale, SiteData, SpectrumPoint } from '../types/siteData';
import type { A2UISurface } from './schema';

export interface A2UIPreset {
  id: string;
  label: string;
  description: string;
  surface: A2UISurface;
}

interface ComputedSpectrumMetrics {
  t380: string;
  t400: string;
  visAvg: string;
  lambda50: string;
  pointCount: number;
}

function findNearestTransmittance(points: SpectrumPoint[], targetNm: number): number | null {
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
  return best.transmittance;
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

function computeSpectrumMetrics(points: SpectrumPoint[]): ComputedSpectrumMetrics {
  const sorted = points.toSorted((a, b) => a.nm - b.nm);
  const t380Val = findNearestTransmittance(sorted, 380);
  const t400Val = findNearestTransmittance(sorted, 400);
  const visPoints = sorted.filter((p) => p.nm >= 420 && p.nm <= 780);
  const visAvgVal =
    visPoints.length > 0
      ? visPoints.reduce((acc, p) => acc + p.transmittance, 0) / visPoints.length
      : null;
  const lambda50Val = computeLambda50(sorted);

  return {
    t380: t380Val !== null ? `${t380Val.toFixed(1)}%` : '—',
    t400: t400Val !== null ? `${t400Val.toFixed(1)}%` : '—',
    visAvg: visAvgVal !== null ? `${visAvgVal.toFixed(2)}%` : '—',
    lambda50: lambda50Val !== null ? `${lambda50Val.toFixed(1)} nm` : '—',
    pointCount: sorted.length,
  };
}

const PRESET_COPY: Record<
  Locale,
  {
    uvPresetLabel: string;
    uvPresetDesc: string;
    uvBadge: string;
    uvHeading: string;
    uvSubtitle: string;
    uv380Label: string;
    uv380Note: string;
    uv400Label: string;
    uv400Note: string;
    uvVisLabel: string;
    uvVisNote: string;
    uvLambdaLabel: string;
    uvLambdaNote: string;
    uvCalloutTitle: string;
    uvCalloutBody: string;
    uvDivider: string;
    uvSpecsTitle: string;
    uvMaterialLabel: string;
    uvThicknessLabel: string;
    uvRangeLabel: string;
    uvSourceLabel: string;
    uvBtnSpectrum: string;
    uvBtnStudio: string;
    gradePresetLabel: string;
    gradePresetDesc: string;
    gradeBadge: string;
    gradeHeading: string;
    gradeSubtitle: string;
    gradeTotalLabel: string;
    gradeUvCountLabel: string;
    gradeConfigLabel: string;
    gradeDivider: string;
    gradeSummaryTitle: string;
    gradeBtnUvFilter: string;
    gradeBtnTech: string;
    globalPresetLabel: string;
    globalPresetDesc: string;
    globalBadge: string;
    globalHeading: string;
    globalSubtitle: string;
    globalStackTitle: string;
    globalCalloutTitle: string;
    globalCalloutBody: string;
    globalBtnLocaleEn: string;
    globalBtnLocaleZh: string;
    globalBtnLocaleJa: string;
    globalBtnSpectrum: string;
  }
> = {
  'zh-CN': {
    uvPresetLabel: 'UV-Cut 光学合规简报',
    uvPresetDesc: '实时绑定 data1.xlsx 实测曲线：380nm / 400nm 阻隔率、420–780nm 均值与 λ50% 拐点',
    uvBadge: '实测光谱合规诊断',
    uvHeading: 'UV-Cut 全贴合光学合规评估',
    uvSubtitle: '以下指标同步自当前光谱工作台实测曲线，可用于工程评审与客户交付简报。',
    uv380Label: '380 nm (UV-A)',
    uv380Note: '深度阻隔紫外老化波段',
    uv400Label: '400 nm (蓝紫边)',
    uv400Note: '400 nm 陡峭截止过渡',
    uvVisLabel: '420–780 nm 均值',
    uvVisNote: '可见光高透过保真区间',
    uvLambdaLabel: 'λ50% 截止拐点',
    uvLambdaNote: '50%T 半高透射波长',
    uvCalloutTitle: 'OLED / 偏光片抗紫外保护结论',
    uvCalloutBody:
      '材料在 380 nm 实现深度紫外阻隔，同时在 420–780 nm 维持高平均透过率，兼顾低黄变风险与车载/户外长期可靠性。',
    uvDivider: '样品工况参数',
    uvSpecsTitle: '当前绑定样品元数据',
    uvMaterialLabel: '样品名称',
    uvThicknessLabel: '实测膜厚',
    uvRangeLabel: '扫描波段',
    uvSourceLabel: '数据源文件',
    uvBtnSpectrum: '跳转光谱实验室',
    uvBtnStudio: '打开光谱数据编辑',
    gradePresetLabel: 'OCA / OCR 选型决策卡',
    gradePresetDesc: '汇总当前产品组合数量、UV-Cut 牌号占比及主流全贴合工艺架构推荐',
    gradeBadge: 'OCA / OCR 选型矩阵',
    gradeHeading: 'OCA / OCR 贴合材料决策矩阵',
    gradeSubtitle: '结合盖板形态、油墨段差与耐候指标，快速筛选合适牌号与工艺路径。',
    gradeTotalLabel: '已收录牌号总数',
    gradeUvCountLabel: 'UV-Cut 抗紫外牌号',
    gradeConfigLabel: '标准叠构方案',
    gradeDivider: '重点牌号摘要',
    gradeSummaryTitle: '代表产品与工艺对比',
    gradeBtnUvFilter: '仅看 UV-Cut 牌号',
    gradeBtnTech: '切换 OCA/OCR 工艺对比',
    globalPresetLabel: '四层光学叠构与耐候总览',
    globalPresetDesc: '展示四层全贴合光学叠构、语言视图切换与光谱实验快捷入口',
    globalBadge: '四层光学叠构摘要',
    globalHeading: '全贴合四层光学叠构总览',
    globalSubtitle: '覆盖盖板玻璃、光学胶层、偏光片与显示面板的典型叠构厚度与材料配置。',
    globalStackTitle: '当前四层叠构明细',
    globalCalloutTitle: '85°C / 85% RH 双85湿热与抗黄变可靠性',
    globalCalloutBody:
      '光学胶层围绕 85°C / 85% RH 双85湿热老化、热冲击与高低温循环验证设计，保持高可见光透过率并抑制黄变（ΔYI < 0.5）。',
    globalBtnLocaleEn: '切换至 English',
    globalBtnLocaleZh: '切换至 简体中文',
    globalBtnLocaleJa: '切换至 日本語',
    globalBtnSpectrum: '查看实测光谱',
  },
  en: {
    uvPresetLabel: 'UV-Cut Compliance Brief',
    uvPresetDesc:
      'Live-bound to data1.xlsx metrics: 380nm, 400nm, 420–780nm visible avg, and λ50% edge',
    uvBadge: 'Measured UV-Cut Diagnostics',
    uvHeading: 'UV-Cut Optical Bonding Compliance Brief',
    uvSubtitle:
      'Metrics below are synthesized from the active spectrophotometer curve for engineering reviews.',
    uv380Label: '380 nm (UV-A)',
    uv380Note: 'Deep UV-A attenuation target',
    uv400Label: '400 nm (Blue-Violet)',
    uv400Note: 'Sharp cutoff transition edge',
    uvVisLabel: '420–780 nm Avg',
    uvVisNote: 'High-clarity visible passband',
    uvLambdaLabel: 'λ50% Cutoff Edge',
    uvLambdaNote: '50% transmittance midpoint',
    uvCalloutTitle: 'Polarizer & OLED Photostability Assessment',
    uvCalloutBody:
      'Strong 380 nm UV rejection paired with high 420–780 nm average transmittance minimizes yellowing and extends outdoor display lifetime.',
    uvDivider: 'Specimen Parameters',
    uvSpecsTitle: 'Active Specimen Metadata',
    uvMaterialLabel: 'Material',
    uvThicknessLabel: 'Film Thickness',
    uvRangeLabel: 'Scan Range',
    uvSourceLabel: 'Source Dataset',
    uvBtnSpectrum: 'Jump to Spectrum Lab',
    uvBtnStudio: 'Open Spectrum Studio',
    gradePresetLabel: 'OCA / OCR Decision Matrix',
    gradePresetDesc:
      'Summarizes active product portfolio counts, UV-Cut grades, and bonding configurations',
    gradeBadge: 'OCA / OCR Selection Matrix',
    gradeHeading: 'OCA vs. OCR Bonding Decision Matrix',
    gradeSubtitle:
      'Evaluate solid film vs. liquid resin tradeoffs across curvature, ink-step filling, and UV protection.',
    gradeTotalLabel: 'Catalog Grades',
    gradeUvCountLabel: 'UV-Cut Grades',
    gradeConfigLabel: 'Bonding Architectures',
    gradeDivider: 'Top Grade Snapshot',
    gradeSummaryTitle: 'Portfolio & Process Snapshot',
    gradeBtnUvFilter: 'Filter UV-Cut Grades',
    gradeBtnTech: 'Inspect OCA / OCR Tech',
    globalPresetLabel: '4-Layer Stack & Reliability Brief',
    globalPresetDesc:
      'Displays the 4-layer optical stack with locale switching and workbench shortcuts',
    globalBadge: '4-Layer Optical Stack Summary',
    globalHeading: 'Full-Lamination Optical Stack Brief',
    globalSubtitle:
      'Reference layer thicknesses and materials across cover lens, optical adhesive, polarizer, and display panel.',
    globalStackTitle: 'Active 4-Layer Optical Stack',
    globalCalloutTitle: '85°C / 85% RH Environmental & Anti-Yellowing Qualification',
    globalCalloutBody:
      'Optical adhesive stacks are qualified under 85°C / 85% RH damp-heat aging and UV exposure to preserve clarity and low yellowing (ΔYI < 0.5).',
    globalBtnLocaleEn: 'Switch to English',
    globalBtnLocaleZh: 'Switch to 中文',
    globalBtnLocaleJa: 'Switch to 日本語',
    globalBtnSpectrum: 'Inspect Spectrum',
  },
  ja: {
    uvPresetLabel: 'UV-Cut 光学適合ブリーフ',
    uvPresetDesc:
      'data1.xlsx 実測値（380nm / 400nm / 420–780nm 平均 / λ50%）とリアルタイム連動',
    uvBadge: '実測スペクトル適合診断',
    uvHeading: 'UV-Cut フルラミネーション光学評価',
    uvSubtitle: '現在の分光ラボ実測カーブから算出した主要光学 KPI を表示しています。',
    uv380Label: '380 nm (UV-A)',
    uv380Note: 'UV-A 帯域の遮蔽性能',
    uv400Label: '400 nm (青紫境界)',
    uv400Note: '400 nm 近傍の急峻カットオフ',
    uvVisLabel: '420–780 nm 平均',
    uvVisNote: '可視光帯域の高透過維持',
    uvLambdaLabel: 'λ50% カットオフ波長',
    uvLambdaNote: '透過率 50% 到達波長',
    uvCalloutTitle: 'OLED・偏光板 UV 保護評価',
    uvCalloutBody:
      '380 nm での高い紫外線遮蔽と 420–780 nm の高透過率を両立し、車載・屋外ディスプレイの長期信頼性に寄与します。',
    uvDivider: '測定サンプル条件',
    uvSpecsTitle: 'サンプルメタデータ',
    uvMaterialLabel: '測定材料',
    uvThicknessLabel: '代表膜厚',
    uvRangeLabel: '表示波長範囲',
    uvSourceLabel: 'データソース',
    uvBtnSpectrum: '分光ラボへ移動',
    uvBtnStudio: 'データスタジオで編集',
    gradePresetLabel: 'OCA / OCR 選定マトリクス',
    gradePresetDesc: '登録グレード数・UV-Cut 対応数・代表貼合構成を一覧表示',
    gradeBadge: 'OCA / OCR 選定マトリクス',
    gradeHeading: 'OCA / OCR 材料選定マトリクス',
    gradeSubtitle: '曲面追従性、段差充填性、UV カット要件から最適グレードを絞り込みます。',
    gradeTotalLabel: '登録グレード数',
    gradeUvCountLabel: 'UV-Cut 対応製品',
    gradeConfigLabel: '貼合アーキテクチャ',
    gradeDivider: '代表グレード概要',
    gradeSummaryTitle: 'ポートフォリオ・プロセス概要',
    gradeBtnUvFilter: 'UV-Cut 製品で絞込',
    gradeBtnTech: 'OCA / OCR 比較を見る',
    globalPresetLabel: '4層光学積層・信頼性サマリー',
    globalPresetDesc: '4層光学積層構成と多言語切替・ラボ操作ボタンを提供',
    globalBadge: '4層光学積層サマリー',
    globalHeading: 'フルラミネーション 4層光学構成',
    globalSubtitle: 'カバーガラス、光学粘着・樹脂層、偏光板、ディスプレイパネルの標準積層構成と材質仕様を一覧できます。',
    globalStackTitle: '現在の 4層光学積層パラメータ',
    globalCalloutTitle: '85°C / 85% RH 耐湿熱・耐黄変信頼性基準',
    globalCalloutBody:
      '高温高湿（85°C / 85% RH）および耐候試験下で高い可視光透過率と低黄変性（ΔYI < 0.5）を維持するよう設計されています。',
    globalBtnLocaleEn: 'English に切替',
    globalBtnLocaleZh: '简体中文 に切替',
    globalBtnLocaleJa: '日本語 に切替',
    globalBtnSpectrum: '分光データを見る',
  },
};

/**
 * Builds 3 live-bound A2UI v1.0 optical engineering surfaces from `SiteData` and `Locale`.
 */
export function buildA2UIPresets(data: SiteData, locale: Locale): A2UIPreset[] {
  const copy = PRESET_COPY[locale] ?? PRESET_COPY.en;
  const metrics = computeSpectrumMetrics(data.spectrum.points);
  const uvGrades = data.products.filter((p) => p.uvCut);

  const uvComplianceSurface: A2UISurface = {
    messageType: 'createSurface',
    version: '1.0',
    surfaceId: 'uv-compliance',
    catalogId: 'fulllam.optical.v1',
    rootId: 'uv-root',
    dataModel: {
      material: data.spectrum.materialName,
      thickness: `${data.spectrum.thicknessUm} μm`,
      scanRange: `${data.spectrum.minNm}–${data.spectrum.maxNm} nm`,
      sourceFile: data.spectrum.sourceFileName,
      metrics: {
        t380: metrics.t380,
        t400: metrics.t400,
        visAvg: metrics.visAvg,
        lambda50: metrics.lambda50,
        pointsCount: metrics.pointCount,
      },
      specsList: [
        { label: copy.uvMaterialLabel, value: data.spectrum.materialName, mono: false },
        { label: copy.uvThicknessLabel, value: `${data.spectrum.thicknessUm} μm`, mono: true },
        { label: copy.uvRangeLabel, value: `${data.spectrum.minNm}–${data.spectrum.maxNm} nm`, mono: true },
        {
          label: copy.uvSourceLabel,
          value: `${data.spectrum.sourceFileName} (${metrics.pointCount} pts)`,
          mono: true,
        },
      ],
    },
    components: [
      {
        id: 'uv-root',
        type: 'Card',
        props: { variant: 'optical' },
        children: ['uv-stack'],
      },
      {
        id: 'uv-stack',
        type: 'Stack',
        props: { direction: 'vertical', gap: 'md' },
        children: [
          'uv-badge',
          'uv-heading',
          'uv-subtitle',
          'uv-kpi-grid',
          'uv-callout',
          'uv-divider',
          'uv-specs-list',
          'uv-actions',
        ],
      },
      {
        id: 'uv-badge',
        type: 'Badge',
        props: { label: copy.uvBadge, tone: 'cyan' },
      },
      {
        id: 'uv-heading',
        type: 'Heading',
        props: { text: copy.uvHeading, level: 3 },
      },
      {
        id: 'uv-subtitle',
        type: 'Text',
        props: { text: copy.uvSubtitle, tone: 'muted', size: 'sm' },
      },
      {
        id: 'uv-kpi-grid',
        type: 'Grid',
        props: { columns: 4, gap: 'sm' },
        children: ['kpi-380', 'kpi-400', 'kpi-vis', 'kpi-lambda50'],
      },
      {
        id: 'kpi-380',
        type: 'MetricTile',
        props: {
          label: copy.uv380Label,
          value: { path: '/metrics/t380' },
          note: copy.uv380Note,
          tone: 'cyan',
        },
      },
      {
        id: 'kpi-400',
        type: 'MetricTile',
        props: {
          label: copy.uv400Label,
          value: { path: '/metrics/t400' },
          note: copy.uv400Note,
          tone: 'blue',
        },
      },
      {
        id: 'kpi-vis',
        type: 'MetricTile',
        props: {
          label: copy.uvVisLabel,
          value: { path: '/metrics/visAvg' },
          note: copy.uvVisNote,
          tone: 'emerald',
        },
      },
      {
        id: 'kpi-lambda50',
        type: 'MetricTile',
        props: {
          label: copy.uvLambdaLabel,
          value: { path: '/metrics/lambda50' },
          note: copy.uvLambdaNote,
          tone: 'slate',
        },
      },
      {
        id: 'uv-callout',
        type: 'Callout',
        props: {
          title: copy.uvCalloutTitle,
          body: copy.uvCalloutBody,
          tone: 'info',
        },
      },
      {
        id: 'uv-divider',
        type: 'Divider',
        props: { label: copy.uvDivider },
      },
      {
        id: 'uv-specs-list',
        type: 'KeyValueList',
        props: { items: { path: '/specsList' } },
      },
      {
        id: 'uv-actions',
        type: 'Stack',
        props: { direction: 'horizontal', gap: 'sm', wrap: true },
        children: ['btn-jump-spectrum', 'btn-open-studio'],
      },
      {
        id: 'btn-jump-spectrum',
        type: 'ActionButton',
        props: {
          label: copy.uvBtnSpectrum,
          actionName: 'jumpToSpectrum',
          variant: 'primary',
          context: { targetSection: 'spectrum' },
        },
      },
      {
        id: 'btn-open-studio',
        type: 'ActionButton',
        props: {
          label: copy.uvBtnStudio,
          actionName: 'openDataStudio',
          variant: 'secondary',
          context: { tab: 'spectrum' },
        },
      },
    ],
  };

  const gradeDecisionSurface: A2UISurface = {
    messageType: 'createSurface',
    version: '1.0',
    surfaceId: 'grade-decision',
    catalogId: 'fulllam.optical.v1',
    rootId: 'grade-root',
    dataModel: {
      totalGrades: data.products.length,
      uvGradesCount: uvGrades.length,
      configsCount: data.bondingConfigs.length,
      gradeItems: data.products.slice(0, 4).map((grade) => ({
        label: `${grade.code} (${grade.adhesiveType})`,
        value: `${grade.thicknessUm} · ${grade.transmittance} · ${grade.uvSpec}`,
        mono: true,
      })),
    },
    components: [
      {
        id: 'grade-root',
        type: 'Card',
        props: { variant: 'elevated' },
        children: ['grade-stack'],
      },
      {
        id: 'grade-stack',
        type: 'Stack',
        props: { direction: 'vertical', gap: 'md' },
        children: [
          'grade-badge',
          'grade-heading',
          'grade-subtitle',
          'grade-metrics',
          'grade-divider',
          'grade-kv',
          'grade-actions',
        ],
      },
      {
        id: 'grade-badge',
        type: 'Badge',
        props: { label: copy.gradeBadge, tone: 'blue' },
      },
      {
        id: 'grade-heading',
        type: 'Heading',
        props: { text: copy.gradeHeading, level: 3 },
      },
      {
        id: 'grade-subtitle',
        type: 'Text',
        props: { text: copy.gradeSubtitle, tone: 'muted', size: 'sm' },
      },
      {
        id: 'grade-metrics',
        type: 'Grid',
        props: { columns: 3, gap: 'sm' },
        children: ['m-total-grades', 'm-uv-grades', 'm-configs'],
      },
      {
        id: 'm-total-grades',
        type: 'MetricTile',
        props: {
          label: copy.gradeTotalLabel,
          value: { path: '/totalGrades' },
          tone: 'blue',
        },
      },
      {
        id: 'm-uv-grades',
        type: 'MetricTile',
        props: {
          label: copy.gradeUvCountLabel,
          value: { path: '/uvGradesCount' },
          tone: 'cyan',
        },
      },
      {
        id: 'm-configs',
        type: 'MetricTile',
        props: {
          label: copy.gradeConfigLabel,
          value: { path: '/configsCount' },
          tone: 'slate',
        },
      },
      {
        id: 'grade-divider',
        type: 'Divider',
        props: { label: copy.gradeDivider },
      },
      {
        id: 'grade-kv',
        type: 'KeyValueList',
        props: { items: { path: '/gradeItems' } },
      },
      {
        id: 'grade-actions',
        type: 'Stack',
        props: { direction: 'horizontal', gap: 'sm', wrap: true },
        children: ['btn-filter-uv', 'btn-switch-tech'],
      },
      {
        id: 'btn-filter-uv',
        type: 'ActionButton',
        props: {
          label: copy.gradeBtnUvFilter,
          actionName: 'filterProductsUvCut',
          variant: 'primary',
          context: { uvOnly: true },
        },
      },
      {
        id: 'btn-switch-tech',
        type: 'ActionButton',
        props: {
          label: copy.gradeBtnTech,
          actionName: 'switchTechTab',
          variant: 'secondary',
          context: { techTab: 'ocr' },
        },
      },
    ],
  };

  const globalBriefSurface: A2UISurface = {
    messageType: 'createSurface',
    version: '1.0',
    surfaceId: 'global-brief',
    catalogId: 'fulllam.optical.v1',
    rootId: 'global-root',
    dataModel: {
      brandName: data.brand.name,
      locale,
      stackItems: data.hero.layers.map((layer) => ({
        label: layer.name,
        value: `${layer.thickness} · ${layer.material}`,
        mono: false,
      })),
    },
    components: [
      {
        id: 'global-root',
        type: 'Card',
        props: { variant: 'optical' },
        children: ['global-stack'],
      },
      {
        id: 'global-stack',
        type: 'Stack',
        props: { direction: 'vertical', gap: 'md' },
        children: [
          'global-badge',
          'global-heading',
          'global-subtitle',
          'global-kv',
          'global-callout',
          'global-actions',
        ],
      },
      {
        id: 'global-badge',
        type: 'Badge',
        props: { label: copy.globalBadge, tone: 'emerald' },
      },
      {
        id: 'global-heading',
        type: 'Heading',
        props: { text: copy.globalHeading, level: 3 },
      },
      {
        id: 'global-subtitle',
        type: 'Text',
        props: { text: copy.globalSubtitle, tone: 'muted', size: 'sm' },
      },
      {
        id: 'global-kv',
        type: 'KeyValueList',
        props: { items: { path: '/stackItems' } },
      },
      {
        id: 'global-callout',
        type: 'Callout',
        props: {
          title: copy.globalCalloutTitle,
          body: copy.globalCalloutBody,
          tone: 'success',
        },
      },
      {
        id: 'global-actions',
        type: 'Stack',
        props: { direction: 'horizontal', gap: 'sm', wrap: true },
        children: ['btn-loc-zh', 'btn-loc-en', 'btn-loc-ja', 'btn-global-spectrum'],
      },
      {
        id: 'btn-loc-zh',
        type: 'ActionButton',
        props: {
          label: copy.globalBtnLocaleZh,
          actionName: 'switchLocale',
          variant: locale === 'zh-CN' ? 'primary' : 'secondary',
          context: { locale: 'zh-CN' },
        },
      },
      {
        id: 'btn-loc-en',
        type: 'ActionButton',
        props: {
          label: copy.globalBtnLocaleEn,
          actionName: 'switchLocale',
          variant: locale === 'en' ? 'primary' : 'secondary',
          context: { locale: 'en' },
        },
      },
      {
        id: 'btn-loc-ja',
        type: 'ActionButton',
        props: {
          label: copy.globalBtnLocaleJa,
          actionName: 'switchLocale',
          variant: locale === 'ja' ? 'primary' : 'secondary',
          context: { locale: 'ja' },
        },
      },
      {
        id: 'btn-global-spectrum',
        type: 'ActionButton',
        props: {
          label: copy.globalBtnSpectrum,
          actionName: 'jumpToSpectrum',
          variant: 'ghost',
          context: { targetSection: 'spectrum' },
        },
      },
    ],
  };

  return [
    {
      id: 'uv-compliance',
      label: copy.uvPresetLabel,
      description: copy.uvPresetDesc,
      surface: uvComplianceSurface,
    },
    {
      id: 'grade-decision',
      label: copy.gradePresetLabel,
      description: copy.gradePresetDesc,
      surface: gradeDecisionSurface,
    },
    {
      id: 'global-brief',
      label: copy.globalPresetLabel,
      description: copy.globalPresetDesc,
      surface: globalBriefSurface,
    },
  ];
}

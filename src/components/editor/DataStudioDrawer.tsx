import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type ReactNode,
} from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  Database,
  Download,
  FileSpreadsheet,
  Globe,
  Image as ImageIcon,
  Layers,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Settings,
  Sliders,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGE_CATALOG, IMAGE_PRESETS } from '../../data/imageCatalog';
import { LOCALE_OPTIONS, type UiMessages } from '../../i18n/uiMessages';
import { useSiteData } from '../../store/SiteDataContext';
import type {
  ApplicationItem,
  BenefitItem,
  BondingConfig,
  ComparisonRow,
  HeroLayer,
  Locale,
  ProcessStep,
  ProductGrade,
  SpectrumPoint,
  StatItem,
  TechDetail,
} from '../../types/siteData';
import {
  exportSpectrumToXlsx,
  fetchPublicSpectrum,
  parseSpectrumFile,
} from '../../utils/excelParser';

type DrawerTabId =
  | 'hero'
  | 'benefits'
  | 'applications'
  | 'products'
  | 'technology'
  | 'stats'
  | 'spectrum'
  | 'settings';

const DRAWER_TAB_IDS: DrawerTabId[] = [
  'hero',
  'benefits',
  'applications',
  'products',
  'technology',
  'stats',
  'spectrum',
  'settings',
];

const BENEFIT_ICONS: Record<Locale, { value: BenefitItem['icon']; label: string }[]> = {
  'zh-CN': [
    { value: 'eye', label: '光学清晰 (Eye)' },
    { value: 'hand', label: '触控响应 (Hand)' },
    { value: 'shield', label: '防护耐用 (Shield)' },
    { value: 'layers', label: '轻薄叠构 (Layers)' },
    { value: 'sun', label: '强光可读 (Sun)' },
    { value: 'droplets', label: '防雾防潮 (Droplets)' },
    { value: 'sparkles', label: '高透光率 (Sparkles)' },
    { value: 'zap', label: '快速固化 (Zap)' },
  ],
  en: [
    { value: 'eye', label: 'Optical Clarity (Eye)' },
    { value: 'hand', label: 'Touch Response (Hand)' },
    { value: 'shield', label: 'Durability (Shield)' },
    { value: 'layers', label: 'Slim Stack (Layers)' },
    { value: 'sun', label: 'Sunlight Readability (Sun)' },
    { value: 'droplets', label: 'Anti-Fog Sealing (Droplets)' },
    { value: 'sparkles', label: 'High Transmittance (Sparkles)' },
    { value: 'zap', label: 'Fast UV Cure (Zap)' },
  ],
  ja: [
    { value: 'eye', label: '高視認性 (Eye)' },
    { value: 'hand', label: 'タッチ応答 (Hand)' },
    { value: 'shield', label: '耐久・保護 (Shield)' },
    { value: 'layers', label: '薄型積層 (Layers)' },
    { value: 'sun', label: '外光視認性 (Sun)' },
    { value: 'droplets', label: '防曇・防湿 (Droplets)' },
    { value: 'sparkles', label: '高透過率 (Sparkles)' },
    { value: 'zap', label: '高速硬化 (Zap)' },
  ],
};

interface DrawerExtraText {
  drawerSubtitle: string;
  brandNameLabel: string;
  copyrightLabel: string;
  taglineLabel: string;
  heroTitleLabel: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  layerColorTitle: string;
  layerIndexPrefix: string;
  layerIndexSuffix: string;
  layerNameLabel: string;
  defaultLayerName: string;
  defaultLayerThickness: string;
  defaultLayerMaterial: string;
  defaultLayerRole: string;
  benefitIndexPrefix: string;
  conventionalTitleLabel: string;
  fullLaminationTitleLabel: string;
  comparisonBulletsLabel: string;
  conventionalPlaceholder: string;
  fullLamPlaceholder: string;
  appIndexPrefix: string;
  techShortNameLabel: string;
  techFullNameLabel: string;
  stepTitlePlaceholder: string;
  stepDetailPlaceholder: string;
  defaultStepTitle: string;
  defaultStepDetail: string;
  statIndexPrefix: string;
  spectrumSectionTagLabel: string;
  spectrumSectionTitleLabel: string;
  spectrumSectionSubtitleLabel: string;
  spectrumSourceLabel: string;
  spectrumPointsUnit: string;
  spectrumNoTransitionPoints: string;
  spectrumInvalidNmToast: string;
  spectrumInvalidTransToast: string;
  spectrumUpdatedPointTemplate: string;
  spectrumImportErrorFallback: string;
  spectrumReloadErrorFallback: string;
  configNumberLabel: string;
  configIndexPrefix: string;
  defaultConfigTitle: string;
  defaultConfigSubtitle: string;
  defaultConfigDesc: string;
  productCodeLabel: string;
  productChemistryLabel: string;
  productUvCutLabel: string;
  productLinkedToSpectrumLabel: string;
  defaultProductCode: string;
  defaultProductChemistry: string;
  defaultProductThickness: string;
  defaultProductTransmittance: string;
  defaultProductUvSpec: string;
  defaultProductApps: string;
  defaultProductNotes: string;
  contactSectionTagLabel: string;
  contactTitleLabel: string;
  contactDescLabel: string;
  jsonExportDesc: string;
  jsonPasteLabel: string;
  jsonCopyErrorToast: string;
  jsonReadError: string;
  jsonImportErrorFallback: string;
  resetSectionTitle: string;
  resetSectionDesc: string;
  confirmCurrentResetMsg: string;
  confirmAllResetMsg: string;
  noPreview: string;
  hidePresets: string;
  colorOptionAriaPrefix: string;
  footerUpdatedLabel: string;
  footerBackupLink: string;
}

const DRAWER_EXTRA_TEXT: Record<Locale, DrawerExtraText> = {
  'zh-CN': {
    drawerSubtitle: '实时编辑多语言文案、产品组合、配图与 UV-Cut 光谱数据，改动即时生效',
    brandNameLabel: '品牌名称',
    copyrightLabel: '版权声明',
    taglineLabel: '品牌标语',
    heroTitleLabel: '主标题 (H1)',
    primaryCtaLabel: '主按钮文案',
    secondaryCtaLabel: '次按钮文案',
    layerColorTitle: '膜层标识色',
    layerIndexPrefix: '第 ',
    layerIndexSuffix: ' 层',
    layerNameLabel: '层名称',
    defaultLayerName: '新增功能膜层',
    defaultLayerThickness: '50 μm',
    defaultLayerMaterial: '光学级功能膜材',
    defaultLayerRole: '增强界面光学耦合与保护特性',
    benefitIndexPrefix: '优势 #',
    conventionalTitleLabel: '传统框贴标题',
    fullLaminationTitleLabel: '全贴合标题',
    comparisonBulletsLabel: '对比要点',
    conventionalPlaceholder: '新增传统框贴对比要点',
    fullLamPlaceholder: '新增全贴合优势要点',
    appIndexPrefix: '行业 #',
    techShortNameLabel: '简称',
    techFullNameLabel: '完整工艺名称',
    stepTitlePlaceholder: '步骤标题',
    stepDetailPlaceholder: '工艺说明',
    defaultStepTitle: '新增制程工序',
    defaultStepDetail: '填写该制程步骤的关键工艺控制参数。',
    statIndexPrefix: '指标 #',
    spectrumSectionTagLabel: '区块标签',
    spectrumSectionTitleLabel: '区块标题',
    spectrumSectionSubtitleLabel: '区块副标题',
    spectrumSourceLabel: '数据源',
    spectrumPointsUnit: '点',
    spectrumNoTransitionPoints: '当前光谱数据在 370–430 nm 区间内暂无采样点',
    spectrumInvalidNmToast: '请输入有效的波长（100 - 2500 nm）',
    spectrumInvalidTransToast: '请输入有效的透过率百分比（0 - 100 %T）',
    spectrumUpdatedPointTemplate: '已更新波长 {nm} nm 透过率为 {val}%',
    spectrumImportErrorFallback: '导入光谱文件失败',
    spectrumReloadErrorFallback: '重载默认光谱失败',
    configNumberLabel: '编号',
    configIndexPrefix: '架构 #',
    defaultConfigTitle: '定制贴合架构',
    defaultConfigSubtitle: '高透光学耦合 · 精密模组结构适配',
    defaultConfigDesc: '请填写该贴合架构适用的面板形态、间隙控制与胶材匹配说明。',
    productCodeLabel: '牌号代码',
    productChemistryLabel: '树脂化学体系',
    productUvCutLabel: '具备 UV-Cut 抗紫外阻隔',
    productLinkedToSpectrumLabel: '关联至下方光谱实验室实测曲线',
    defaultProductCode: 'FL-OCA-NEW',
    defaultProductChemistry: '光学改性丙烯酸酯 (Acrylic)',
    defaultProductThickness: '50 μm',
    defaultProductTransmittance: '99.2% (400–780 nm)',
    defaultProductUvSpec: '全波段高透 (>90% @ 380 nm)',
    defaultProductApps: '消费电子 / 工业控制触控显示',
    defaultProductNotes: '可在数据工作台或页面编辑模式中修改牌号参数与备注。',
    contactSectionTagLabel: '区块标签',
    contactTitleLabel: '区块标题',
    contactDescLabel: '联系说明',
    jsonExportDesc: '将当前多语言全站配置、产品组合与共享光谱曲线导出为完整 JSON 备份。',
    jsonPasteLabel: '或粘贴 JSON 配置文本',
    jsonCopyErrorToast: '剪贴板复制失败，请使用下载 JSON 文件',
    jsonReadError: '读取 JSON 文件失败',
    jsonImportErrorFallback: '导入 JSON 失败',
    resetSectionTitle: '恢复默认数据',
    resetSectionDesc:
      '可单独恢复当前编辑语言的默认内容，或彻底重置全部语言与原始 data1.xlsx 光谱曲线。',
    confirmCurrentResetMsg: '确定恢复当前语言默认内容？未导出的当前语言修改将被覆盖。',
    confirmAllResetMsg: '确定重置全站所有语言与光谱数据？全部本地缓存将被清空。',
    noPreview: '无预览',
    hidePresets: '收起精选图库',
    colorOptionAriaPrefix: '选择颜色',
    footerUpdatedLabel: '最近更新',
    footerBackupLink: '导入 / 备份',
  },
  en: {
    drawerSubtitle: 'Edit localized copy, portfolio grades, imagery, and UV-Cut spectrum live',
    brandNameLabel: 'Brand Name',
    copyrightLabel: 'Copyright Notice',
    taglineLabel: 'Brand Tagline',
    heroTitleLabel: 'Main Heading (H1)',
    primaryCtaLabel: 'Primary CTA Label',
    secondaryCtaLabel: 'Secondary CTA Label',
    layerColorTitle: 'Layer Indicator Color',
    layerIndexPrefix: 'Layer #',
    layerIndexSuffix: '',
    layerNameLabel: 'Layer Name',
    defaultLayerName: 'New Functional Layer',
    defaultLayerThickness: '50 μm',
    defaultLayerMaterial: 'Optical Functional Film',
    defaultLayerRole: 'Enhances interfacial optical coupling and protection',
    benefitIndexPrefix: 'Benefit #',
    conventionalTitleLabel: 'Conventional Title',
    fullLaminationTitleLabel: 'Full Lamination Title',
    comparisonBulletsLabel: 'Comparison Points',
    conventionalPlaceholder: 'New conventional air-gap point',
    fullLamPlaceholder: 'New full lamination point',
    appIndexPrefix: 'Industry #',
    techShortNameLabel: 'Short Name',
    techFullNameLabel: 'Full Process Name',
    stepTitlePlaceholder: 'Step title',
    stepDetailPlaceholder: 'Process detail',
    defaultStepTitle: 'New Process Step',
    defaultStepDetail: 'Describe key process control parameters for this step.',
    statIndexPrefix: 'Metric #',
    spectrumSectionTagLabel: 'Section Tag',
    spectrumSectionTitleLabel: 'Section Title',
    spectrumSectionSubtitleLabel: 'Section Subtitle',
    spectrumSourceLabel: 'Source',
    spectrumPointsUnit: 'pts',
    spectrumNoTransitionPoints: 'No sample points found in the 370–430 nm transition window',
    spectrumInvalidNmToast: 'Please enter a valid wavelength (100 - 2500 nm)',
    spectrumInvalidTransToast: 'Please enter a valid transmittance (0 - 100 %T)',
    spectrumUpdatedPointTemplate: 'Updated {nm} nm transmittance to {val}%',
    spectrumImportErrorFallback: 'Failed to import spectrum file',
    spectrumReloadErrorFallback: 'Failed to reload baseline spectrum',
    configNumberLabel: 'Number',
    configIndexPrefix: 'Config #',
    defaultConfigTitle: 'Custom Bonding Architecture',
    defaultConfigSubtitle: 'Index-matched optical coupling · Custom module stack',
    defaultConfigDesc: 'Describe panel geometry, gap-filling requirements, and adhesive pairing.',
    productCodeLabel: 'Grade Code',
    productChemistryLabel: 'Chemistry',
    productUvCutLabel: 'UV-Cut Blocking Grade',
    productLinkedToSpectrumLabel: 'Link to Spectrum Lab curve below',
    defaultProductCode: 'FL-OCA-NEW',
    defaultProductChemistry: 'Modified Optical Acrylic',
    defaultProductThickness: '50 μm',
    defaultProductTransmittance: '99.2% (400–780 nm)',
    defaultProductUvSpec: 'Broadband clear (>90% @ 380 nm)',
    defaultProductApps: 'Consumer electronics / Industrial HMI touch displays',
    defaultProductNotes: 'Edit grade parameters and notes here or inline on the page.',
    contactSectionTagLabel: 'Section Tag',
    contactTitleLabel: 'Section Title',
    contactDescLabel: 'Contact Description',
    jsonExportDesc:
      'Export the full multilingual site store, product portfolio, and shared spectrum dataset as JSON.',
    jsonPasteLabel: 'Or paste JSON payload',
    jsonCopyErrorToast: 'Clipboard copy failed; please use JSON file download',
    jsonReadError: 'Failed to read JSON file',
    jsonImportErrorFallback: 'Failed to import JSON',
    resetSectionTitle: 'Reset Default Data',
    resetSectionDesc:
      'Restore defaults for only the active language, or reset all locales and baseline data1.xlsx spectrum.',
    confirmCurrentResetMsg:
      'Reset active locale to defaults? Unexported edits in this language will be overwritten.',
    confirmAllResetMsg:
      'Reset ALL locales and spectrum data? All local storage overrides will be cleared.',
    noPreview: 'No preview',
    hidePresets: 'Hide Presets',
    colorOptionAriaPrefix: 'Select color',
    footerUpdatedLabel: 'Last updated',
    footerBackupLink: 'Import / Backup',
  },
  ja: {
    drawerSubtitle: '多言語テキスト、製品ラインナップ、画像、UV-Cut 分光データを即時編集',
    brandNameLabel: 'ブランド名',
    copyrightLabel: '著作権表記',
    taglineLabel: 'タグライン',
    heroTitleLabel: 'メイン見出し (H1)',
    primaryCtaLabel: '主ボタン文言',
    secondaryCtaLabel: '副ボタン文言',
    layerColorTitle: '層識別カラー',
    layerIndexPrefix: '第 ',
    layerIndexSuffix: ' 層',
    layerNameLabel: '層名称',
    defaultLayerName: '新規機能フィルム層',
    defaultLayerThickness: '50 μm',
    defaultLayerMaterial: '光学機能性フィルム',
    defaultLayerRole: '界面の光学結合と保護性能を強化',
    benefitIndexPrefix: 'メリット #',
    conventionalTitleLabel: '従来貼合タイトル',
    fullLaminationTitleLabel: 'フルラミネーションタイトル',
    comparisonBulletsLabel: '比較ポイント',
    conventionalPlaceholder: '新規エアギャップ比較項目',
    fullLamPlaceholder: '新規フルラミネーション項目',
    appIndexPrefix: '分野 #',
    techShortNameLabel: '略称',
    techFullNameLabel: '正式プロセス名',
    stepTitlePlaceholder: '工程タイトル',
    stepDetailPlaceholder: '工程説明',
    defaultStepTitle: '新規貼合工程',
    defaultStepDetail: 'この工程の主要管理パラメータを入力してください。',
    statIndexPrefix: '指標 #',
    spectrumSectionTagLabel: 'セクションタグ',
    spectrumSectionTitleLabel: 'セクション見出し',
    spectrumSectionSubtitleLabel: 'セクション副題',
    spectrumSourceLabel: 'ソース',
    spectrumPointsUnit: '点',
    spectrumNoTransitionPoints: '370–430 nm の遷移帯域に測定点がありません',
    spectrumInvalidNmToast: '有効な波長（100 - 2500 nm）を入力してください',
    spectrumInvalidTransToast: '有効な透過率（0 - 100 %T）を入力してください',
    spectrumUpdatedPointTemplate: '波長 {nm} nm の透過率を {val}% に更新しました',
    spectrumImportErrorFallback: '分光ファイルの読み込みに失敗しました',
    spectrumReloadErrorFallback: '初期スペクトルの再読込に失敗しました',
    configNumberLabel: '番号',
    configIndexPrefix: '構成 #',
    defaultConfigTitle: 'カスタム貼合構成',
    defaultConfigSubtitle: '屈折率整合カップリング・モジュール構成最適化',
    defaultConfigDesc: 'パネル形状、段差充填要件、推奨材料の組み合わせを記入してください。',
    productCodeLabel: '型番コード',
    productChemistryLabel: '樹脂系',
    productUvCutLabel: 'UV-Cut 紫外線遮蔽対応',
    productLinkedToSpectrumLabel: '下段の分光ラボ測定曲線と連携',
    defaultProductCode: 'FL-OCA-NEW',
    defaultProductChemistry: '変性光学アクリル系 (Acrylic)',
    defaultProductThickness: '50 μm',
    defaultProductTransmittance: '99.2% (400–780 nm)',
    defaultProductUvSpec: '全帯域高透過 (>90% @ 380 nm)',
    defaultProductApps: 'コンシューマ機器 / 産業用 HMI タッチパネル',
    defaultProductNotes: 'データスタジオまたは直接編集モードで仕様・注記を更新できます。',
    contactSectionTagLabel: 'セクションタグ',
    contactTitleLabel: 'セクション見出し',
    contactDescLabel: '連絡先説明',
    jsonExportDesc:
      '全言語設定、製品ラインナップ、共有スペクトルデータを完全な JSON として書き出します。',
    jsonPasteLabel: 'または JSON テキストを貼り付け',
    jsonCopyErrorToast: 'クリップボードコピーに失敗しました。JSON ダウンロードをご利用ください',
    jsonReadError: 'JSON ファイルの読み込みに失敗しました',
    jsonImportErrorFallback: 'JSON の読み込みに失敗しました',
    resetSectionTitle: '初期データ復元',
    resetSectionDesc:
      '編集中の言語のみ初期状態に戻すか、全言語と初期 data1.xlsx スペクトルを完全に初期化できます。',
    confirmCurrentResetMsg:
      '現在の言語を初期状態に戻しますか？未書出の現在の言語変更は上書きされます。',
    confirmAllResetMsg:
      '全言語とスペクトルデータを初期化しますか？ローカル保存データはすべて消去されます。',
    noPreview: 'プレビューなし',
    hidePresets: 'プリセットを閉じる',
    colorOptionAriaPrefix: '色を選択',
    footerUpdatedLabel: '最終更新',
    footerBackupLink: '読込 / バックアップ',
  },
};

const SPECTRUM_COLOR_SWATCHES = ['#00b4d8', '#8b7cff', '#34d399', '#f59e0b', '#0e7490'];

function resolveTabId(tab: string): DrawerTabId {
  if (DRAWER_TAB_IDS.includes(tab as DrawerTabId)) {
    return tab as DrawerTabId;
  }
  return 'hero';
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function clampTransmittance(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.min(100, Math.max(0, Number(val.toFixed(4))));
}

function SectionCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#dce0d9] bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#e2e5df] pb-2.5">
        <h3 className="text-sm font-semibold text-[#0b0f17]">{title}</h3>
        {action}
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#0b0f17]">{label}</span>
        {hint && <span className="text-[11px] text-[#4a5260]">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

const INPUT_CLASS =
  'w-full rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/75 px-3 py-1.5 text-sm text-[#0b0f17] transition-colors focus:border-[#0e7490] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0e7490]';

const ADD_ACTION_CLASS =
  'btn-tactile inline-flex items-center gap-1 rounded-md border border-[#0e7490]/25 bg-[#0e7490]/10 px-2.5 py-1 text-xs font-semibold text-[#0e7490] transition-colors hover:bg-[#0e7490]/15 focus-visible:ring-2 focus-visible:ring-[#0e7490]';

const DELETE_ICON_CLASS =
  'btn-tactile rounded-lg p-1 text-[#4a5260] transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-[#0e7490]';

function StringListEditor({
  label,
  items,
  placeholder,
  addLabel,
  deleteAriaLabel,
  onChange,
  minItems = 0,
}: {
  label: string;
  items: string[];
  placeholder: string;
  addLabel: string;
  deleteAriaLabel: string;
  onChange: (next: string[]) => void;
  minItems?: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#0b0f17]">{label}</span>
        <button
          type="button"
          onClick={() => onChange([...items, placeholder])}
          className={ADD_ACTION_CLASS}
        >
          <Plus className="h-3 w-3" />
          <span>{addLabel}</span>
        </button>
      </div>
      <div className="space-y-1.5">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
              className={INPUT_CLASS}
            />
            {items.length > minItems && (
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="btn-tactile rounded-lg p-1.5 text-[#4a5260] transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                aria-label={deleteAriaLabel}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ImagePickerField({
  imageUrl,
  imageAlt,
  messages,
  extra,
  onChange,
  onToast,
}: {
  imageUrl: string;
  imageAlt: string;
  messages: UiMessages;
  extra: DrawerExtraText;
  onChange: (url: string, alt: string) => void;
  onToast: (msg: string) => void;
}) {
  const [showPresets, setShowPresets] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onToast(messages.common.toastInvalidImageFile);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      onToast(messages.common.toastLargeImage);
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result, imageAlt || file.name);
        onToast(messages.common.toastUploadedImage.replace('{name}', file.name));
      }
    };
    reader.onerror = () => {
      onToast(messages.common.toastReadError);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-2.5 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3">
      <div className="flex items-start gap-3">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-[#dce0d9] bg-[#f4f5f2]">
          {imageUrl && !imgFailed ? (
            <img
              src={imageUrl}
              alt={imageAlt || extra.noPreview}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center text-[11px] text-[#4a5260]">
              <ImageIcon className="mb-1 h-4 w-4" />
              <span>{extra.noPreview}</span>
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <Field label={messages.drawer.commonLabels.url}>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => onChange(e.target.value, imageAlt)}
              placeholder="https://..."
              className={INPUT_CLASS}
            />
          </Field>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowPresets((prev) => !prev)}
              className="btn-tactile inline-flex items-center gap-1 rounded-md border border-[#dce0d9] bg-white px-2.5 py-1 text-xs font-medium text-[#0b0f17] transition-colors hover:border-[#0e7490]/50 hover:text-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
            >
              <Sparkles className="h-3 w-3" />
              <span>{showPresets ? extra.hidePresets : messages.drawer.commonLabels.presets}</span>
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-tactile inline-flex items-center gap-1 rounded-md border border-[#dce0d9] bg-white px-2.5 py-1 text-xs font-medium text-[#0b0f17] transition-colors hover:border-[#0e7490]/50 hover:text-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
            >
              <Upload className="h-3 w-3" />
              <span>{messages.drawer.commonLabels.upload}</span>
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
            />
          </div>
        </div>
      </div>

      <Field label={messages.drawer.commonLabels.alt}>
        <input
          type="text"
          value={imageAlt}
          onChange={(e) => onChange(imageUrl, e.target.value)}
          placeholder={messages.common.altPlaceholder}
          className={INPUT_CLASS}
        />
      </Field>

      {showPresets && (
        <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto rounded-lg border border-[#dce0d9] bg-white p-2 sm:grid-cols-3">
          {IMAGE_PRESETS.map((preset) => {
            const active = preset.url === imageUrl;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onChange(preset.url, preset.alt);
                  setShowPresets(false);
                  onToast(
                    messages.common.toastSwitchedPresetTemplate.replace('{label}', preset.label)
                  );
                }}
                className={`group overflow-hidden rounded-md border text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#0e7490] ${
                  active
                    ? 'border-[#0e7490] ring-2 ring-[#0e7490]/20'
                    : 'border-[#dce0d9] hover:border-[#0e7490]/50'
                }`}
              >
                <div className="h-14 w-full overflow-hidden bg-[#f4f5f2]">
                  <img
                    src={preset.url}
                    alt={preset.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="truncate px-1.5 py-1 text-[11px] font-medium text-[#0b0f17]">
                  {preset.label}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function DataStudioDrawer() {
  const {
    locale,
    setLocale,
    messages,
    data,
    editMode,
    setEditMode,
    drawerOpen,
    setDrawerOpen,
    activeDrawerTab,
    openDrawerAt,
    updateData,
    updateSection,
    resetCurrentLocale,
    resetAllLocales,
    exportJson,
    importJson,
    saveStatus,
    saveError,
    showToast,
  } = useSiteData();

  const currentTab = resolveTabId(activeDrawerTab);
  const drawerMsgs = messages.drawer;
  const extra = DRAWER_EXTRA_TEXT[locale];
  const benefitIcons = BENEFIT_ICONS[locale];

  const [techSubTab, setTechSubTab] = useState<'oca' | 'ocr'>('oca');
  const [spectrumBusy, setSpectrumBusy] = useState(false);
  const [newNm, setNewNm] = useState('');
  const [newTransmittance, setNewTransmittance] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [confirmResetMode, setConfirmResetMode] = useState<null | 'current' | 'all'>(null);

  const spectrumFileInputRef = useRef<HTMLInputElement | null>(null);
  const jsonFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!drawerOpen) {
      setConfirmResetMode(null);
    }
  }, [drawerOpen]);

  const transitionPoints = useMemo(() => {
    return data.spectrum.points
      .filter((p) => p.nm >= 370 && p.nm <= 430)
      .sort((a, b) => a.nm - b.nm);
  }, [data.spectrum.points]);

  // --- Handlers ---
  const handleLayerChange = (index: number, patch: Partial<HeroLayer>) => {
    updateData((prev) => {
      const layers = prev.hero.layers.map((layer, idx) =>
        idx === index ? { ...layer, ...patch } : layer
      );
      return { ...prev, hero: { ...prev.hero, layers } };
    });
  };

  const handleAddLayer = () => {
    updateData((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        layers: [
          ...prev.hero.layers,
          {
            id: makeId('layer'),
            name: extra.defaultLayerName,
            thickness: extra.defaultLayerThickness,
            material: extra.defaultLayerMaterial,
            role: extra.defaultLayerRole,
            color: '#00b4d8',
          },
        ],
      },
    }));
  };

  const handleDeleteLayer = (index: number) => {
    updateData((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        layers: prev.hero.layers.filter((_, idx) => idx !== index),
      },
    }));
  };

  const handleBenefitChange = (index: number, patch: Partial<BenefitItem>) => {
    updateSection(
      'benefits',
      data.benefits.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const handleAddBenefit = () => {
    updateSection('benefits', [
      ...data.benefits,
      {
        id: makeId('benefit'),
        icon: 'sparkles',
        title: messages.benefits.defaultNewTitle,
        metric: messages.benefits.defaultNewMetric,
        description: messages.benefits.defaultNewDesc,
      },
    ]);
  };

  const handleApplicationChange = (index: number, patch: Partial<ApplicationItem>) => {
    updateSection(
      'applications',
      data.applications.map((item, idx) => (idx === index ? { ...item, ...patch } : item))
    );
  };

  const handleAddApplication = () => {
    const preset = IMAGE_CATALOG.heroShowcase;
    updateSection('applications', [
      ...data.applications,
      {
        id: makeId('app'),
        title: messages.applications.defaultNewTitle,
        category: messages.applications.defaultNewCategory,
        description: messages.applications.defaultNewDesc,
        highlights: [messages.applications.defaultNewTag],
        imageUrl: preset.url,
        imageAlt: preset.alt,
      },
    ]);
  };

  const handleBondingConfigChange = (index: number, patch: Partial<BondingConfig>) => {
    updateSection(
      'bondingConfigs',
      data.bondingConfigs.map((cfg, idx) => (idx === index ? { ...cfg, ...patch } : cfg))
    );
  };

  const handleAddBondingConfig = () => {
    const nextNumber = String(data.bondingConfigs.length + 1).padStart(2, '0');
    updateSection('bondingConfigs', [
      ...data.bondingConfigs,
      {
        id: makeId('cfg'),
        number: nextNumber,
        title: extra.defaultConfigTitle,
        subtitle: extra.defaultConfigSubtitle,
        description: extra.defaultConfigDesc,
        recommendedGrade: data.products[0]?.code ?? 'FL-OCA-25UV',
      },
    ]);
  };

  const handleDeleteBondingConfig = (index: number) => {
    updateSection(
      'bondingConfigs',
      data.bondingConfigs.filter((_, idx) => idx !== index)
    );
  };

  const handleProductChange = (index: number, patch: Partial<ProductGrade>) => {
    updateSection(
      'products',
      data.products.map((prod, idx) => (idx === index ? { ...prod, ...patch } : prod))
    );
  };

  const handleAddProduct = () => {
    updateSection('products', [
      ...data.products,
      {
        id: makeId('grade'),
        code: extra.defaultProductCode,
        name: messages.products.defaultNewGradeName,
        adhesiveType: 'OCA',
        chemistry: extra.defaultProductChemistry,
        thicknessUm: extra.defaultProductThickness,
        transmittance: extra.defaultProductTransmittance,
        uvCut: false,
        uvSpec: extra.defaultProductUvSpec,
        applications: extra.defaultProductApps,
        notes: extra.defaultProductNotes,
        linkedToSpectrum: false,
      },
    ]);
  };

  const handleDeleteProduct = (index: number) => {
    updateSection(
      'products',
      data.products.filter((_, idx) => idx !== index)
    );
  };

  const handleTechChange = (techKey: 'oca' | 'ocr', patch: Partial<TechDetail>) => {
    updateData((prev) => ({
      ...prev,
      technologies: {
        ...prev.technologies,
        [techKey]: {
          ...prev.technologies[techKey],
          ...patch,
        },
      },
    }));
  };

  const handleComparisonRowChange = (index: number, patch: Partial<ComparisonRow>) => {
    updateSection(
      'comparisonTable',
      data.comparisonTable.map((row, idx) => (idx === index ? { ...row, ...patch } : row))
    );
  };

  const handleStatChange = (index: number, patch: Partial<StatItem>) => {
    updateSection(
      'stats',
      data.stats.map((stat, idx) => (idx === index ? { ...stat, ...patch } : stat))
    );
  };

  const handleSpectrumImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSpectrumBusy(true);
    try {
      const points = await parseSpectrumFile(file);
      const minNm = Math.floor(points[0].nm);
      const maxNm = Math.ceil(points[points.length - 1].nm);
      updateData((prev) => ({
        ...prev,
        spectrum: {
          ...prev.spectrum,
          sourceFileName: file.name,
          minNm,
          maxNm,
          points,
        },
      }));
      showToast(
        messages.spectrum.toastImported
          .replace('{file}', file.name)
          .replace('{count}', String(points.length))
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : extra.spectrumImportErrorFallback);
    } finally {
      setSpectrumBusy(false);
      e.target.value = '';
    }
  };

  const handleReloadDefaultSpectrum = async () => {
    setSpectrumBusy(true);
    try {
      const points = await fetchPublicSpectrum(`${import.meta.env.BASE_URL}data/data1.xlsx`);
      updateData((prev) => ({
        ...prev,
        spectrum: {
          ...prev.spectrum,
          sourceFileName: 'data1.xlsx',
          minNm: 280,
          maxNm: 800,
          points,
        },
      }));
      showToast(messages.spectrum.toastReloaded);
    } catch (err) {
      showToast(err instanceof Error ? err.message : extra.spectrumReloadErrorFallback);
    } finally {
      setSpectrumBusy(false);
    }
  };

  const handleUpdateSpectrumPoint = (nm: number, nextTransmittance: number) => {
    const clamped = clampTransmittance(nextTransmittance);
    updateData((prev) => ({
      ...prev,
      spectrum: {
        ...prev.spectrum,
        points: prev.spectrum.points.map((p) =>
          p.nm === nm ? { ...p, transmittance: clamped } : p
        ),
      },
    }));
  };

  const handleAddOrUpdatePoint = () => {
    const nm = Number(newNm);
    const trans = Number(newTransmittance);
    if (!Number.isFinite(nm) || nm < 100 || nm > 2500) {
      showToast(extra.spectrumInvalidNmToast);
      return;
    }
    if (!Number.isFinite(trans)) {
      showToast(extra.spectrumInvalidTransToast);
      return;
    }
    const clamped = clampTransmittance(trans);
    updateData((prev) => {
      const exists = prev.spectrum.points.some((p) => p.nm === nm);
      const nextPoints: SpectrumPoint[] = exists
        ? prev.spectrum.points.map((p) => (p.nm === nm ? { nm, transmittance: clamped } : p))
        : [...prev.spectrum.points, { nm, transmittance: clamped }].sort((a, b) => a.nm - b.nm);
      return {
        ...prev,
        spectrum: {
          ...prev.spectrum,
          points: nextPoints,
        },
      };
    });
    setNewNm('');
    setNewTransmittance('');
    showToast(
      extra.spectrumUpdatedPointTemplate
        .replace('{nm}', String(nm))
        .replace('{val}', String(clamped))
    );
  };

  const handleDownloadJson = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fulllam-site-data-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(messages.context.exportJsonToast);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportJson());
      showToast(drawerMsgs.copyJsonSuccess);
    } catch {
      showToast(extra.jsonCopyErrorToast);
    }
  };

  const handleImportJsonFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = importJson(text);
      if (!result.ok) {
        setJsonError(result.error ?? extra.jsonImportErrorFallback);
      } else {
        setJsonError(null);
        setJsonText('');
      }
    } catch {
      setJsonError(extra.jsonReadError);
    } finally {
      e.target.value = '';
    }
  };

  const handleApplyPastedJson = () => {
    if (!jsonText.trim()) {
      setJsonError(drawerMsgs.importJsonEmpty);
      return;
    }
    const result = importJson(jsonText);
    if (!result.ok) {
      setJsonError(result.error ?? extra.jsonImportErrorFallback);
    } else {
      setJsonError(null);
      setJsonText('');
    }
  };

  const activeTech = data.technologies[techSubTab];

  return (
    <Dialog.Root open={drawerOpen} onOpenChange={setDrawerOpen}>
      <AnimatePresence>
        {drawerOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-[#090c12]/65 backdrop-blur-xs"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 36 }}
                className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-2xl flex-col overscroll-contain border-l border-[#dce0d9] bg-[#f4f5f2] shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0e7490]"
              >
                {/* Header */}
                <div className="border-b border-white/[0.09] bg-[#090c12] px-5 py-3.5 text-[#f4f6f9]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00b4d8]/30 bg-[#111622] text-[#00b4d8]">
                        <Database className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Dialog.Title className="font-display text-base font-bold text-[#f4f6f9]">
                            {drawerMsgs.title}
                          </Dialog.Title>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                              saveStatus === 'saved'
                                ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
                                : 'border-red-400/30 bg-red-500/15 text-red-300'
                            }`}
                          >
                            {saveStatus === 'saved' ? (
                              <>
                                <Check className="h-3 w-3" />
                                <span>{drawerMsgs.savedBadge}</span>
                              </>
                            ) : (
                              <>
                                <AlertTriangle className="h-3 w-3" />
                                <span>{saveError || drawerMsgs.unsavedBadge}</span>
                              </>
                            )}
                          </span>
                        </div>
                        <Dialog.Description className="text-xs text-[#9ba4b5]">
                          {extra.drawerSubtitle}
                        </Dialog.Description>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEditMode((prev) => !prev)}
                        className={`btn-tactile inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] ${
                          editMode
                            ? 'bg-[#00b4d8] text-[#090c12] hover:bg-[#33c4e1]'
                            : 'border border-white/[0.14] bg-[#111622] text-[#f4f6f9] hover:bg-white/[0.08]'
                        }`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>{editMode ? drawerMsgs.editToggleOn : drawerMsgs.editToggleOff}</span>
                      </button>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="btn-tactile rounded-lg p-1.5 text-[#9ba4b5] transition-colors hover:bg-white/[0.08] hover:text-[#f4f6f9] focus-visible:ring-2 focus-visible:ring-[#00b4d8]"
                          aria-label={drawerMsgs.closeLabel}
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </Dialog.Close>
                    </div>
                  </div>

                  {/* Compact Language Switcher Bar */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.09] bg-[#111622] px-3 py-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#9ba4b5]">
                      <Globe className="h-3.5 w-3.5 text-[#00b4d8]" />
                      <span>{drawerMsgs.editingLocaleHint}:</span>
                    </div>
                    <div className="inline-flex items-center gap-1 rounded-md border border-white/[0.09] bg-[#090c12] p-0.5">
                      {LOCALE_OPTIONS.map((opt) => {
                        const active = opt.code === locale;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            onClick={() => {
                              setLocale(opt.code);
                              setConfirmResetMode(null);
                            }}
                            aria-pressed={active}
                            title={opt.nativeLabel}
                            className={`btn-tactile rounded px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#00b4d8] ${
                              active
                                ? 'bg-[#f4f6f9] text-[#090c12]'
                                : 'text-[#9ba4b5] hover:bg-white/[0.08] hover:text-[#f4f6f9]'
                            }`}
                          >
                            {opt.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Wrapped 8-Tab Navigation & Body */}
                <Tabs.Root
                  value={currentTab}
                  onValueChange={(value) => openDrawerAt(value)}
                  className="flex min-h-0 flex-1 flex-col"
                >
                  <div className="border-b border-[#dce0d9] bg-[#f4f5f2] px-4 py-2.5">
                    <Tabs.List
                      aria-label={drawerMsgs.title}
                      className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
                    >
                      {DRAWER_TAB_IDS.map((tabId) => (
                        <Tabs.Trigger
                          key={tabId}
                          value={tabId}
                          className="rounded-lg border border-transparent px-2.5 py-1.5 text-center text-xs font-semibold text-[#4a5260] transition-colors hover:border-[#dce0d9] hover:bg-white hover:text-[#0b0f17] focus-visible:ring-2 focus-visible:ring-[#0e7490] data-[state=active]:border-[#0b0f17] data-[state=active]:bg-[#0b0f17] data-[state=active]:text-[#f4f6f9]"
                        >
                          {drawerMsgs.tabs[tabId]}
                        </Tabs.Trigger>
                      ))}
                    </Tabs.List>
                  </div>

                  {/* Body */}
                  <div className="flex-1 overflow-y-auto overscroll-contain p-5">
                    {/* HERO & BRAND TAB */}
                    <Tabs.Content value="hero" className="space-y-4">
              <SectionCard title={drawerMsgs.brandSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.brandNameLabel}>
                    <input
                      type="text"
                      value={data.brand.name}
                      onChange={(e) =>
                        updateSection('brand', { ...data.brand, name: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.copyrightLabel}>
                    <input
                      type="text"
                      value={data.brand.copyright}
                      onChange={(e) =>
                        updateSection('brand', { ...data.brand, copyright: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <Field label={extra.taglineLabel}>
                  <input
                    type="text"
                    value={data.brand.tagline}
                    onChange={(e) =>
                      updateSection('brand', { ...data.brand, tagline: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
              </SectionCard>

              <SectionCard title={drawerMsgs.heroSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={drawerMsgs.commonLabels.badge}>
                    <input
                      type="text"
                      value={data.hero.badge}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, badge: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.heroTitleLabel}>
                    <input
                      type="text"
                      value={data.hero.title}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, title: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <Field label={drawerMsgs.commonLabels.subtitle}>
                  <input
                    type="text"
                    value={data.hero.subtitle}
                    onChange={(e) =>
                      updateSection('hero', { ...data.hero, subtitle: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <Field label={drawerMsgs.commonLabels.description}>
                  <textarea
                    rows={3}
                    value={data.hero.description}
                    onChange={(e) =>
                      updateSection('hero', { ...data.hero, description: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.primaryCtaLabel}>
                    <input
                      type="text"
                      value={data.hero.primaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, primaryCta: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.secondaryCtaLabel}>
                    <input
                      type="text"
                      value={data.hero.secondaryCta}
                      onChange={(e) =>
                        updateSection('hero', { ...data.hero, secondaryCta: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <ImagePickerField
                  imageUrl={data.hero.imageUrl}
                  imageAlt={data.hero.imageAlt}
                  messages={messages}
                  extra={extra}
                  onChange={(url, alt) =>
                    updateSection('hero', { ...data.hero, imageUrl: url, imageAlt: alt })
                  }
                  onToast={showToast}
                />
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.layersSectionTitle} (${data.hero.layers.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddLayer}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addLayerBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.hero.layers.map((layer, idx) => (
                    <div
                      key={layer.id}
                      className="space-y-2.5 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={layer.color}
                            onChange={(e) =>
                              handleLayerChange(idx, { color: e.target.value })
                            }
                            className="h-6 w-7 cursor-pointer rounded border border-[#dce0d9] bg-white p-0.5 focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                            title={extra.layerColorTitle}
                          />
                          <span className="text-xs font-semibold text-[#0b0f17]">
                            {`${extra.layerIndexPrefix}${idx + 1}${extra.layerIndexSuffix}`}
                          </span>
                        </div>
                        {data.hero.layers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleDeleteLayer(idx)}
                            className={DELETE_ICON_CLASS}
                            aria-label={drawerMsgs.commonLabels.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <Field label={extra.layerNameLabel}>
                          <input
                            type="text"
                            value={layer.name}
                            onChange={(e) =>
                              handleLayerChange(idx, { name: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.hero.layerFields.thickness}>
                          <input
                            type="text"
                            value={layer.thickness}
                            onChange={(e) =>
                              handleLayerChange(idx, { thickness: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>
                      <Field label={messages.hero.layerFields.material}>
                        <input
                          type="text"
                          value={layer.material}
                          onChange={(e) =>
                            handleLayerChange(idx, { material: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={messages.hero.layerFields.role}>
                        <input
                          type="text"
                          value={layer.role}
                          onChange={(e) =>
                            handleLayerChange(idx, { role: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </Tabs.Content>

                    {/* BENEFITS TAB */}
                    <Tabs.Content value="benefits" className="space-y-4">
              <SectionCard
                title={`${drawerMsgs.benefitsSectionTitle} (${data.benefits.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddBenefit}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addBenefitBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.benefits.map((item, idx) => (
                    <div
                      key={item.id}
                      className="space-y-2.5 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#0b0f17]">
                          {`${extra.benefitIndexPrefix}${idx + 1}`}
                        </span>
                        {data.benefits.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSection(
                                'benefits',
                                data.benefits.filter((_, i) => i !== idx)
                              )
                            }
                            className={DELETE_ICON_CLASS}
                            aria-label={drawerMsgs.commonLabels.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={drawerMsgs.commonLabels.icon}>
                          <select
                            value={item.icon}
                            onChange={(e) =>
                              handleBenefitChange(idx, {
                                icon: e.target.value as BenefitItem['icon'],
                              })
                            }
                            className={INPUT_CLASS}
                          >
                            {benefitIcons.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </Field>
                        <Field label={drawerMsgs.commonLabels.title}>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) =>
                              handleBenefitChange(idx, { title: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={drawerMsgs.commonLabels.metric}>
                          <input
                            type="text"
                            value={item.metric}
                            onChange={(e) =>
                              handleBenefitChange(idx, { metric: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>
                      <Field label={drawerMsgs.commonLabels.description}>
                        <textarea
                          rows={2}
                          value={item.description}
                          onChange={(e) =>
                            handleBenefitChange(idx, { description: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title={drawerMsgs.comparisonSectionTitle}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2.5 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/70 p-3">
                    <Field label={extra.conventionalTitleLabel}>
                      <input
                        type="text"
                        value={data.comparison.conventional.title}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            conventional: {
                              ...data.comparison.conventional,
                              title: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label={drawerMsgs.commonLabels.badge}>
                      <input
                        type="text"
                        value={data.comparison.conventional.badge}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            conventional: {
                              ...data.comparison.conventional,
                              badge: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <StringListEditor
                      label={extra.comparisonBulletsLabel}
                      items={data.comparison.conventional.points}
                      placeholder={extra.conventionalPlaceholder}
                      addLabel={drawerMsgs.commonLabels.add}
                      deleteAriaLabel={drawerMsgs.commonLabels.delete}
                      minItems={1}
                      onChange={(points) =>
                        updateSection('comparison', {
                          ...data.comparison,
                          conventional: { ...data.comparison.conventional, points },
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2.5 rounded-lg border border-[#0e7490]/35 bg-[#0e7490]/[0.05] p-3">
                    <Field label={extra.fullLaminationTitleLabel}>
                      <input
                        type="text"
                        value={data.comparison.fullLamination.title}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            fullLamination: {
                              ...data.comparison.fullLamination,
                              title: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label={drawerMsgs.commonLabels.badge}>
                      <input
                        type="text"
                        value={data.comparison.fullLamination.badge}
                        onChange={(e) =>
                          updateSection('comparison', {
                            ...data.comparison,
                            fullLamination: {
                              ...data.comparison.fullLamination,
                              badge: e.target.value,
                            },
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <StringListEditor
                      label={extra.comparisonBulletsLabel}
                      items={data.comparison.fullLamination.points}
                      placeholder={extra.fullLamPlaceholder}
                      addLabel={drawerMsgs.commonLabels.add}
                      deleteAriaLabel={drawerMsgs.commonLabels.delete}
                      minItems={1}
                      onChange={(points) =>
                        updateSection('comparison', {
                          ...data.comparison,
                          fullLamination: { ...data.comparison.fullLamination, points },
                        })
                      }
                    />
                  </div>
                </div>
              </SectionCard>
            </Tabs.Content>

                    {/* APPLICATIONS TAB */}
                    <Tabs.Content value="applications" className="space-y-4">
            <SectionCard
              title={`${drawerMsgs.applicationsSectionTitle} (${data.applications.length})`}
              action={
                <button
                  type="button"
                  onClick={handleAddApplication}
                  className={ADD_ACTION_CLASS}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{drawerMsgs.addApplicationBtn}</span>
                </button>
              }
            >
              <div className="space-y-4">
                {data.applications.map((app, idx) => (
                  <div
                    key={app.id}
                    className="space-y-3 rounded-xl border border-[#dce0d9] bg-[#f4f5f2]/60 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0b0f17]">
                        {`${extra.appIndexPrefix}${idx + 1} · ${app.title}`}
                      </span>
                      {data.applications.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateSection(
                              'applications',
                              data.applications.filter((_, i) => i !== idx)
                            )
                          }
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <ImagePickerField
                      imageUrl={app.imageUrl}
                      imageAlt={app.imageAlt}
                      messages={messages}
                      extra={extra}
                      onChange={(url, alt) =>
                        handleApplicationChange(idx, { imageUrl: url, imageAlt: alt })
                      }
                      onToast={showToast}
                    />

                    <div className="grid gap-2 sm:grid-cols-2">
                      <Field label={drawerMsgs.commonLabels.title}>
                        <input
                          type="text"
                          value={app.title}
                          onChange={(e) =>
                            handleApplicationChange(idx, { title: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={drawerMsgs.commonLabels.category}>
                        <input
                          type="text"
                          value={app.category}
                          onChange={(e) =>
                            handleApplicationChange(idx, { category: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>

                    <Field label={drawerMsgs.commonLabels.description}>
                      <textarea
                        rows={2}
                        value={app.description}
                        onChange={(e) =>
                          handleApplicationChange(idx, { description: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>

                    <StringListEditor
                      label={drawerMsgs.commonLabels.label}
                      items={app.highlights}
                      placeholder={messages.applications.defaultNewTag}
                      addLabel={messages.applications.addTagButton}
                      deleteAriaLabel={drawerMsgs.commonLabels.delete}
                      onChange={(highlights) => handleApplicationChange(idx, { highlights })}
                    />
                  </div>
                ))}
              </div>
            </SectionCard>
            </Tabs.Content>

                    {/* PRODUCTS & BONDING CONFIGS TAB */}
                    <Tabs.Content value="products" className="space-y-4">
              <SectionCard
                title={`${drawerMsgs.bondingConfigsSectionTitle} (${data.bondingConfigs.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddBondingConfig}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addConfigBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.bondingConfigs.map((cfg, idx) => (
                    <div
                      key={cfg.id}
                      className="space-y-2.5 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0b0f17]">
                          {`${extra.configIndexPrefix}${idx + 1} · ${cfg.number}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteBondingConfig(idx)}
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={extra.configNumberLabel}>
                          <input
                            type="text"
                            value={cfg.number}
                            onChange={(e) =>
                              handleBondingConfigChange(idx, { number: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <Field label={messages.products.recommendedGradeLabel}>
                            <input
                              type="text"
                              value={cfg.recommendedGrade}
                              onChange={(e) =>
                                handleBondingConfigChange(idx, {
                                  recommendedGrade: e.target.value,
                                })
                              }
                              className={INPUT_CLASS}
                            />
                          </Field>
                        </div>
                      </div>

                      <Field label={drawerMsgs.commonLabels.title}>
                        <input
                          type="text"
                          value={cfg.title}
                          onChange={(e) =>
                            handleBondingConfigChange(idx, { title: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>

                      <Field label={drawerMsgs.commonLabels.subtitle}>
                        <input
                          type="text"
                          value={cfg.subtitle}
                          onChange={(e) =>
                            handleBondingConfigChange(idx, { subtitle: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>

                      <Field label={drawerMsgs.commonLabels.description}>
                        <textarea
                          rows={2}
                          value={cfg.description}
                          onChange={(e) =>
                            handleBondingConfigChange(idx, { description: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.productsSectionTitle} (${data.products.length})`}
                action={
                  <button
                    type="button"
                    onClick={handleAddProduct}
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addProductBtn}</span>
                  </button>
                }
              >
                <div className="space-y-3">
                  {data.products.map((prod, idx) => (
                    <div
                      key={prod.id}
                      className="space-y-2.5 rounded-xl border border-[#dce0d9] bg-[#f4f5f2]/65 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0b0f17]">
                          {`#${idx + 1} · ${prod.code || prod.name}`}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(idx)}
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={extra.productCodeLabel}>
                          <input
                            type="text"
                            value={prod.code}
                            onChange={(e) =>
                              handleProductChange(idx, { code: e.target.value })
                            }
                            className={`${INPUT_CLASS} font-mono`}
                          />
                        </Field>
                        <Field label={drawerMsgs.commonLabels.name}>
                          <input
                            type="text"
                            value={prod.name}
                            onChange={(e) =>
                              handleProductChange(idx, { name: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colType}>
                          <select
                            value={prod.adhesiveType}
                            onChange={(e) =>
                              handleProductChange(idx, {
                                adhesiveType: e.target.value as 'OCA' | 'OCR',
                              })
                            }
                            className={INPUT_CLASS}
                          >
                            <option value="OCA">OCA</option>
                            <option value="OCR">OCR</option>
                          </select>
                        </Field>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-3">
                        <Field label={extra.productChemistryLabel}>
                          <input
                            type="text"
                            value={prod.chemistry}
                            onChange={(e) =>
                              handleProductChange(idx, { chemistry: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colThickness}>
                          <input
                            type="text"
                            value={prod.thicknessUm}
                            onChange={(e) =>
                              handleProductChange(idx, { thicknessUm: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colTransmittance}>
                          <input
                            type="text"
                            value={prod.transmittance}
                            onChange={(e) =>
                              handleProductChange(idx, { transmittance: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <Field label={messages.products.colUvSpec}>
                          <input
                            type="text"
                            value={prod.uvSpec}
                            onChange={(e) =>
                              handleProductChange(idx, { uvSpec: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.products.colApplications}>
                          <input
                            type="text"
                            value={prod.applications}
                            onChange={(e) =>
                              handleProductChange(idx, { applications: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>

                      <Field label={drawerMsgs.commonLabels.note}>
                        <textarea
                          rows={2}
                          value={prod.notes}
                          onChange={(e) =>
                            handleProductChange(idx, { notes: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>

                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0b0f17]">
                          <input
                            type="checkbox"
                            checked={prod.uvCut}
                            onChange={(e) =>
                              handleProductChange(idx, { uvCut: e.target.checked })
                            }
                            className="h-4 w-4 rounded border-[#dce0d9] accent-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                          />
                          <span>{extra.productUvCutLabel}</span>
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0b0f17]">
                          <input
                            type="checkbox"
                            checked={Boolean(prod.linkedToSpectrum)}
                            onChange={(e) =>
                              handleProductChange(idx, {
                                linkedToSpectrum: e.target.checked,
                              })
                            }
                            className="h-4 w-4 rounded border-[#dce0d9] accent-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                          />
                          <span>{extra.productLinkedToSpectrumLabel}</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </Tabs.Content>

                    {/* TECHNOLOGY TAB */}
                    <Tabs.Content value="technology" className="space-y-4">
              <SectionCard
                title={
                  techSubTab === 'oca'
                    ? drawerMsgs.technologyOcaTitle
                    : drawerMsgs.technologyOcrTitle
                }
                action={
                  <div className="inline-flex rounded-lg border border-[#dce0d9] bg-[#f4f5f2] p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setTechSubTab('oca')}
                      className={`btn-tactile rounded-md px-3 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-[#0e7490] ${
                        techSubTab === 'oca'
                          ? 'bg-[#0b0f17] text-[#f4f6f9]'
                          : 'text-[#4a5260] hover:text-[#0b0f17]'
                      }`}
                    >
                      OCA
                    </button>
                    <button
                      type="button"
                      onClick={() => setTechSubTab('ocr')}
                      className={`btn-tactile rounded-md px-3 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-[#0e7490] ${
                        techSubTab === 'ocr'
                          ? 'bg-[#0b0f17] text-[#f4f6f9]'
                          : 'text-[#4a5260] hover:text-[#0b0f17]'
                      }`}
                    >
                      OCR
                    </button>
                  </div>
                }
              >
                <div className="grid gap-2 sm:grid-cols-2">
                  <Field label={extra.techShortNameLabel}>
                    <input
                      type="text"
                      value={activeTech.shortName}
                      onChange={(e) =>
                        handleTechChange(techSubTab, { shortName: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={drawerMsgs.commonLabels.badge}>
                    <input
                      type="text"
                      value={activeTech.badge}
                      onChange={(e) =>
                        handleTechChange(techSubTab, { badge: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <Field label={extra.techFullNameLabel}>
                  <input
                    type="text"
                    value={activeTech.fullName}
                    onChange={(e) =>
                      handleTechChange(techSubTab, { fullName: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>

                <Field label={drawerMsgs.commonLabels.description}>
                  <textarea
                    rows={3}
                    value={activeTech.description}
                    onChange={(e) =>
                      handleTechChange(techSubTab, { description: e.target.value })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>

                <ImagePickerField
                  imageUrl={activeTech.imageUrl}
                  imageAlt={activeTech.imageAlt}
                  messages={messages}
                  extra={extra}
                  onChange={(url, alt) =>
                    handleTechChange(techSubTab, { imageUrl: url, imageAlt: alt })
                  }
                  onToast={showToast}
                />

                <StringListEditor
                  label={messages.technology.featuresHeading}
                  items={activeTech.characteristics}
                  placeholder={messages.technology.defaultNewFeature}
                  addLabel={messages.technology.addFeatureBtn}
                  deleteAriaLabel={drawerMsgs.commonLabels.delete}
                  minItems={1}
                  onChange={(characteristics) =>
                    handleTechChange(techSubTab, { characteristics })
                  }
                />

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#0b0f17]">
                      {messages.technology.processHeading}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const nextSteps: ProcessStep[] = [
                          ...activeTech.processSteps,
                          {
                            step: activeTech.processSteps.length + 1,
                            title: extra.defaultStepTitle,
                            detail: extra.defaultStepDetail,
                          },
                        ];
                        handleTechChange(techSubTab, { processSteps: nextSteps });
                      }}
                      className={ADD_ACTION_CLASS}
                    >
                      <Plus className="h-3 w-3" />
                      <span>{drawerMsgs.commonLabels.add}</span>
                    </button>
                  </div>
                  <div className="space-y-2">
                    {activeTech.processSteps.map((step, idx) => (
                      <div
                        key={idx}
                        className="space-y-2 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/70 p-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-5 items-center rounded border border-[#0e7490]/25 bg-[#0e7490]/10 px-2 font-mono text-[11px] font-bold text-[#0e7490]">
                            Step {step.step}
                          </span>
                          {activeTech.processSteps.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const filtered = activeTech.processSteps
                                  .filter((_, i) => i !== idx)
                                  .map((item, sIdx) => ({ ...item, step: sIdx + 1 }));
                                handleTechChange(techSubTab, { processSteps: filtered });
                              }}
                              className={DELETE_ICON_CLASS}
                              aria-label={drawerMsgs.commonLabels.delete}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => {
                            const next = activeTech.processSteps.map((item, i) =>
                              i === idx ? { ...item, title: e.target.value } : item
                            );
                            handleTechChange(techSubTab, { processSteps: next });
                          }}
                          placeholder={extra.stepTitlePlaceholder}
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          value={step.detail}
                          onChange={(e) => {
                            const next = activeTech.processSteps.map((item, i) =>
                              i === idx ? { ...item, detail: e.target.value } : item
                            );
                            handleTechChange(techSubTab, { processSteps: next });
                          }}
                          placeholder={extra.stepDetailPlaceholder}
                          className={INPUT_CLASS}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.comparisonTableTitle} (${data.comparisonTable.length})`}
                action={
                  <button
                    type="button"
                    onClick={() =>
                      updateSection('comparisonTable', [
                        ...data.comparisonTable,
                        {
                          id: makeId('cmp'),
                          feature: messages.technology.defaultNewRowFeature,
                          oca: messages.technology.defaultNewRowOca,
                          ocr: messages.technology.defaultNewRowOcr,
                        },
                      ])
                    }
                    className={ADD_ACTION_CLASS}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.addRowBtn}</span>
                  </button>
                }
              >
                <div className="space-y-2.5">
                  {data.comparisonTable.map((row, idx) => (
                    <div
                      key={row.id}
                      className="space-y-2 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={row.feature}
                          onChange={(e) =>
                            handleComparisonRowChange(idx, { feature: e.target.value })
                          }
                          placeholder={messages.technology.colDimension}
                          className={`${INPUT_CLASS} font-semibold`}
                        />
                        {data.comparisonTable.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateSection(
                                'comparisonTable',
                                data.comparisonTable.filter((_, i) => i !== idx)
                              )
                            }
                            className="btn-tactile rounded p-1.5 text-[#4a5260] transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                            aria-label={drawerMsgs.commonLabels.delete}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <Field label={messages.technology.colOca}>
                          <input
                            type="text"
                            value={row.oca}
                            onChange={(e) =>
                              handleComparisonRowChange(idx, { oca: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                        <Field label={messages.technology.colOcr}>
                          <input
                            type="text"
                            value={row.ocr}
                            onChange={(e) =>
                              handleComparisonRowChange(idx, { ocr: e.target.value })
                            }
                            className={INPUT_CLASS}
                          />
                        </Field>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </Tabs.Content>

                    {/* STATS TAB */}
                    <Tabs.Content value="stats" className="space-y-4">
            <SectionCard
              title={`${drawerMsgs.statsSectionTitle} (${data.stats.length})`}
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateSection('stats', [
                      ...data.stats,
                      {
                        id: makeId('stat'),
                        value: 99,
                        suffix: '%',
                        label: messages.stats.defaultNewLabel,
                        note: messages.stats.defaultNewNote,
                      },
                    ])
                  }
                  className={ADD_ACTION_CLASS}
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{drawerMsgs.addStatBtn}</span>
                </button>
              }
            >
              <div className="space-y-3">
                {data.stats.map((stat, idx) => (
                  <div
                    key={stat.id}
                    className="space-y-2.5 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/65 p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#0b0f17]">
                        {`${extra.statIndexPrefix}${idx + 1}`}
                      </span>
                      {data.stats.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateSection(
                              'stats',
                              data.stats.filter((_, i) => i !== idx)
                            )
                          }
                          className={DELETE_ICON_CLASS}
                          aria-label={drawerMsgs.commonLabels.delete}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      <Field label={drawerMsgs.commonLabels.value}>
                        <input
                          type="number"
                          step="any"
                          value={stat.value}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            handleStatChange(idx, {
                              value: Number.isFinite(val) ? val : 0,
                            });
                          }}
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={drawerMsgs.commonLabels.suffix}>
                        <input
                          type="text"
                          value={stat.suffix}
                          onChange={(e) =>
                            handleStatChange(idx, { suffix: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                      <Field label={drawerMsgs.commonLabels.label}>
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) =>
                            handleStatChange(idx, { label: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </Field>
                    </div>
                    <Field label={drawerMsgs.commonLabels.note}>
                      <input
                        type="text"
                        value={stat.note}
                        onChange={(e) =>
                          handleStatChange(idx, { note: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>
                ))}
              </div>
            </SectionCard>
            </Tabs.Content>

                    {/* SPECTRUM TAB */}
                    <Tabs.Content value="spectrum" className="space-y-4">
              <SectionCard title={drawerMsgs.spectrumSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.spectrumSectionTagLabel}>
                    <input
                      type="text"
                      value={data.spectrum.sectionTag}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          sectionTag: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.spectrumSectionTitleLabel}>
                    <input
                      type="text"
                      value={data.spectrum.sectionTitle}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          sectionTitle: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <Field label={extra.spectrumSectionSubtitleLabel}>
                  <input
                    type="text"
                    value={data.spectrum.sectionSubtitle}
                    onChange={(e) =>
                      updateSection('spectrum', {
                        ...data.spectrum,
                        sectionSubtitle: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>

                <div className="grid gap-3 sm:grid-cols-3">
                  <Field label={messages.spectrum.chartTitleLabel}>
                    <input
                      type="text"
                      value={data.spectrum.chartTitle}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          chartTitle: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.spectrum.materialLabel}>
                    <input
                      type="text"
                      value={data.spectrum.materialName}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          materialName: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.spectrum.thicknessLabel}>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={data.spectrum.thicknessUm}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        updateSection('spectrum', {
                          ...data.spectrum,
                          thicknessUm: Number.isFinite(val) && val > 0 ? val : 25,
                        });
                      }}
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={messages.spectrum.minNmLabel}>
                    <input
                      type="number"
                      min={100}
                      max={data.spectrum.maxNm - 10}
                      value={data.spectrum.minNm}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) {
                          updateSection('spectrum', { ...data.spectrum, minNm: val });
                        }
                      }}
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.spectrum.maxNmLabel}>
                    <input
                      type="number"
                      min={data.spectrum.minNm + 10}
                      max={2500}
                      value={data.spectrum.maxNm}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        if (Number.isFinite(val)) {
                          updateSection('spectrum', { ...data.spectrum, maxNm: val });
                        }
                      }}
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#0b0f17]">
                      {messages.spectrum.colorLabel}:
                    </span>
                    <input
                      type="color"
                      value={data.spectrum.lineColor}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          lineColor: e.target.value,
                        })
                      }
                      className="h-7 w-8 cursor-pointer rounded border border-[#dce0d9] bg-white p-0.5 focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                    />
                    <div className="flex items-center gap-1.5">
                      {SPECTRUM_COLOR_SWATCHES.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() =>
                            updateSection('spectrum', { ...data.spectrum, lineColor: color })
                          }
                          className={`btn-tactile h-5 w-5 rounded-full border transition-transform focus-visible:ring-2 focus-visible:ring-[#0e7490] ${
                            data.spectrum.lineColor === color
                              ? 'scale-110 border-[#0b0f17] ring-2 ring-[#0e7490]/35'
                              : 'border-white ring-1 ring-[#dce0d9]'
                          }`}
                          style={{ backgroundColor: color }}
                          aria-label={`${extra.colorOptionAriaPrefix} ${color}`}
                        />
                      ))}
                    </div>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#0b0f17]">
                    <input
                      type="checkbox"
                      checked={data.spectrum.showUvCutoffGuide}
                      onChange={(e) =>
                        updateSection('spectrum', {
                          ...data.spectrum,
                          showUvCutoffGuide: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded border-[#dce0d9] accent-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                    />
                    <span>{messages.spectrum.uvGuideToggle}</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e5df] pt-3">
                  <span className="font-mono text-[11px] text-[#4a5260] tabular-nums">
                    {`${extra.spectrumSourceLabel}: ${data.spectrum.sourceFileName} (${data.spectrum.points.length} ${extra.spectrumPointsUnit})`}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={spectrumBusy}
                      onClick={() => spectrumFileInputRef.current?.click()}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#0b0f17] px-3 py-1.5 text-xs font-semibold text-[#f4f6f9] transition-colors hover:bg-[#111622] focus-visible:ring-2 focus-visible:ring-[#0e7490] disabled:opacity-50"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{drawerMsgs.uploadSpectrumBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        exportSpectrumToXlsx(
                          data.spectrum.points,
                          `${data.spectrum.materialName || 'spectrum'}.xlsx`
                        );
                        showToast(messages.spectrum.toastExportedXlsx);
                      }}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-[#dce0d9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#f4f5f2] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{drawerMsgs.exportSpectrumXlsxBtn}</span>
                    </button>
                    <button
                      type="button"
                      disabled={spectrumBusy}
                      onClick={handleReloadDefaultSpectrum}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-[#dce0d9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#f4f5f2] focus-visible:ring-2 focus-visible:ring-[#0e7490] disabled:opacity-50"
                    >
                      <RefreshCw
                        className={`h-3.5 w-3.5 ${spectrumBusy ? 'animate-spin' : ''}`}
                      />
                      <span>{drawerMsgs.reloadDefaultSpectrumBtn}</span>
                    </button>
                    <input
                      ref={spectrumFileInputRef}
                      type="file"
                      accept=".xlsx,.xls,.csv"
                      onChange={handleSpectrumImport}
                      className="hidden"
                    />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title={`${drawerMsgs.uvTransitionPointsTitle} (${transitionPoints.length})`}
              >
                <div className="flex flex-wrap items-end gap-2 rounded-lg border border-[#dce0d9] bg-[#f4f5f2]/70 p-2.5">
                  <div className="w-28">
                    <Field label={messages.spectrum.colNm}>
                      <input
                        type="number"
                        step="0.5"
                        value={newNm}
                        onChange={(e) => setNewNm(e.target.value)}
                        placeholder={messages.spectrum.addPointNmPlaceholder}
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>
                  <div className="w-28">
                    <Field label={messages.spectrum.colTrans}>
                      <input
                        type="number"
                        step="0.1"
                        min={0}
                        max={100}
                        value={newTransmittance}
                        onChange={(e) => setNewTransmittance(e.target.value)}
                        placeholder={messages.spectrum.addPointTransPlaceholder}
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddOrUpdatePoint}
                    className="btn-tactile inline-flex items-center gap-1 rounded-lg bg-[#0b0f17] px-3 py-1.5 text-xs font-semibold text-[#f4f6f9] transition-colors hover:bg-[#111622] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{messages.spectrum.addPointBtn}</span>
                  </button>
                </div>

                <div className="max-h-64 overflow-y-auto rounded-lg border border-[#dce0d9]">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 bg-[#f4f5f2] text-[#4a5260]">
                      <tr>
                        <th className="px-3 py-2 font-semibold">{messages.spectrum.colNm}</th>
                        <th className="px-3 py-2 font-semibold">
                          {messages.spectrum.colTrans}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e5df] bg-white">
                      {transitionPoints.map((pt) => (
                        <tr key={pt.nm} className="hover:bg-[#0e7490]/[0.04]">
                          <td className="px-3 py-1.5 font-mono font-medium tabular-nums text-[#0b0f17]">
                            {pt.nm.toFixed(1)} nm
                          </td>
                          <td className="px-3 py-1">
                            <input
                              type="number"
                              step="0.1"
                              min={0}
                              max={100}
                              value={pt.transmittance}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                if (Number.isFinite(val)) {
                                  handleUpdateSpectrumPoint(pt.nm, val);
                                }
                              }}
                              className="w-28 rounded border border-[#dce0d9] bg-[#f4f5f2] px-2 py-1 font-mono text-xs tabular-nums text-[#0b0f17] focus:border-[#0e7490] focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                            />
                          </td>
                        </tr>
                      ))}
                      {transitionPoints.length === 0 && (
                        <tr>
                          <td colSpan={2} className="px-3 py-4 text-center text-[#4a5260]">
                            {extra.spectrumNoTransitionPoints}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </Tabs.Content>

                    {/* SETTINGS & CONTACT TAB */}
                    <Tabs.Content value="settings" className="space-y-4">
              <SectionCard title={drawerMsgs.contactSectionTitle}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={extra.contactSectionTagLabel}>
                    <input
                      type="text"
                      value={data.contact.sectionTag}
                      onChange={(e) =>
                        updateSection('contact', {
                          ...data.contact,
                          sectionTag: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={extra.contactTitleLabel}>
                    <input
                      type="text"
                      value={data.contact.title}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, title: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <Field label={extra.contactDescLabel}>
                  <textarea
                    rows={2}
                    value={data.contact.description}
                    onChange={(e) =>
                      updateSection('contact', {
                        ...data.contact,
                        description: e.target.value,
                      })
                    }
                    className={INPUT_CLASS}
                  />
                </Field>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={messages.contact.emailLabel}>
                    <input
                      type="text"
                      value={data.contact.email}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, email: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.contact.phoneLabel}>
                    <input
                      type="text"
                      value={data.contact.phone}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, phone: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={messages.contact.addressLabel}>
                    <input
                      type="text"
                      value={data.contact.address}
                      onChange={(e) =>
                        updateSection('contact', { ...data.contact, address: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                  <Field label={messages.contact.hoursLabel}>
                    <input
                      type="text"
                      value={data.contact.workingHours}
                      onChange={(e) =>
                        updateSection('contact', {
                          ...data.contact,
                          workingHours: e.target.value,
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </Field>
                </div>
              </SectionCard>

              <SectionCard title={drawerMsgs.dataBackupSectionTitle}>
                <p className="text-xs text-[#4a5260]">{extra.jsonExportDesc}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#0b0f17] px-3.5 py-2 text-xs font-semibold text-[#f4f6f9] transition-colors hover:bg-[#111622] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#00b4d8]" />
                    <span>{drawerMsgs.downloadJsonBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-[#dce0d9] bg-white px-3.5 py-2 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#f4f5f2] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{drawerMsgs.copyJsonBtn}</span>
                  </button>
                </div>

                <div className="space-y-2.5 border-t border-[#e2e5df] pt-3">
                  <p className="text-xs text-[#4a5260]">{drawerMsgs.jsonImportHint}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jsonFileInputRef.current?.click()}
                      className="btn-tactile inline-flex items-center gap-1.5 rounded-lg border border-[#dce0d9] bg-white px-3 py-1.5 text-xs font-semibold text-[#0b0f17] transition-colors hover:border-[#0e7490]/50 hover:text-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{drawerMsgs.chooseJsonFileBtn}</span>
                    </button>
                    <input
                      ref={jsonFileInputRef}
                      type="file"
                      accept=".json,application/json"
                      onChange={handleImportJsonFile}
                      className="hidden"
                    />
                  </div>
                  <Field label={extra.jsonPasteLabel}>
                    <textarea
                      rows={4}
                      spellCheck={false}
                      value={jsonText}
                      onChange={(e) => {
                        setJsonText(e.target.value);
                        if (jsonError) setJsonError(null);
                      }}
                      placeholder={drawerMsgs.pasteJsonPlaceholder}
                      className={`${INPUT_CLASS} font-mono text-xs`}
                    />
                  </Field>
                  {jsonError && (
                    <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                      {jsonError}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleApplyPastedJson}
                    className="btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[#0b0f17] px-3.5 py-1.5 text-xs font-semibold text-[#f4f6f9] transition-colors hover:bg-[#111622] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                  >
                    <Sliders className="h-3.5 w-3.5 text-[#00b4d8]" />
                    <span>{drawerMsgs.importJsonBtn}</span>
                  </button>
                </div>
              </SectionCard>

              <SectionCard title={extra.resetSectionTitle}>
                <p className="text-xs text-[#4a5260]">{extra.resetSectionDesc}</p>

                <div className="space-y-2.5">
                  {confirmResetMode !== 'current' ? (
                    <button
                      type="button"
                      onClick={() => setConfirmResetMode('current')}
                      className="btn-tactile inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 focus-visible:ring-2 focus-visible:ring-[#0e7490] sm:w-auto"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{drawerMsgs.resetCurrentLocaleBtn}</span>
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                      <span className="text-xs font-semibold text-amber-900">
                        {`${drawerMsgs.confirmReset} — ${extra.confirmCurrentResetMsg}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetCurrentLocale();
                            setConfirmResetMode(null);
                          }}
                          className="btn-tactile rounded-md bg-amber-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-amber-700 focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                        >
                          {drawerMsgs.commonLabels.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetMode(null)}
                          className="btn-tactile rounded-md border border-[#dce0d9] bg-white px-3 py-1 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#f4f5f2] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                        >
                          {drawerMsgs.commonLabels.cancel}
                        </button>
                      </div>
                    </div>
                  )}

                  {confirmResetMode !== 'all' ? (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setConfirmResetMode('all')}
                        className="btn-tactile inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-[#0e7490] sm:w-auto"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>{drawerMsgs.resetAllLocalesBtn}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
                      <span className="text-xs font-semibold text-red-800">
                        {`${drawerMsgs.confirmReset} — ${extra.confirmAllResetMsg}`}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            resetAllLocales();
                            setConfirmResetMode(null);
                          }}
                          className="btn-tactile rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                        >
                          {drawerMsgs.commonLabels.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmResetMode(null)}
                          className="btn-tactile rounded-md border border-[#dce0d9] bg-white px-3 py-1 text-xs font-semibold text-[#0b0f17] transition-colors hover:bg-[#f4f5f2] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                        >
                          {drawerMsgs.commonLabels.cancel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </SectionCard>
                    </Tabs.Content>
                  </div>
                </Tabs.Root>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-[#dce0d9] bg-white px-5 py-3 text-xs text-[#4a5260]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5 text-[#0e7490]" />
                    <span className="tabular-nums">
                      {extra.footerUpdatedLabel}: {new Date(data.updatedAt).toLocaleString(locale)}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => openDrawerAt('settings')}
                    className="btn-tactile inline-flex items-center gap-1 rounded font-medium text-[#0b0f17] transition-colors hover:text-[#0e7490] focus-visible:ring-2 focus-visible:ring-[#0e7490]"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>{extra.footerBackupLink}</span>
                  </button>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}

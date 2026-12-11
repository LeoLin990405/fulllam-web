import type { Locale } from '../../types/siteData';

export interface DrawerExtraText {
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


export const DRAWER_EXTRA_TEXT: Record<Locale, DrawerExtraText> = {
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

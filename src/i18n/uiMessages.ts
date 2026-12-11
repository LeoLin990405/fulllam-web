import type { Locale } from '../types/siteData';

export const LOCALE_OPTIONS: {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  regionTag: string;
}[] = [
  { code: 'zh-CN', shortLabel: '中文', nativeLabel: '简体中文', regionTag: 'CN' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', regionTag: 'US / Global' },
  { code: 'ja', shortLabel: '日本語', nativeLabel: '日本語', regionTag: 'JP' },
];

export interface UiMessages {
  pageTitle: string;
  nav: {
    brandSublabel: string;
    home: string;
    benefits: string;
    applications: string;
    products: string;
    technology: string;
    spectrum: string;
    contact: string;
    editEnter: string;
    editExit: string;
    dataStudio: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
    ariaNav: string;
    skipToMain: string;
  };
  editBanner: {
    activeMessage: string;
    openStudio: string;
    exportJson: string;
    resetLabel: string;
    confirmPrompt: string;
    confirmYes: string;
    confirmCancel: string;
    exitEdit: string;
    editingLocaleLabel: string;
  };
  hero: {
    metricLabels: [string, string, string];
    stackTitle: string;
    stackHint: string;
    layerFields: {
      thickness: string;
      material: string;
      role: string;
    };
    quickJumpProducts: string;
    quickJumpSpectrum: string;
  };
  benefits: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    addButton: string;
    deleteTitle: string;
    defaultNewTitle: string;
    defaultNewMetric: string;
    defaultNewDesc: string;
    toastAdded: string;
    toastDeleted: string;
    comparisonHeading: string;
    airGapDiagramLabel: string;
    bondedDiagramLabel: string;
    addBulletLabel: string;
    removeBulletTitle: string;
    defaultNewBullet: string;
  };
  applications: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    addButton: string;
    deleteTitle: string;
    addTagButton: string;
    removeTagTitle: string;
    defaultNewTitle: string;
    defaultNewCategory: string;
    defaultNewDesc: string;
    defaultNewTag: string;
    toastAdded: string;
    toastDeleted: string;
  };
  products: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    exemplarNote: string;
    configsTitle: string;
    recommendedGradeLabel: string;
    finderTitle: string;
    filterAll: string;
    filterOca: string;
    filterOcr: string;
    uvOnlyLabel: string;
    searchPlaceholder: string;
    resultCountTemplate: string;
    emptyMessage: string;
    resetFilters: string;
    colCode: string;
    colType: string;
    colThickness: string;
    colTransmittance: string;
    colUvSpec: string;
    colApplications: string;
    colActions: string;
    viewSpectrumBtn: string;
    addGradeBtn: string;
    deleteGradeTitle: string;
    uvCutYes: string;
    uvCutNo: string;
    toastAddedGrade: string;
    toastDeletedGrade: string;
    defaultNewGradeName: string;
  };
  technology: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    featuresHeading: string;
    addFeatureBtn: string;
    removeFeatureTitle: string;
    processHeading: string;
    stackDiagramTitle: string;
    stackGlassTitle: string;
    stackGlassSub: string;
    stackGlassSpec: string;
    stackOcaSub: string;
    stackOcaSpec: string;
    stackOcrSub: string;
    stackOcrSpec: string;
    stackDisplayTitle: string;
    stackDisplaySub: string;
    stackDisplaySpec: string;
    tableTitle: string;
    addRowBtn: string;
    colDimension: string;
    colOca: string;
    colOcr: string;
    deleteRowTitle: string;
    toastAddedFeature: string;
    toastAddedRow: string;
    defaultNewFeature: string;
    defaultNewRowFeature: string;
    defaultNewRowOca: string;
    defaultNewRowOcr: string;
  };
  stats: {
    addButton: string;
    deleteTitle: string;
    defaultNewLabel: string;
    defaultNewNote: string;
    toastAdded: string;
    toastDeleted: string;
  };
  spectrum: {
    kpiUvA: string;
    kpiBlueEdge: string;
    kpiVisibleAvg: string;
    kpiLambda50: string;
    kpiPointsCount: string;
    kpiTooltips: [string, string, string, string, string];
    chartXAxis: string;
    chartYAxis: string;
    chartTooltipWl: string;
    chartTooltipTrans: string;
    uvGuide380Label: string;
    uvGuide400Label: string;
    controlsTitle: string;
    chartTitleLabel: string;
    materialLabel: string;
    thicknessLabel: string;
    minNmLabel: string;
    maxNmLabel: string;
    preset280Label: string;
    preset190Label: string;
    colorLabel: string;
    uvGuideToggle: string;
    importExcelBtn: string;
    reloadDefaultBtn: string;
    exportXlsxBtn: string;
    exportPngBtn: string;
    tableToggleShow: string;
    tableToggleHide: string;
    tabUvTransition: string;
    tabAllPoints: string;
    searchNmPlaceholder: string;
    colNm: string;
    colTrans: string;
    colAction: string;
    addPointNmPlaceholder: string;
    addPointTransPlaceholder: string;
    addPointBtn: string;
    deletePointTitle: string;
    toastImported: string;
    toastReloaded: string;
    toastExportedXlsx: string;
    toastExportedPng: string;
    toastInvalidFile: string;
  };
  contact: {
    sectionTag: string;
    sectionTitle: string;
    sectionSubtitle: string;
    emailLabel: string;
    phoneLabel: string;
    addressLabel: string;
    hoursLabel: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    scenarioLabel: string;
    scenarioOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    recordsTitle: string;
    clearRecordsBtn: string;
    recordsEmpty: string;
    errName: string;
    errEmailRequired: string;
    errEmailInvalid: string;
    errMessage: string;
    toastIncomplete: string;
    toastSuccessTemplate: string;
  };
  footer: {
    navHeading: string;
    summaryHeading: string;
    currentMaterialLabel: string;
    scanRangeLabel: string;
    emailLabel: string;
    openStudioBtn: string;
    editEnterBtn: string;
    editExitBtn: string;
    backToTop: string;
    languageHeading: string;
  };
  drawer: {
    title: string;
    savedBadge: string;
    unsavedBadge: string;
    closeLabel: string;
    editToggleOn: string;
    editToggleOff: string;
    editingLocaleHint: string;
    tabs: {
      hero: string;
      benefits: string;
      applications: string;
      products: string;
      technology: string;
      stats: string;
      spectrum: string;
      settings: string;
    };
    commonLabels: {
      save: string;
      add: string;
      delete: string;
      url: string;
      alt: string;
      upload: string;
      presets: string;
      title: string;
      subtitle: string;
      description: string;
      badge: string;
      category: string;
      metric: string;
      icon: string;
      name: string;
      label: string;
      note: string;
      value: string;
      suffix: string;
      image: string;
      cancel: string;
      confirm: string;
    };
    resetCurrentLocaleBtn: string;
    resetAllLocalesBtn: string;
    confirmReset: string;
    exportJsonBtn: string;
    copyJsonBtn: string;
    importJsonBtn: string;
    pasteJsonPlaceholder: string;
    brandSectionTitle: string;
    heroSectionTitle: string;
    layersSectionTitle: string;
    benefitsSectionTitle: string;
    comparisonSectionTitle: string;
    applicationsSectionTitle: string;
    productsSectionTitle: string;
    bondingConfigsSectionTitle: string;
    technologyOcaTitle: string;
    technologyOcrTitle: string;
    comparisonTableTitle: string;
    statsSectionTitle: string;
    spectrumSectionTitle: string;
    contactSectionTitle: string;
    dataBackupSectionTitle: string;
    jsonImportHint: string;
    copyJsonSuccess: string;
    importJsonSuccess: string;
    importJsonEmpty: string;
    chooseJsonFileBtn: string;
    downloadJsonBtn: string;
    reloadDefaultSpectrumBtn: string;
    exportSpectrumXlsxBtn: string;
    uploadSpectrumBtn: string;
    uvTransitionPointsTitle: string;
    addProductBtn: string;
    addConfigBtn: string;
    addBenefitBtn: string;
    addApplicationBtn: string;
    addStatBtn: string;
    addRowBtn: string;
    addLayerBtn: string;
  };
  common: {
    editablePlaceholder: string;
    editableTitle: string;
    editableAria: string;
    editMultiAria: string;
    imageBadgeBtn: string;
    imageEditorTitle: string;
    imageCloseAria: string;
    tabPresets: string;
    tabUrl: string;
    tabUpload: string;
    urlLabel: string;
    altLabel: string;
    altPlaceholder: string;
    applyUrlBtn: string;
    uploadTitle: string;
    uploadHint: string;
    toastInvalidUrl: string;
    toastUpdatedImage: string;
    toastInvalidImageFile: string;
    toastLargeImage: string;
    toastUploadedImage: string;
    toastReadError: string;
    toastSwitchedPresetTemplate: string;
  };
  errorBoundary: {
    heading: string;
    fallbackMessage: string;
    reloadBtn: string;
    resetAndReloadBtn: string;
  };
  context: {
    saveErrorFallback: string;
    saveQuotaToast: string;
    resetCurrentLocaleToast: string;
    resetAllLocalesToast: string;
    importSuccessToast: string;
    importInvalidJsonShape: string;
    importParseError: string;
    exportJsonToast: string;
    localeSwitchedToastTemplate: string;
  };
  engineeringBrief: {
    badge: string;
    title: string;
    subtitle: string;
    presetLabel: string;
    actionToastMap: Record<string, string>;
  };
  diagrams: {
    heroStack: {
      explodedBtn: string;
      bondedBtn: string;
      uvRayLabel: string;
      visRayLabel: string;
      airLabel: string;
      indexMatchLabel: string;
      svgAriaLabel: string;
    };
    fresnel: {
      angleLabel: string;
      totalReflectionLabel: string;
      internalLossLabel: string;
      parallaxLabel: string;
      contrastAdvantageLabel: string;
      incidentRay: string;
      reflectedRay: string;
      transmittedRay: string;
      airGapLabel: string;
      ocaLayerLabel: string;
      coverGlassShort: string;
      touchShort: string;
      panelShort: string;
      conventionalAria: string;
      bondedAria: string;
    };
    ocaOcr: {
      ocaTitle: string;
      ocrTitle: string;
      vacuumForce: string;
      autoclaveLabel: string;
      inkStepLabel: string;
      releaseLiner: string;
      uvCureLamp: string;
      dispenseNozzle: string;
      curvedGlass: string;
      gapFillLabel: string;
      uniformityLabel: string;
      stepHint: string;
      ocaAria: string;
      ocrAria: string;
    };
    bondingMini: {
      c1Label: string;
      c2Label: string;
      c3Label: string;
    };
    spectrumEnhanced: {
      compareRefToggle: string;
      refDatasetLabel: string;
      lambda50Marker: string;
      uvcBand: string;
      uvbBand: string;
      uvaBand: string;
      visBand: string;
      nirBand: string;
      ribbonCaption: string;
    };
  };
}

export const UI_MESSAGES: Record<Locale, UiMessages> = {
  'zh-CN': {
    pageTitle: 'FullLam 全贴合光学技术展示与数据工作台',
    nav: {
      brandSublabel: 'Optical Bonding Lab',
      home: '首页',
      benefits: '核心优势',
      applications: '应用场景',
      products: '产品组合',
      technology: '贴合工艺',
      spectrum: '光谱实验室',
      contact: '联系支持',
      editEnter: '开启编辑',
      editExit: '退出编辑',
      dataStudio: '数据工作台',
      languageLabel: '切换语言',
      menuOpen: '打开导航菜单',
      menuClose: '关闭导航菜单',
      ariaNav: '主导航',
      skipToMain: '跳至正文内容',
    },
    editBanner: {
      activeMessage: '编辑模式已开启：直接点击页面任意高亮文字或图片即可原地修改，所有改动实时自动保存',
      openStudio: '打开数据工作台',
      exportJson: '导出 JSON',
      resetLabel: '恢复默认',
      confirmPrompt: '确认清空所有本地修改？',
      confirmYes: '确认恢复',
      confirmCancel: '取消',
      exitEdit: '退出编辑',
      editingLocaleLabel: '当前编辑语言',
    },
    hero: {
      metricLabels: ['可见光透过率', '折射率精准匹配', '光学视差'],
      stackTitle: '全贴合四层光学叠构示意图',
      stackHint: '鼠标悬停查看各层光学职能',
      layerFields: {
        thickness: '典型厚度',
        material: '代表材料',
        role: '光学作用',
      },
      quickJumpProducts: '查看 OCA / OCR 产品线',
      quickJumpSpectrum: '打开 UV-Cut 光谱实验室',
    },
    benefits: {
      sectionTag: 'Core Advantages',
      sectionTitle: '全贴合核心技术优势',
      sectionSubtitle:
        '通过折射率匹配的光学透明胶层消除空气间隙，全面重塑显示模组的光学性能、触控精准度与结构可靠性。',
      addButton: '新增优势卡片',
      deleteTitle: '删除此优势项',
      defaultNewTitle: '新增光学优势',
      defaultNewMetric: '定制指标',
      defaultNewDesc: '点击文字即可直接编辑该项全贴合核心优势说明。',
      toastAdded: '已新增优势卡片，点击文字即可直接编辑',
      toastDeleted: '已删除优势卡片',
      comparisonHeading: '光学界面结构对比：传统框贴 vs 全贴合工艺',
      airGapDiagramLabel: '空气间隙导致多次菲涅尔反射损耗',
      bondedDiagramLabel: '折射率匹配光学耦合 · 零内部空气界面',
      addBulletLabel: '添加对比条目',
      removeBulletTitle: '删除条目',
      defaultNewBullet: '新增对比要点',
    },
    applications: {
      sectionTag: 'Applications',
      sectionTitle: '行业应用场景',
      sectionSubtitle:
        '从超薄便携消费终端到严苛车规、医疗与航电显示，全贴合工艺为多领域提供稳定可靠的视觉保障。',
      addButton: '新增应用场景',
      deleteTitle: '删除此应用场景',
      addTagButton: '添加标签',
      removeTagTitle: '移除标签',
      defaultNewTitle: '新增显示应用领域',
      defaultNewCategory: '新兴行业',
      defaultNewDesc: '点击可直接编辑该应用领域的全贴合技术价值说明。',
      defaultNewTag: '高可靠性',
      toastAdded: '已新增应用场景卡片',
      toastDeleted: '已删除应用场景卡片',
    },
    products: {
      sectionTag: 'Product Portfolio',
      sectionTitle: 'OCA / OCR 产品组合与选型指南',
      sectionSubtitle:
        '覆盖超薄 UV-Cut 抗紫外光学胶膜与曲面填充型液态光学树脂，匹配多层级显示模组贴合结构需求。',
      exemplarNote: '示例参数矩阵 — 可在编辑模式或数据工作台中按实际牌号微调',
      configsTitle: '三种典型光学贴合架构',
      recommendedGradeLabel: '推荐牌号',
      finderTitle: '交互式产品牌号检索器',
      filterAll: '全部类型',
      filterOca: 'OCA 固态胶膜',
      filterOcr: 'OCR 液态树脂',
      uvOnlyLabel: '仅看 UV-Cut 抗紫外',
      searchPlaceholder: '搜索牌号、化学体系或应用领域...',
      resultCountTemplate: '共匹配 {count} / {total} 个牌号',
      emptyMessage: '当前筛选条件下暂无匹配产品牌号，请放宽过滤条件或重置筛选。',
      resetFilters: '重置筛选条件',
      colCode: '牌号 / 名称',
      colType: '工艺类型',
      colThickness: '典型厚度',
      colTransmittance: '可见光透过率',
      colUvSpec: 'UV 阻隔特性',
      colApplications: '典型应用',
      colActions: '光谱关联',
      viewSpectrumBtn: '查看实测光谱',
      addGradeBtn: '新增产品牌号',
      deleteGradeTitle: '删除此产品牌号',
      uvCutYes: 'UV-Cut',
      uvCutNo: '全波段高透',
      toastAddedGrade: '已新增产品牌号条目',
      toastDeletedGrade: '已删除产品牌号条目',
      defaultNewGradeName: '自定义光学贴合牌号',
    },
    technology: {
      sectionTag: 'Process & Materials',
      sectionTitle: 'OCA 与 OCR 全贴合核心工艺',
      sectionSubtitle:
        '根据屏幕尺寸、盖板曲率、油墨段差与产线节拍，精准匹配固态光学胶膜 (OCA) 或液态光学树脂 (OCR) 工艺。',
      featuresHeading: '核心工艺特性',
      addFeatureBtn: '添加特性',
      removeFeatureTitle: '删除特性',
      processHeading: '标准工艺制程步骤',
      stackDiagramTitle: '光学层压结构示意',
      stackGlassTitle: '盖板玻璃 (Cover Lens)',
      stackGlassSub: 'AR / AG / AF 表面光学强化镀膜',
      stackGlassSpec: 'n ≈ 1.51 · 0.55–1.1 mm',
      stackOcaSub: '固态膜层 · 高度均一厚度控制',
      stackOcaSpec: '25–250 μm · 适合平面 / 2.5D',
      stackOcrSub: '液态流平 · 优异油墨段差填充',
      stackOcrSpec: '100–350 μm · 适合 3D 曲面 / 大屏',
      stackDisplayTitle: '触控传感器 + 显示模组',
      stackDisplaySub: 'AMOLED / LTPS-LCD / 车载中控面板',
      stackDisplaySpec: '零空气间隙 · 无内部反射视差',
      tableTitle: 'OCA vs OCR 关键工程参数对比',
      addRowBtn: '新增对比行',
      colDimension: '评估维度',
      colOca: 'OCA（光学胶膜）',
      colOcr: 'OCR（液态树脂）',
      deleteRowTitle: '删除该行',
      toastAddedFeature: '已添加工艺特性',
      toastAddedRow: '已新增参数对比行',
      defaultNewFeature: '新增工艺核心优势特性',
      defaultNewRowFeature: '新增评估维度',
      defaultNewRowOca: 'OCA 表现描述',
      defaultNewRowOcr: 'OCR 表现描述',
    },
    stats: {
      addButton: '新增指标',
      deleteTitle: '删除此指标',
      defaultNewLabel: '新增光学指标',
      defaultNewNote: '点击文字直接修改指标说明',
      toastAdded: '已新增统计指标卡片',
      toastDeleted: '已删除统计指标卡片',
    },
    spectrum: {
      kpiUvA: '380 nm (UV-A)',
      kpiBlueEdge: '400 nm (紫蓝边)',
      kpiVisibleAvg: '420–780 nm 均值',
      kpiLambda50: 'λ50 截止拐点',
      kpiPointsCount: '当前采样点数',
      kpiTooltips: [
        '取距离 380 nm 最近采样点的实测透过率 (%T)，用于评估 UV-A 波段阻隔能力。',
        '取距离 400 nm 最近采样点的实测透过率 (%T)，表征蓝紫截止边界陡峭度。',
        '对 420–780 nm 可见光区间全部采样点的实测透过率取算术平均值。',
        '在 300–450 nm 过渡区间通过线性插值计算透过率恰好达到 50%T 的波长 (nm)。',
        '当前波长过滤区间 (minNm–maxNm) 内参与图表绘制的采样点总数。',
      ],
      chartXAxis: '波长 Wavelength (nm)',
      chartYAxis: '透过率 Transmittance (%T)',
      chartTooltipWl: '波长',
      chartTooltipTrans: '透过率',
      uvGuide380Label: '380 nm UV-A',
      uvGuide400Label: '400 nm 蓝紫截止线',
      controlsTitle: '光谱分析控制面板',
      chartTitleLabel: '图表标题',
      materialLabel: '材料名称',
      thicknessLabel: '膜厚 (μm)',
      minNmLabel: '起始波长 (nm)',
      maxNmLabel: '终止波长 (nm)',
      preset280Label: '280–800 nm (常规分析)',
      preset190Label: '190–800 nm (全扫描)',
      colorLabel: '曲线颜色',
      uvGuideToggle: '显示 380 / 400 nm 参考线',
      importExcelBtn: '导入 Excel / CSV',
      reloadDefaultBtn: '重载默认 data1.xlsx',
      exportXlsxBtn: '导出 .xlsx',
      exportPngBtn: '导出 PNG 图表',
      tableToggleShow: '展开光谱数据点编辑表',
      tableToggleHide: '收起光谱数据点编辑表',
      tabUvTransition: 'UV 过渡区 (370–430 nm)',
      tabAllPoints: '全部采样点',
      searchNmPlaceholder: '按波长搜索 (如 380, 400, 550)...',
      colNm: '波长 (nm)',
      colTrans: '透过率 (%T)',
      colAction: '操作',
      addPointNmPlaceholder: '波长 nm',
      addPointTransPlaceholder: '透过率 %T',
      addPointBtn: '添加 / 更新采样点',
      deletePointTitle: '删除此采样点',
      toastImported: '已成功导入光谱数据：{file}（共 {count} 个点）',
      toastReloaded: '已重新载入原始 data1.xlsx 光谱数据',
      toastExportedXlsx: '已导出当前光谱数据为 Excel (.xlsx)',
      toastExportedPng: '已导出光谱图 PNG 图像',
      toastInvalidFile: '未能识别有效光谱数据，请确认文件包含波长(nm)与透过率(%T)两列数值',
    },
    contact: {
      sectionTag: 'Contact Us',
      sectionTitle: '联系我们与技术支持',
      sectionSubtitle:
        '提交您的显示贴合工况需求，我们的光学工程团队将为您提供 OCA / OCR 选型建议与样品测试支持。',
      emailLabel: '技术咨询邮箱',
      phoneLabel: '工程热线',
      addressLabel: '光学实验中心',
      hoursLabel: '服务时间',
      formTitle: '在线技术咨询表单',
      nameLabel: '您的姓名 *',
      namePlaceholder: '例如：张工 / Alex Chen',
      emailFieldLabel: '工作邮箱 *',
      emailPlaceholder: 'name@company.com',
      companyLabel: '公司 / 机构名称',
      companyPlaceholder: '所属显示或终端制造企业（选填）',
      scenarioLabel: '意向应用领域',
      scenarioOptions: [
        '智能手机 / 平板电脑',
        '车载智慧座舱显示',
        '医疗影像与诊断设备',
        '工业控制与 HMI 面板',
        '航空航天与航海仪表',
        'AR / VR 近眼显示设备',
        'UV-Cut OCA 光学膜定制咨询',
      ],
      messageLabel: '具体贴合需求与技术参数 *',
      messagePlaceholder: '请描述屏幕尺寸、盖板形态（平面/曲面）、目标膜厚或 UV 阻隔波段要求...',
      submitBtn: '提交技术咨询',
      recordsTitle: '本地保存的咨询记录',
      clearRecordsBtn: '清空记录',
      recordsEmpty: '暂无咨询记录，提交表单后会显示在这里',
      errName: '请填写您的姓名或称呼',
      errEmailRequired: '请填写联系邮箱',
      errEmailInvalid: '请输入有效的邮箱地址格式',
      errMessage: '请简要描述您的贴合需求或光谱测试问题',
      toastIncomplete: '请完善表单必填信息后再提交',
      toastSuccessTemplate: '已收到来自 {name} 的咨询记录，我们的光学工程师将尽快与您联系',
    },
    footer: {
      navHeading: '页面导航',
      summaryHeading: '当前工作台摘要',
      currentMaterialLabel: '当前光谱材料',
      scanRangeLabel: '显示波段范围',
      emailLabel: '联系邮箱',
      openStudioBtn: '打开数据工作台',
      editEnterBtn: '开启原地编辑',
      editExitBtn: '退出编辑模式',
      backToTop: '返回顶部',
      languageHeading: '语言 / Language',
    },
    drawer: {
      title: 'FullLam 数据工作台',
      savedBadge: '已自动保存',
      unsavedBadge: '仅内存生效（存储受限）',
      closeLabel: '关闭工作台抽屉',
      editToggleOn: '原地编辑：开启',
      editToggleOff: '原地编辑：关闭',
      editingLocaleHint: '当前正在编辑语言版本',
      tabs: {
        hero: '品牌与首屏',
        benefits: '核心优势',
        applications: '应用场景',
        products: '产品组合',
        technology: '贴合工艺',
        stats: '核心指标',
        spectrum: '光谱数据',
        settings: '联系与配置',
      },
      commonLabels: {
        save: '保存',
        add: '新增',
        delete: '删除',
        url: '图片链接 (URL)',
        alt: '图片描述 (Alt)',
        upload: '本地上传',
        presets: '精选图库',
        title: '标题',
        subtitle: '副标题',
        description: '详细说明',
        badge: '徽标标签',
        category: '分类',
        metric: '核心指标',
        icon: '图标',
        name: '名称',
        label: '标签文字',
        note: '备注说明',
        value: '数值',
        suffix: '单位后缀',
        image: '配图设置',
        cancel: '取消',
        confirm: '确认',
      },
      resetCurrentLocaleBtn: '恢复当前语言默认内容',
      resetAllLocalesBtn: '恢复全站所有语言与原始光谱',
      confirmReset: '再次点击确认重置',
      exportJsonBtn: '下载全站 JSON',
      copyJsonBtn: '复制 JSON',
      importJsonBtn: '应用粘贴的 JSON',
      pasteJsonPlaceholder: '在此粘贴导出的 FullLam v2 或 v1 JSON 配置文本...',
      brandSectionTitle: '品牌标识与版权信息',
      heroSectionTitle: '首屏文案与主视觉图',
      layersSectionTitle: '四层光学叠构参数',
      benefitsSectionTitle: '核心优势卡片管理',
      comparisonSectionTitle: '传统框贴 vs 全贴合对比条目',
      applicationsSectionTitle: '行业应用场景管理',
      productsSectionTitle: '产品牌号矩阵管理',
      bondingConfigsSectionTitle: '三种典型贴合架构管理',
      technologyOcaTitle: 'OCA 固态光学胶膜配置',
      technologyOcrTitle: 'OCR 液态光学树脂配置',
      comparisonTableTitle: 'OCA / OCR 工程对比表',
      statsSectionTitle: '关键数据指标管理',
      spectrumSectionTitle: '光谱参数与导入导出',
      contactSectionTitle: '联系信息设置',
      dataBackupSectionTitle: 'JSON 导入导出与重置',
      jsonImportHint: '兼容 v2 多语言完整配置包以及 v1 单语言备份导入',
      copyJsonSuccess: '已复制全站 JSON 配置到剪贴板',
      importJsonSuccess: '已成功导入 JSON 配置',
      importJsonEmpty: '请先粘贴 JSON 配置内容',
      chooseJsonFileBtn: '从本地 JSON 文件导入',
      downloadJsonBtn: '导出为 .json 文件',
      reloadDefaultSpectrumBtn: '恢复原始 data1.xlsx 光谱',
      exportSpectrumXlsxBtn: '导出当前光谱 (.xlsx)',
      uploadSpectrumBtn: '导入 Excel / CSV 光谱',
      uvTransitionPointsTitle: 'UV 过渡区快速编辑 (370–430 nm)',
      addProductBtn: '新增牌号',
      addConfigBtn: '新增架构',
      addBenefitBtn: '新增优势',
      addApplicationBtn: '新增场景',
      addStatBtn: '新增指标',
      addRowBtn: '新增对比行',
      addLayerBtn: '新增光学层',
    },
    common: {
      editablePlaceholder: '请输入文本...',
      editableTitle: '点击原地编辑（Enter 保存 / Esc 取消）',
      editableAria: '编辑文本',
      editMultiAria: '编辑多行文本',
      imageBadgeBtn: '更换图片',
      imageEditorTitle: '编辑配图',
      imageCloseAria: '关闭图片编辑器',
      tabPresets: '精选图库',
      tabUrl: '图片 URL',
      tabUpload: '本地上传',
      urlLabel: '图片地址 (URL)',
      altLabel: '图片描述 (Alt)',
      altPlaceholder: '描述该图片展示的光学工艺或场景',
      applyUrlBtn: '应用图片链接',
      uploadTitle: '点击选择本地图片文件',
      uploadHint: '支持 PNG / JPG / WebP，建议小于 2 MB',
      toastInvalidUrl: '请输入有效的图片 URL',
      toastUpdatedImage: '已更新图片地址',
      toastInvalidImageFile: '请选择图片格式文件（PNG / JPG / WebP / SVG）',
      toastLargeImage: '图片超过 2 MB，若超出浏览器存储配额可能无法持久化',
      toastUploadedImage: '已上传本地图片：{name}',
      toastReadError: '读取本地图片失败，请重试',
      toastSwitchedPresetTemplate: '已切换为：{label}',
    },
    errorBoundary: {
      heading: '页面渲染发生异常',
      fallbackMessage: '页面渲染出现未知异常',
      reloadBtn: '刷新页面',
      resetAndReloadBtn: '重置本地数据并重载',
    },
    context: {
      saveErrorFallback: '本地持久化失败',
      saveQuotaToast: '浏览器本地存储空间已满，当前修改仅在内存中生效',
      resetCurrentLocaleToast: '已恢复当前语言版本的默认页面内容',
      resetAllLocalesToast: '已恢复全部语言默认内容与原始光谱数据',
      importSuccessToast: '已成功导入配置数据',
      importInvalidJsonShape: 'JSON 数据结构不完整或版本号不受支持（需要 v2 多语言配置或 v1 SiteData 格式）。',
      importParseError: 'JSON 格式解析失败。',
      exportJsonToast: '已导出全站 JSON 配置',
      localeSwitchedToastTemplate: '已切换至：{label}',
    },
    engineeringBrief: {
      badge: '光学工程评估',
      title: '全贴合工程决策简报',
      subtitle:
        '基于当前实测光谱与产品库参数实时汇总 UV-Cut 合规表现、胶系选型建议与叠构规格。',
      presetLabel: '评估视图',
      actionToastMap: {
        jumpToSpectrum: '已定位至实测光谱工作台',
        openDataStudio: '已打开数据工作台',
        filterProductsUvCut: '已筛选支持 UV-Cut 防护的牌号',
        switchTechTab: '已切换至工艺对比区',
        switchLocale: '已切换语言视图',
      },
    },
    diagrams: {
      heroStack: {
        explodedBtn: '分解视图',
        bondedBtn: '贴合状态',
        uvRayLabel: '380 nm UV-A 吸收阻断',
        visRayLabel: '550 nm 可见光无损穿透',
        airLabel: '装配间隙',
        indexMatchLabel: '折射率匹配 n ≈ 1.48',
        svgAriaLabel: '全贴合四层光学叠构等轴测示意图，展示 380 nm 紫外阻断与 550 nm 可见光穿透路径',
      },
      fresnel: {
        angleLabel: '入射角 θᵢ',
        totalReflectionLabel: '总反射损耗',
        internalLossLabel: '内部界面损耗',
        parallaxLabel: '触控视差 Δx',
        contrastAdvantageLabel: '内部对比度增益',
        incidentRay: '入射光',
        reflectedRay: '菲涅尔反射',
        transmittedRay: '透射光路',
        airGapLabel: '空气间隙 n=1.00',
        ocaLayerLabel: 'OCA/OCR n=1.48',
        coverGlassShort: '盖板玻璃 n=1.52',
        touchShort: '触控层 n=1.50',
        panelShort: '显示面板',
        conventionalAria: '传统框贴光学截面图，展示空气间隙引起的多次菲涅尔反射与触控视差',
        bondedAria: '全贴合光学截面图，展示折射率匹配消除了内部反射与触控视差',
      },
      ocaOcr: {
        ocaTitle: 'OCA 真空层压与脱泡工艺截面',
        ocrTitle: 'OCR 曲面点胶与 UV 固化截面',
        vacuumForce: '真空压合 P_vac',
        autoclaveLabel: '高压脱泡釜',
        inkStepLabel: 'BM 油墨段差',
        releaseLiner: '离型膜剥离',
        uvCureLamp: '365 nm UV-LED 固化',
        dispenseNozzle: '精密涂布喷嘴',
        curvedGlass: '3D 曲面盖板',
        gapFillLabel: '无气泡段差填充',
        uniformityLabel: '±2 μm 膜厚均一性',
        stepHint: '点击或切换下方工艺阶段高亮对应区域',
        ocaAria: 'OCA 固态胶膜真空贴合与高压脱泡工艺原理图',
        ocrAria: 'OCR 液态光学树脂曲面点胶流平与 365 nm UV 固化原理图',
      },
      bondingMini: {
        c1Label: '25 μm UV-Cut 超薄栈',
        c2Label: 'BM 油墨段差填充栈',
        c3Label: '3D 曲面 OCR 流平栈',
      },
      spectrumEnhanced: {
        compareRefToggle: '叠加标准 OCA 参考曲线',
        refDatasetLabel: '标准高透 OCA（无 UV-Cut）',
        lambda50Marker: 'λ50 截止拐点',
        uvcBand: 'UV-C',
        uvbBand: 'UV-B',
        uvaBand: 'UV-A',
        visBand: '可见光谱 VIS (380–780 nm)',
        nirBand: 'NIR',
        ribbonCaption: '电磁波谱分段比例标尺',
      },
    },
  },

  en: {
    pageTitle: 'FullLam — Optical Full Lamination & UV-Cut Spectrum Workbench',
    nav: {
      brandSublabel: 'Optical Bonding Lab',
      home: 'Home',
      benefits: 'Benefits',
      applications: 'Applications',
      products: 'Products',
      technology: 'Technology',
      spectrum: 'Spectrum Lab',
      contact: 'Contact',
      editEnter: 'Edit Mode',
      editExit: 'Exit Edit',
      dataStudio: 'Data Studio',
      languageLabel: 'Select language',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      ariaNav: 'Primary navigation',
      skipToMain: 'Skip to main content',
    },
    editBanner: {
      activeMessage:
        'Edit mode active: click any highlighted text or image to edit inline. All changes auto-save locally.',
      openStudio: 'Open Data Studio',
      exportJson: 'Export JSON',
      resetLabel: 'Reset Defaults',
      confirmPrompt: 'Clear all local edits?',
      confirmYes: 'Confirm Reset',
      confirmCancel: 'Cancel',
      exitEdit: 'Exit Edit',
      editingLocaleLabel: 'Editing locale',
    },
    hero: {
      metricLabels: ['Visible Transmittance', 'Refractive Index Match', 'Optical Parallax'],
      stackTitle: '4-Layer Optical Bonding Stack',
      stackHint: 'Hover each layer to inspect its optical role',
      layerFields: {
        thickness: 'Thickness',
        material: 'Material',
        role: 'Optical Role',
      },
      quickJumpProducts: 'Explore OCA / OCR Grades',
      quickJumpSpectrum: 'Open UV-Cut Spectrum Lab',
    },
    benefits: {
      sectionTag: 'Core Advantages',
      sectionTitle: 'Why Full Lamination Matters',
      sectionSubtitle:
        'Index-matched optical bonding eliminates internal air gaps to elevate contrast, touch precision, and environmental durability across every display stack.',
      addButton: 'Add Benefit Card',
      deleteTitle: 'Delete this benefit',
      defaultNewTitle: 'New Optical Benefit',
      defaultNewMetric: 'Key Metric',
      defaultNewDesc: 'Click to edit this optical bonding advantage description.',
      toastAdded: 'Added new benefit card — click text to edit inline',
      toastDeleted: 'Deleted benefit card',
      comparisonHeading: 'Optical Interface Comparison: Air-Gap vs. Full Lamination',
      airGapDiagramLabel: 'Air gap induces multi-interface Fresnel reflection loss',
      bondedDiagramLabel: 'Index-matched optical coupling with zero internal air interface',
      addBulletLabel: 'Add Bullet',
      removeBulletTitle: 'Remove bullet',
      defaultNewBullet: 'New comparison point',
    },
    applications: {
      sectionTag: 'Applications',
      sectionTitle: 'Industry Applications',
      sectionSubtitle:
        'From ultra-thin handhelds to automotive cockpits, surgical monitors, and avionics displays, optical bonding ensures crisp readability under demanding conditions.',
      addButton: 'Add Application',
      deleteTitle: 'Delete this application',
      addTagButton: 'Add Tag',
      removeTagTitle: 'Remove tag',
      defaultNewTitle: 'New Display Application',
      defaultNewCategory: 'Emerging Sector',
      defaultNewDesc: 'Click to edit how optical bonding delivers value in this application.',
      defaultNewTag: 'High Reliability',
      toastAdded: 'Added new application card',
      toastDeleted: 'Deleted application card',
    },
    products: {
      sectionTag: 'Product Portfolio',
      sectionTitle: 'OCA / OCR Portfolio & Grade Selector',
      sectionSubtitle:
        'Engineered optical clear adhesive films and liquid resins covering ultra-thin UV-Cut protection, ink-step gap filling, and curved automotive bonding.',
      exemplarNote: 'Exemplar engineering matrix — customizable in Edit Mode or Data Studio',
      configsTitle: 'Three Proven Bonding Configurations',
      recommendedGradeLabel: 'Recommended Grade',
      finderTitle: 'Interactive Grade Finder',
      filterAll: 'All Types',
      filterOca: 'OCA Film',
      filterOcr: 'OCR Resin',
      uvOnlyLabel: 'UV-Cut Only',
      searchPlaceholder: 'Search grade code, chemistry, or application...',
      resultCountTemplate: 'Showing {count} of {total} grades',
      emptyMessage: 'No adhesive grades match the active filters. Try clearing or adjusting your criteria.',
      resetFilters: 'Reset Filters',
      colCode: 'Grade / Name',
      colType: 'Type',
      colThickness: 'Thickness',
      colTransmittance: 'Transmittance',
      colUvSpec: 'UV Protection',
      colApplications: 'Target Applications',
      colActions: 'Spectrum',
      viewSpectrumBtn: 'View Measured Spectrum',
      addGradeBtn: 'Add Grade',
      deleteGradeTitle: 'Delete this grade',
      uvCutYes: 'UV-Cut',
      uvCutNo: 'Broadband Clear',
      toastAddedGrade: 'Added new product grade',
      toastDeletedGrade: 'Deleted product grade',
      defaultNewGradeName: 'Custom Optical Grade',
    },
    technology: {
      sectionTag: 'Process & Materials',
      sectionTitle: 'OCA vs. OCR Bonding Technologies',
      sectionSubtitle:
        'Select solid Optical Clear Adhesive (OCA) films or curable Optical Clear Resin (OCR) based on panel size, 3D curvature, ink-step height, and takt time.',
      featuresHeading: 'Key Material Characteristics',
      addFeatureBtn: 'Add Feature',
      removeFeatureTitle: 'Remove feature',
      processHeading: 'Standard Bonding Process Flow',
      stackDiagramTitle: 'Optical Stack Architecture',
      stackGlassTitle: 'Cover Glass (Cover Lens)',
      stackGlassSub: 'AR / AG / AF surface optical coatings',
      stackGlassSpec: 'n ≈ 1.51 · 0.55–1.1 mm',
      stackOcaSub: 'Solid film · Tight thickness uniformity',
      stackOcaSpec: '25–250 μm · Ideal for flat / 2.5D',
      stackOcrSub: 'Liquid leveling · Superior step filling',
      stackOcrSpec: '100–350 μm · Ideal for 3D / large panels',
      stackDisplayTitle: 'Touch Sensor + Display Panel',
      stackDisplaySub: 'AMOLED / LTPS-LCD / Automotive CID',
      stackDisplaySpec: 'Zero air gap · Parallax-free clarity',
      tableTitle: 'OCA vs. OCR Engineering Comparison',
      addRowBtn: 'Add Row',
      colDimension: 'Parameter',
      colOca: 'OCA (Solid Film)',
      colOcr: 'OCR (Liquid Resin)',
      deleteRowTitle: 'Delete row',
      toastAddedFeature: 'Added characteristic item',
      toastAddedRow: 'Added comparison row',
      defaultNewFeature: 'New process advantage',
      defaultNewRowFeature: 'New Parameter',
      defaultNewRowOca: 'OCA performance',
      defaultNewRowOcr: 'OCR performance',
    },
    stats: {
      addButton: 'Add Metric',
      deleteTitle: 'Delete this metric',
      defaultNewLabel: 'New Optical Metric',
      defaultNewNote: 'Click text to edit metric note',
      toastAdded: 'Added stat card',
      toastDeleted: 'Deleted stat card',
    },
    spectrum: {
      kpiUvA: '380 nm (UV-A)',
      kpiBlueEdge: '400 nm (Blue-Violet)',
      kpiVisibleAvg: '420–780 nm Avg',
      kpiLambda50: 'λ50 Cutoff Edge',
      kpiPointsCount: 'Sample Points',
      kpiTooltips: [
        'Measured transmittance (%T) at the sample point nearest to 380 nm to evaluate UV-A rejection.',
        'Measured transmittance (%T) at the sample point nearest to 400 nm indicating blue-violet cutoff sharpness.',
        'Arithmetic mean of measured transmittance (%T) across all sample points between 420 nm and 780 nm.',
        'Wavelength (nm) where transmittance crosses 50%T, computed via linear interpolation in the 300–450 nm band.',
        'Total number of measured spectrum points within the active minNm–maxNm display range.',
      ],
      chartXAxis: 'Wavelength (nm)',
      chartYAxis: 'Transmittance (%T)',
      chartTooltipWl: 'Wavelength',
      chartTooltipTrans: 'Transmittance',
      uvGuide380Label: '380 nm UV-A',
      uvGuide400Label: '400 nm Cutoff',
      controlsTitle: 'Spectrum Analysis Controls',
      chartTitleLabel: 'Chart Title',
      materialLabel: 'Material Name',
      thicknessLabel: 'Thickness (μm)',
      minNmLabel: 'Min Wavelength (nm)',
      maxNmLabel: 'Max Wavelength (nm)',
      preset280Label: '280–800 nm (Standard)',
      preset190Label: '190–800 nm (Full Scan)',
      colorLabel: 'Curve Color',
      uvGuideToggle: 'Show 380 / 400 nm reference lines',
      importExcelBtn: 'Import Excel / CSV',
      reloadDefaultBtn: 'Reload data1.xlsx',
      exportXlsxBtn: 'Export .xlsx',
      exportPngBtn: 'Export PNG',
      tableToggleShow: 'Show Spectrum Data Editor',
      tableToggleHide: 'Hide Spectrum Data Editor',
      tabUvTransition: 'UV Transition (370–430 nm)',
      tabAllPoints: 'All Points',
      searchNmPlaceholder: 'Filter by wavelength (e.g. 380, 400, 550)...',
      colNm: 'Wavelength (nm)',
      colTrans: 'Transmittance (%T)',
      colAction: 'Action',
      addPointNmPlaceholder: 'nm',
      addPointTransPlaceholder: '%T',
      addPointBtn: 'Add / Update Point',
      deletePointTitle: 'Delete point',
      toastImported: 'Imported spectrum: {file} ({count} points)',
      toastReloaded: 'Reloaded baseline data1.xlsx spectrum',
      toastExportedXlsx: 'Exported spectrum dataset as Excel (.xlsx)',
      toastExportedPng: 'Exported spectrum chart as PNG',
      toastInvalidFile: 'No valid spectrum columns found. Ensure wavelength (nm) and %T columns exist.',
    },
    contact: {
      sectionTag: 'Contact Us',
      sectionTitle: 'Engineering Support & Sample Requests',
      sectionSubtitle:
        'Share your display stack geometry, environmental specs, or UV-cut requirements. Our optical bonding engineers will respond with grade recommendations.',
      emailLabel: 'Engineering Email',
      phoneLabel: 'Direct Line',
      addressLabel: 'Optical Lab',
      hoursLabel: 'Support Hours',
      formTitle: 'Technical Inquiry Form',
      nameLabel: 'Your Name *',
      namePlaceholder: 'e.g., Alex Chen',
      emailFieldLabel: 'Work Email *',
      emailPlaceholder: 'name@company.com',
      companyLabel: 'Company / Organization',
      companyPlaceholder: 'Display or OEM organization (optional)',
      scenarioLabel: 'Target Application',
      scenarioOptions: [
        'Smartphones & Tablets',
        'Automotive Smart Cockpit',
        'Medical Imaging & Diagnostics',
        'Industrial Control & HMI',
        'Aerospace & Marine Avionics',
        'AR / VR Near-Eye Optics',
        'Custom UV-Cut OCA Film Inquiry',
      ],
      messageLabel: 'Bonding Stack & Optical Requirements *',
      messagePlaceholder:
        'Describe display diagonal, cover geometry (flat/curved), target thickness, or UV-cut wavelength...',
      submitBtn: 'Submit Inquiry',
      recordsTitle: 'Saved Local Inquiries',
      clearRecordsBtn: 'Clear Records',
      recordsEmpty: 'No inquiries yet. Submitted forms will appear here.',
      errName: 'Please enter your name',
      errEmailRequired: 'Please enter your work email',
      errEmailInvalid: 'Please enter a valid email address',
      errMessage: 'Please describe your bonding requirements or spectrum inquiry',
      toastIncomplete: 'Please complete all required fields before submitting',
      toastSuccessTemplate: 'Inquiry saved for {name}. Our optical engineers will reach out shortly.',
    },
    footer: {
      navHeading: 'Navigation',
      summaryHeading: 'Workbench Summary',
      currentMaterialLabel: 'Active Material',
      scanRangeLabel: 'Wavelength Range',
      emailLabel: 'Contact Email',
      openStudioBtn: 'Open Data Studio',
      editEnterBtn: 'Enter Edit Mode',
      editExitBtn: 'Exit Edit Mode',
      backToTop: 'Back to Top',
      languageHeading: 'Language',
    },
    drawer: {
      title: 'FullLam Data Studio',
      savedBadge: 'Auto-saved',
      unsavedBadge: 'In-memory only (quota limit)',
      closeLabel: 'Close Data Studio drawer',
      editToggleOn: 'Inline Edit: ON',
      editToggleOff: 'Inline Edit: OFF',
      editingLocaleHint: 'Editing locale',
      tabs: {
        hero: 'Brand & Hero',
        benefits: 'Benefits',
        applications: 'Applications',
        products: 'Products',
        technology: 'Technology',
        stats: 'Key Metrics',
        spectrum: 'Spectrum',
        settings: 'Settings',
      },
      commonLabels: {
        save: 'Save',
        add: 'Add',
        delete: 'Delete',
        url: 'Image URL',
        alt: 'Alt Description',
        upload: 'Upload File',
        presets: 'Curated Presets',
        title: 'Title',
        subtitle: 'Subtitle',
        description: 'Description',
        badge: 'Badge',
        category: 'Category',
        metric: 'Metric',
        icon: 'Icon',
        name: 'Name',
        label: 'Label',
        note: 'Note',
        value: 'Value',
        suffix: 'Suffix',
        image: 'Image',
        cancel: 'Cancel',
        confirm: 'Confirm',
      },
      resetCurrentLocaleBtn: 'Reset Current Locale',
      resetAllLocalesBtn: 'Reset All Locales & Spectrum',
      confirmReset: 'Click again to confirm',
      exportJsonBtn: 'Download JSON',
      copyJsonBtn: 'Copy JSON',
      importJsonBtn: 'Apply Pasted JSON',
      pasteJsonPlaceholder: 'Paste exported FullLam v2 or v1 JSON payload here...',
      brandSectionTitle: 'Brand Identity & Copyright',
      heroSectionTitle: 'Hero Copy & Key Visual',
      layersSectionTitle: '4-Layer Optical Stack',
      benefitsSectionTitle: 'Core Benefits Cards',
      comparisonSectionTitle: 'Air-Gap vs. Full Lamination Bullets',
      applicationsSectionTitle: 'Application Scenarios',
      productsSectionTitle: 'OCA / OCR Grade Matrix',
      bondingConfigsSectionTitle: 'Bonding Configurations (01–03)',
      technologyOcaTitle: 'OCA Solid Film Configuration',
      technologyOcrTitle: 'OCR Liquid Resin Configuration',
      comparisonTableTitle: 'OCA vs. OCR Comparison Table',
      statsSectionTitle: 'Key Performance Metrics',
      spectrumSectionTitle: 'Spectrum Configuration & I/O',
      contactSectionTitle: 'Contact Details',
      dataBackupSectionTitle: 'JSON Backup, Import & Reset',
      jsonImportHint: 'Supports both v2 multilingual store JSON and legacy v1 SiteData JSON',
      copyJsonSuccess: 'Copied site JSON configuration to clipboard',
      importJsonSuccess: 'Successfully imported JSON configuration',
      importJsonEmpty: 'Please paste JSON content first',
      chooseJsonFileBtn: 'Import from .json File',
      downloadJsonBtn: 'Export .json File',
      reloadDefaultSpectrumBtn: 'Restore Baseline data1.xlsx',
      exportSpectrumXlsxBtn: 'Export Spectrum (.xlsx)',
      uploadSpectrumBtn: 'Import Excel / CSV',
      uvTransitionPointsTitle: 'UV Transition Quick Editor (370–430 nm)',
      addProductBtn: 'Add Grade',
      addConfigBtn: 'Add Config',
      addBenefitBtn: 'Add Benefit',
      addApplicationBtn: 'Add Application',
      addStatBtn: 'Add Metric',
      addRowBtn: 'Add Row',
      addLayerBtn: 'Add Layer',
    },
    common: {
      editablePlaceholder: 'Enter text...',
      editableTitle: 'Click to edit inline (Enter to save / Esc to cancel)',
      editableAria: 'Edit text',
      editMultiAria: 'Edit multiline text',
      imageBadgeBtn: 'Change Image',
      imageEditorTitle: 'Edit Image',
      imageCloseAria: 'Close image editor',
      tabPresets: 'Presets',
      tabUrl: 'Image URL',
      tabUpload: 'Upload',
      urlLabel: 'Image Address (URL)',
      altLabel: 'Image Description (Alt)',
      altPlaceholder: 'Describe the optical process or display application',
      applyUrlBtn: 'Apply Image URL',
      uploadTitle: 'Click to choose local image',
      uploadHint: 'PNG / JPG / WebP supported, recommended < 2 MB',
      toastInvalidUrl: 'Please enter a valid image URL',
      toastUpdatedImage: 'Updated image URL',
      toastInvalidImageFile: 'Please select a valid image file (PNG / JPG / WebP / SVG)',
      toastLargeImage: 'Image exceeds 2 MB and may exceed browser localStorage quota',
      toastUploadedImage: 'Uploaded local image: {name}',
      toastReadError: 'Failed to read local image file, please try again',
      toastSwitchedPresetTemplate: 'Switched image to: {label}',
    },
    errorBoundary: {
      heading: 'Unexpected Rendering Error',
      fallbackMessage: 'An unexpected error occurred while rendering the page.',
      reloadBtn: 'Reload Page',
      resetAndReloadBtn: 'Reset Local Data & Reload',
    },
    context: {
      saveErrorFallback: 'Failed to persist data locally',
      saveQuotaToast: 'Browser localStorage quota exceeded; changes kept in memory only',
      resetCurrentLocaleToast: 'Restored default content for the active locale',
      resetAllLocalesToast: 'Restored default content for all locales and baseline spectrum',
      importSuccessToast: 'Configuration imported successfully',
      importInvalidJsonShape:
        'Invalid JSON structure or unsupported schema version (requires v2 LocalizedSiteStore or v1 SiteData).',
      importParseError: 'Failed to parse JSON input.',
      exportJsonToast: 'Exported full site JSON configuration',
      localeSwitchedToastTemplate: 'Switched language to: {label}',
    },
    engineeringBrief: {
      badge: 'Optical Diagnostics',
      title: 'Optical Engineering Brief',
      subtitle:
        'Live engineering summaries synthesized from active spectrophotometer data, product grades, and optical stack specifications.',
      presetLabel: 'Report View',
      actionToastMap: {
        jumpToSpectrum: 'Jumped to Spectrum Workbench',
        openDataStudio: 'Opened Data Studio',
        filterProductsUvCut: 'Filtered UV-Cut optical grades',
        switchTechTab: 'Scrolled to OCA / OCR technology comparison',
        switchLocale: 'Switched language view',
      },
    },
    diagrams: {
      heroStack: {
        explodedBtn: 'Exploded',
        bondedBtn: 'Bonded',
        uvRayLabel: '380 nm UV-A Absorbed',
        visRayLabel: '550 nm Visible Clear Pass',
        airLabel: 'Assembly Gap',
        indexMatchLabel: 'Index Matched n ≈ 1.48',
        svgAriaLabel:
          'Isometric 4-layer optical bonding stack showing 380 nm UV-A attenuation and 550 nm visible light transmission',
      },
      fresnel: {
        angleLabel: 'Incidence θᵢ',
        totalReflectionLabel: 'Total Reflection',
        internalLossLabel: 'Internal Loss',
        parallaxLabel: 'Touch Parallax Δx',
        contrastAdvantageLabel: 'Internal Contrast Gain',
        incidentRay: 'Incident',
        reflectedRay: 'Fresnel Loss',
        transmittedRay: 'Transmitted',
        airGapLabel: 'Air Gap n=1.00',
        ocaLayerLabel: 'OCA/OCR n=1.48',
        coverGlassShort: 'Cover Glass n=1.52',
        touchShort: 'Touch Sensor n=1.50',
        panelShort: 'Display Panel',
        conventionalAria:
          'Conventional air-gap cross-section showing multi-interface Fresnel reflections and touch parallax',
        bondedAria:
          'Full-lamination cross-section showing index-matched optical coupling with near-zero internal loss and zero parallax',
      },
      ocaOcr: {
        ocaTitle: 'OCA Vacuum Lamination & Autoclave Cross-Section',
        ocrTitle: 'OCR Curved Dispense & 365 nm UV Cure Cross-Section',
        vacuumForce: 'Vacuum Force P_vac',
        autoclaveLabel: 'Autoclave Dewave',
        inkStepLabel: 'BM Ink Step',
        releaseLiner: 'Release Liner Peel',
        uvCureLamp: '365 nm UV-LED Array',
        dispenseNozzle: 'Precision Dispense Nozzle',
        curvedGlass: '3D Curved Cover Lens',
        gapFillLabel: 'Void-Free Step Fill',
        uniformityLabel: '±2 μm Uniformity',
        stepHint: 'Select a process stage below to highlight its active zone',
        ocaAria:
          'OCA solid film lamination diagram illustrating release peel, vacuum bonding, and autoclave bubble removal',
        ocrAria:
          'OCR liquid resin diagram illustrating curved glass dispensing, conformal step filling, and 365 nm UV curing',
      },
      bondingMini: {
        c1Label: '25 μm UV-Cut Ultra-Thin',
        c2Label: 'BM Ink-Step Gap Fill',
        c3Label: '3D Curved OCR Conformal',
      },
      spectrumEnhanced: {
        compareRefToggle: 'Overlay Standard Clear OCA Reference',
        refDatasetLabel: 'Standard Clear OCA (No UV-Cut)',
        lambda50Marker: 'λ50 Cutoff',
        uvcBand: 'UV-C',
        uvbBand: 'UV-B',
        uvaBand: 'UV-A',
        visBand: 'Visible Spectrum VIS (380–780 nm)',
        nirBand: 'NIR',
        ribbonCaption: 'Proportional Electromagnetic Band Scale',
      },
    },
  },

  ja: {
    pageTitle: 'FullLam — 光学フルラミネーション技術・分光透過率ラボ',
    nav: {
      brandSublabel: 'Optical Bonding Lab',
      home: 'ホーム',
      benefits: '導入メリット',
      applications: '適用分野',
      products: '製品ラインナップ',
      technology: '接合プロセス',
      spectrum: '分光ラボ',
      contact: 'お問い合わせ',
      editEnter: '編集モード',
      editExit: '編集終了',
      dataStudio: 'データスタジオ',
      languageLabel: '言語切替',
      menuOpen: 'ナビゲーションを開く',
      menuClose: 'ナビゲーションを閉じる',
      ariaNav: 'メインナビゲーション',
      skipToMain: 'メインコンテンツへ移動',
    },
    editBanner: {
      activeMessage:
        '編集モード有効：ハイライトされたテキストや画像をクリックして直接編集できます（変更は自動保存）。',
      openStudio: 'データスタジオを開く',
      exportJson: 'JSON 書出',
      resetLabel: '初期値に戻す',
      confirmPrompt: 'ローカル変更をすべて初期化しますか？',
      confirmYes: '初期化を実行',
      confirmCancel: 'キャンセル',
      exitEdit: '編集終了',
      editingLocaleLabel: '編集中ロケール',
    },
    hero: {
      metricLabels: ['可視光透過率', '屈折率マッチング', '光学視差'],
      stackTitle: 'フルラミネーション 4層光学積層構造',
      stackHint: '各層にカーソルを合わせて光学的役割を確認',
      layerFields: {
        thickness: '代表厚み',
        material: '代表材料',
        role: '光学的役割',
      },
      quickJumpProducts: 'OCA / OCR 製品一覧へ',
      quickJumpSpectrum: 'UV-Cut 分光データを見る',
    },
    benefits: {
      sectionTag: 'Core Advantages',
      sectionTitle: 'フルラミネーションの中核的メリット',
      sectionSubtitle:
        '屈折率整合した光学透明粘着剤・樹脂により空気層を排除し、視認性・タッチ精度・耐環境性を飛躍的に向上させます。',
      addButton: 'メリットを追加',
      deleteTitle: 'この項目を削除',
      defaultNewTitle: '新規光学メリット',
      defaultNewMetric: '主要指標',
      defaultNewDesc: 'クリックしてフルラミネーションの優位性説明を編集できます。',
      toastAdded: 'メリットカードを追加しました',
      toastDeleted: 'メリットカードを削除しました',
      comparisonHeading: '光学界面比較：エアギャップ構造 vs フルラミネーション',
      airGapDiagramLabel: '空気層による多重フレネル反射ロス',
      bondedDiagramLabel: '屈折率整合による光学カップリング（内部空気界面ゼロ）',
      addBulletLabel: '比較項目を追加',
      removeBulletTitle: '項目を削除',
      defaultNewBullet: '新規比較ポイント',
    },
    applications: {
      sectionTag: 'Applications',
      sectionTitle: '主要適用分野',
      sectionSubtitle:
        '薄型モバイル端末から車載コックピット、医療用診断モニタ、航空計器まで、過酷な環境下で高い視認性を実現します。',
      addButton: '適用分野を追加',
      deleteTitle: 'この適用分野を削除',
      addTagButton: 'タグを追加',
      removeTagTitle: 'タグを削除',
      defaultNewTitle: '新規ディスプレイ応用分野',
      defaultNewCategory: '先端産業',
      defaultNewDesc: 'クリックして本分野における光学接合の利点を編集できます。',
      defaultNewTag: '高信頼性',
      toastAdded: '適用分野カードを追加しました',
      toastDeleted: '適用分野カードを削除しました',
    },
    products: {
      sectionTag: 'Product Portfolio',
      sectionTitle: 'OCA / OCR 製品ラインナップ・選定ガイド',
      sectionSubtitle:
        '極薄 UV-Cut 光学粘着フィルムから曲面・段差追従性に優れた液状光学樹脂まで、多様なモジュール構成に対応します。',
      exemplarNote: '代表グレード仕様マトリクス（編集モード・データスタジオで編集可能）',
      configsTitle: '3つの代表的な光学貼合アーキテクチャ',
      recommendedGradeLabel: '推奨グレード',
      finderTitle: 'インタラクティブ製品検索',
      filterAll: 'すべて',
      filterOca: 'OCA フィルム',
      filterOcr: 'OCR 液状樹脂',
      uvOnlyLabel: 'UV-Cut 対応のみ',
      searchPlaceholder: '型番・樹脂系・用途で検索...',
      resultCountTemplate: '{total} 件中 {count} 件表示',
      emptyMessage: '条件に一致するグレードがありません。フィルタを調整またはリセットしてください。',
      resetFilters: 'フィルタをリセット',
      colCode: '型番 / 製品名',
      colType: '種別',
      colThickness: '代表厚み',
      colTransmittance: '可視光透過率',
      colUvSpec: 'UV 遮蔽特性',
      colApplications: '主な用途',
      colActions: '分光連携',
      viewSpectrumBtn: '実測スペクトルを見る',
      addGradeBtn: '製品グレードを追加',
      deleteGradeTitle: 'このグレードを削除',
      uvCutYes: 'UV-Cut',
      uvCutNo: '全帯域高透過',
      toastAddedGrade: '製品グレードを追加しました',
      toastDeletedGrade: '製品グレードを削除しました',
      defaultNewGradeName: 'カスタム光学グレード',
    },
    technology: {
      sectionTag: 'Process & Materials',
      sectionTitle: 'OCA と OCR のプロセス技術比較',
      sectionSubtitle:
        'パネルサイズ、3D 曲面形状、額縁印刷段差、タクトタイムに応じて、シート状 OCA と液状 OCR を最適に選定します。',
      featuresHeading: '主な材料・プロセス特性',
      addFeatureBtn: '特性を追加',
      removeFeatureTitle: '特性を削除',
      processHeading: '標準貼合プロセスフロー',
      stackDiagramTitle: '光学積層モデル図',
      stackGlassTitle: 'カバーガラス (Cover Lens)',
      stackGlassSub: 'AR / AG / AF 表面光学コーティング',
      stackGlassSpec: 'n ≈ 1.51 · 0.55–1.1 mm',
      stackOcaSub: '固体シート · 高精度な膜厚均一性',
      stackOcaSpec: '25–250 μm · 平面 / 2.5D 最適',
      stackOcrSub: '液状レベリング · 優れた段差充填性',
      stackOcrSpec: '100–350 μm · 3D 曲面 / 大型画面最適',
      stackDisplayTitle: 'タッチセンサ + 表示パネル',
      stackDisplaySub: 'AMOLED / LTPS-LCD / 車載ディスプレイ',
      stackDisplaySpec: 'エアギャップゼロ · 視差抑制',
      tableTitle: 'OCA vs OCR エンジニアリング比較表',
      addRowBtn: '比較行を追加',
      colDimension: '評価項目',
      colOca: 'OCA（光学粘着フィルム）',
      colOcr: 'OCR（液状光学樹脂）',
      deleteRowTitle: '行を削除',
      toastAddedFeature: 'プロセス特性を追加しました',
      toastAddedRow: '比較行を追加しました',
      defaultNewFeature: '新規プロセス特性',
      defaultNewRowFeature: '新規評価項目',
      defaultNewRowOca: 'OCA の特性',
      defaultNewRowOcr: 'OCR の特性',
    },
    stats: {
      addButton: '指標を追加',
      deleteTitle: 'この指標を削除',
      defaultNewLabel: '新規光学指標',
      defaultNewNote: 'クリックして注記を編集',
      toastAdded: '指標カードを追加しました',
      toastDeleted: '指標カードを削除しました',
    },
    spectrum: {
      kpiUvA: '380 nm (UV-A)',
      kpiBlueEdge: '400 nm (青紫境界)',
      kpiVisibleAvg: '420–780 nm 平均',
      kpiLambda50: 'λ50 カットオフ波長',
      kpiPointsCount: '表示ポイント数',
      kpiTooltips: [
        '380 nm に最も近い実測ポイントの透過率 (%T) を取得し、UV-A 遮蔽性能を評価します。',
        '400 nm に最も近い実測ポイントの透過率 (%T) で、青紫境界のカットオフ急峻性を示します。',
        '420–780 nm の可視光帯域に含まれる全測定ポイントの算術平均透過率です。',
        '300–450 nm 遷移域における線形補間により、透過率が 50%T に達する波長 (nm) を算出します。',
        '現在の表示波長範囲 (minNm–maxNm) 内に含まれる有効測定ポイントの総数です。',
      ],
      chartXAxis: '波長 Wavelength (nm)',
      chartYAxis: '透過率 Transmittance (%T)',
      chartTooltipWl: '波長',
      chartTooltipTrans: '透過率',
      uvGuide380Label: '380 nm UV-A',
      uvGuide400Label: '400 nm 境界',
      controlsTitle: '分光スペクトル解析パネル',
      chartTitleLabel: 'グラフタイトル',
      materialLabel: '測定サンプル名',
      thicknessLabel: '膜厚 (μm)',
      minNmLabel: '開始波長 (nm)',
      maxNmLabel: '終了波長 (nm)',
      preset280Label: '280–800 nm（標準評価）',
      preset190Label: '190–800 nm（全波長）',
      colorLabel: 'ライン色',
      uvGuideToggle: '380 / 400 nm 基準線を表示',
      importExcelBtn: 'Excel / CSV 読込',
      reloadDefaultBtn: 'data1.xlsx を再読込',
      exportXlsxBtn: '.xlsx 書出',
      exportPngBtn: 'PNG 画像保存',
      tableToggleShow: 'スペクトルデータ表を展開',
      tableToggleHide: 'スペクトルデータ表を閉じる',
      tabUvTransition: 'UV 遷移領域 (370–430 nm)',
      tabAllPoints: '全測定点',
      searchNmPlaceholder: '波長で検索 (例: 380, 400, 550)...',
      colNm: '波長 (nm)',
      colTrans: '透過率 (%T)',
      colAction: '操作',
      addPointNmPlaceholder: '波長 nm',
      addPointTransPlaceholder: '透過率 %T',
      addPointBtn: '追加 / 更新',
      deletePointTitle: 'この測定点を削除',
      toastImported: '分光データを読み込みました：{file}（{count} 点）',
      toastReloaded: '初期データ data1.xlsx を再読み込みしました',
      toastExportedXlsx: '分光データを Excel (.xlsx) で書き出しました',
      toastExportedPng: 'スペクトルグラフを PNG で保存しました',
      toastInvalidFile: '有効な分光データ列（波長 nm・透過率 %T）が見つかりませんでした',
    },
    contact: {
      sectionTag: 'Contact Us',
      sectionTitle: '技術相談・サンプル評価のご依頼',
      sectionSubtitle:
        'ディスプレイ積層構成や要求光学特性をお知らせください。光学エンジニアが最適な OCA / OCR グレードと貼合条件をご提案します。',
      emailLabel: '技術窓口メール',
      phoneLabel: '代表電話',
      addressLabel: '光学ラボ所在地',
      hoursLabel: '対応時間',
      formTitle: '技術お問い合わせフォーム',
      nameLabel: 'お名前 *',
      namePlaceholder: '例：佐藤 健太',
      emailFieldLabel: 'メールアドレス *',
      emailPlaceholder: 'name@company.co.jp',
      companyLabel: '貴社名・組織名',
      companyPlaceholder: '会社名または研究機関名（任意）',
      scenarioLabel: '対象アプリケーション',
      scenarioOptions: [
        'スマートフォン / タブレット',
        '車載スマートコックピット',
        '医療用画像診断モニタ',
        '産業用 HMI・制御パネル',
        '航空宇宙・船舶計器',
        'AR / VR 近眼光学モジュール',
        'UV-Cut OCA カスタム仕様相談',
      ],
      messageLabel: 'ご要望・光学仕様 *',
      messagePlaceholder: '画面サイズ、カバー形状（平面/曲面）、目標膜厚、UV カット波長などをご記入ください...',
      submitBtn: '送信する',
      recordsTitle: 'ローカル保存された送信履歴',
      clearRecordsBtn: '履歴をクリア',
      recordsEmpty: '送信履歴はまだありません。送信するとここに表示されます。',
      errName: 'お名前をご入力ください',
      errEmailRequired: 'メールアドレスをご入力ください',
      errEmailInvalid: '正しいメールアドレス形式で入力してください',
      errMessage: 'ご相談内容をご入力ください',
      toastIncomplete: '必須項目をご入力のうえ送信してください',
      toastSuccessTemplate: '{name} 様のお問い合わせを保存しました。担当者より折り返しご連絡いたします。',
    },
    footer: {
      navHeading: 'サイトナビゲーション',
      summaryHeading: '現在のラボ設定',
      currentMaterialLabel: '測定サンプル',
      scanRangeLabel: '表示波長範囲',
      emailLabel: 'お問い合わせ',
      openStudioBtn: 'データスタジオを開く',
      editEnterBtn: '直接編集を開始',
      editExitBtn: '編集モードを終了',
      backToTop: 'ページトップへ',
      languageHeading: '言語 / Language',
    },
    drawer: {
      title: 'FullLam データスタジオ',
      savedBadge: '自動保存済み',
      unsavedBadge: 'メモリ保存のみ（容量上限）',
      closeLabel: 'データスタジオを閉じる',
      editToggleOn: '直接編集：オン',
      editToggleOff: '直接編集：オフ',
      editingLocaleHint: '編集中の言語',
      tabs: {
        hero: 'ブランド・首屏',
        benefits: '導入メリット',
        applications: '適用分野',
        products: '製品一覧',
        technology: '接合プロセス',
        stats: '主要指標',
        spectrum: '分光データ',
        settings: '連絡先・設定',
      },
      commonLabels: {
        save: '保存',
        add: '追加',
        delete: '削除',
        url: '画像 URL',
        alt: '代替テキスト (Alt)',
        upload: 'アップロード',
        presets: 'プリセット画像',
        title: 'タイトル',
        subtitle: 'サブタイトル',
        description: '説明文',
        badge: 'バッジ',
        category: 'カテゴリ',
        metric: '指標値',
        icon: 'アイコン',
        name: '名称',
        label: 'ラベル',
        note: '注記',
        value: '数値',
        suffix: '単位接尾辞',
        image: '画像設定',
        cancel: 'キャンセル',
        confirm: '確定',
      },
      resetCurrentLocaleBtn: '現在の言語を初期化',
      resetAllLocalesBtn: '全言語と初期スペクトルを復元',
      confirmReset: 'もう一度クリックして確定',
      exportJsonBtn: 'JSON をダウンロード',
      copyJsonBtn: 'JSON をコピー',
      importJsonBtn: '貼り付けた JSON を適用',
      pasteJsonPlaceholder: 'エクスポートした FullLam v2 または v1 JSON をここに貼り付け...',
      brandSectionTitle: 'ブランド情報・著作権表記',
      heroSectionTitle: 'ヒーローテキスト・メイン画像',
      layersSectionTitle: '4層光学積層パラメータ',
      benefitsSectionTitle: 'メリットカード管理',
      comparisonSectionTitle: 'エアギャップ vs フルラミネーション比較',
      applicationsSectionTitle: '適用分野カード管理',
      productsSectionTitle: 'OCA / OCR 製品グレード管理',
      bondingConfigsSectionTitle: '貼合アーキテクチャ (01–03) 管理',
      technologyOcaTitle: 'OCA 光学粘着フィルム設定',
      technologyOcrTitle: 'OCR 液状光学樹脂設定',
      comparisonTableTitle: 'OCA / OCR 比較表',
      statsSectionTitle: '主要指標データ管理',
      spectrumSectionTitle: '分光設定・ファイル入出力',
      contactSectionTitle: '連絡先情報',
      dataBackupSectionTitle: 'JSON バックアップ・復元',
      jsonImportHint: 'v2 多言語ストア JSON および v1 SiteData JSON に対応しています',
      copyJsonSuccess: 'サイト設定 JSON をクリップボードにコピーしました',
      importJsonSuccess: 'JSON 設定を読み込みました',
      importJsonEmpty: 'JSON テキストを貼り付けてください',
      chooseJsonFileBtn: '.json ファイルから読込',
      downloadJsonBtn: '.json ファイルへ書出',
      reloadDefaultSpectrumBtn: '初期 data1.xlsx を復元',
      exportSpectrumXlsxBtn: '分光データ書出 (.xlsx)',
      uploadSpectrumBtn: 'Excel / CSV を読込',
      uvTransitionPointsTitle: 'UV 遷移帯クイック編集 (370–430 nm)',
      addProductBtn: 'グレード追加',
      addConfigBtn: '構成追加',
      addBenefitBtn: 'メリット追加',
      addApplicationBtn: '分野追加',
      addStatBtn: '指標追加',
      addRowBtn: '比較行追加',
      addLayerBtn: '光学層追加',
    },
    common: {
      editablePlaceholder: 'テキストを入力...',
      editableTitle: 'クリックして直接編集（Enter で保存 / Esc で取消）',
      editableAria: 'テキストを編集',
      editMultiAria: '複数行テキストを編集',
      imageBadgeBtn: '画像を変更',
      imageEditorTitle: '画像を編集',
      imageCloseAria: '画像エディタを閉じる',
      tabPresets: 'プリセット',
      tabUrl: '画像 URL',
      tabUpload: 'アップロード',
      urlLabel: '画像 URL',
      altLabel: '代替テキスト (Alt)',
      altPlaceholder: '光学プロセスや表示デバイスの説明を入力',
      applyUrlBtn: '画像 URL を適用',
      uploadTitle: 'ローカル画像ファイルを選択',
      uploadHint: 'PNG / JPG / WebP 対応（2 MB 未満推奨）',
      toastInvalidUrl: '有効な画像 URL を入力してください',
      toastUpdatedImage: '画像 URL を更新しました',
      toastInvalidImageFile: '画像ファイル（PNG / JPG / WebP / SVG）を選択してください',
      toastLargeImage: '2 MB を超える画像はブラウザ保存容量の上限に達する場合があります',
      toastUploadedImage: 'ローカル画像を読み込みました：{name}',
      toastReadError: '画像の読み込みに失敗しました。再試行してください',
      toastSwitchedPresetTemplate: '画像を切り替えました：{label}',
    },
    errorBoundary: {
      heading: '表示中にエラーが発生しました',
      fallbackMessage: 'ページの描画中に予期しないエラーが発生しました。',
      reloadBtn: 'ページを再読み込み',
      resetAndReloadBtn: 'ローカルデータを初期化して再読み込み',
    },
    context: {
      saveErrorFallback: 'ローカルストレージへの保存に失敗しました',
      saveQuotaToast: 'ブラウザの保存容量上限に達したため、変更はメモリ上のみに保持されます',
      resetCurrentLocaleToast: '現在の言語コンテンツを初期状態に戻しました',
      resetAllLocalesToast: '全言語のコンテンツと初期スペクトルデータを復元しました',
      importSuccessToast: '設定データを読み込みました',
      importInvalidJsonShape:
        'JSON 構造またはバージョンが不正です（v2 多言語形式または v1 SiteData 形式が必要です）。',
      importParseError: 'JSON の解析に失敗しました。',
      exportJsonToast: '全サイト JSON 設定を書き出しました',
      localeSwitchedToastTemplate: '表示言語を切り替えました：{label}',
    },
    engineeringBrief: {
      badge: '光学診断サマリー',
      title: '光学エンジニアリング概要',
      subtitle:
        '実測分光データ・製品グレード・積層構造に基づき、UVカット適合性と選定要点をリアルタイム集計します。',
      presetLabel: 'レポート切替',
      actionToastMap: {
        jumpToSpectrum: '実測分光ラボへ移動しました',
        openDataStudio: 'データスタジオを開きました',
        filterProductsUvCut: 'UVカット対応グレードを絞り込みました',
        switchTechTab: 'OCA / OCR 工法比較セクションへ移動しました',
        switchLocale: '表示言語を切り替えました',
      },
    },
    diagrams: {
      heroStack: {
        explodedBtn: '分解ビュー',
        bondedBtn: '接合状態',
        uvRayLabel: '380 nm UV-A 吸収遮断',
        visRayLabel: '550 nm 可視光高透過',
        airLabel: '実装ギャップ',
        indexMatchLabel: '屈折率整合 n ≈ 1.48',
        svgAriaLabel:
          '4層フルラミネーション光学積層のアイソメ図（380 nm UV-A 遮断と 550 nm 可視光透過経路）',
      },
      fresnel: {
        angleLabel: '入射角 θᵢ',
        totalReflectionLabel: '総反射ロス',
        internalLossLabel: '内部界面ロス',
        parallaxLabel: 'タッチ視差 Δx',
        contrastAdvantageLabel: '内部コントラスト向上',
        incidentRay: '入射光',
        reflectedRay: 'フレネル反射',
        transmittedRay: '透過光',
        airGapLabel: '空気層 n=1.00',
        ocaLayerLabel: 'OCA/OCR n=1.48',
        coverGlassShort: 'カバーガラス n=1.52',
        touchShort: 'タッチ層 n=1.50',
        panelShort: '表示パネル',
        conventionalAria:
          '従来エアギャップ構造の断面図（多重フレネル反射とタッチ視差を表示）',
        bondedAria:
          'フルラミネーション構造の断面図（屈折率整合による低反射・視差ゼロを表示）',
      },
      ocaOcr: {
        ocaTitle: 'OCA 真空ラミネート・オートクレーブ断面',
        ocrTitle: 'OCR 曲面ディスペンス・UV 硬化断面',
        vacuumForce: '真空加圧 P_vac',
        autoclaveLabel: '加圧脱泡処理',
        inkStepLabel: 'BM 印刷段差',
        releaseLiner: 'セパレータ剥離',
        uvCureLamp: '365 nm UV-LED 照射',
        dispenseNozzle: '精密塗布ノズル',
        curvedGlass: '3D 曲面カバーガラス',
        gapFillLabel: 'ボイドレス段差充填',
        uniformityLabel: '±2 μm 膜厚均一性',
        stepHint: '下のプロセス段階を選択すると対応領域をハイライト表示します',
        ocaAria:
          'OCA シート貼合プロセス図（剥離・真空ラミネート・加圧脱泡）',
        ocrAria:
          'OCR 液状樹脂プロセス図（曲面塗布・段差充填・365 nm UV 硬化）',
      },
      bondingMini: {
        c1Label: '25 μm UV-Cut 極薄積層',
        c2Label: 'BM 段差追従充填',
        c3Label: '3D 曲面 OCR 充填',
      },
      spectrumEnhanced: {
        compareRefToggle: '標準クリア OCA 参照曲線を重ねる',
        refDatasetLabel: '標準高透過 OCA（UV-Cut なし）',
        lambda50Marker: 'λ50 カットオフ',
        uvcBand: 'UV-C',
        uvbBand: 'UV-B',
        uvaBand: 'UV-A',
        visBand: '可視光帯域 VIS (380–780 nm)',
        nirBand: 'NIR',
        ribbonCaption: '電磁スペクトル帯域スケール',
      },
    },
  },
};

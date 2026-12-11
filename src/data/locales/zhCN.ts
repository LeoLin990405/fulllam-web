import type { SiteData } from '../../types/siteData';
import { IMAGE_CATALOG } from '../imageCatalog';
import { DEFAULT_SPECTRUM_POINTS } from '../defaultSpectrum';
import { PALETTE } from '../../styles/palette';

export const ZH_CN_SITE_DATA: SiteData = {
  version: 1,
  updatedAt: '2026-03-04T08:00:00.000Z',
  brand: {
    name: 'FullLam',
    tagline: '面向显示行业的先进全贴合光学解决方案与光谱分析平台',
    copyright: '© 2026 FullLam Technology. 保留所有权利。',
  },
  hero: {
    badge: 'Optical Bonding & UV-Cut Engineering',
    title: '全贴合光学技术 (Full Lamination)',
    subtitle: '革新型显示贴合方案 · 实现卓越光学清晰度与触控体验',
    description:
      '全贴合工艺通过 OCA 光学透明胶膜或 OCR 液态光学树脂，彻底消除显示面板、触控传感器与盖板玻璃之间的空气间隙，显著提升户外对比度、结构抗冲击性与超薄集成度。',
    primaryCta: '探索贴合工艺',
    secondaryCta: '查看光学优势',
    imageUrl: IMAGE_CATALOG.heroShowcase.url,
    imageAlt: IMAGE_CATALOG.heroShowcase.alt,
    layers: [
      {
        id: 'cover-glass',
        name: '盖板玻璃 (Cover Glass)',
        thickness: '0.55 - 1.1 mm',
        material: '强化铝硅酸盐玻璃 / AR+AF 镀膜',
        role: '抗刮擦保护、表面防眩光及外观一体化承载',
        color: '#38bdf8',
      },
      {
        id: 'adhesive-layer',
        name: '光学贴合层 (OCA / OCR)',
        thickness: '25 - 250 μm',
        material: 'UV-Cut OCA 光学胶膜 / OCR 液态树脂',
        role: '折射率匹配 (n≈1.48)，消除空气层菲涅尔光反射并阻隔紫外线',
        color: '#2563eb',
      },
      {
        id: 'touch-sensor',
        name: '触控传感层 (Touch Sensor)',
        thickness: '50 - 150 μm',
        material: 'ITO / Metal Mesh 电容触控传感器',
        role: '零折射视差的高灵敏度多点触控信号采集',
        color: '#0ea5e9',
      },
      {
        id: 'display-panel',
        name: '显示面板 (Display Panel)',
        thickness: '0.4 - 1.2 mm',
        material: 'AMOLED / LTPS-LCD / Micro-OLED',
        role: '高对比度、广色域图像像素发光输出',
        color: '#1e293b',
      },
    ],
  },
  benefits: [
    {
      id: 'optical-clarity',
      icon: 'eye',
      title: '卓越光学清晰度',
      metric: '+30% 对比度',
      description:
        '彻底消除空气间隙引起的多界面光反射，对比度最高提升 30%，呈现通透饱满的真实色彩。',
    },
    {
      id: 'touch-experience',
      icon: 'hand',
      title: '精准触控体验',
      metric: '0 mm 光学视差',
      description:
        '直贴光学耦合实现更灵敏的触控响应，消除斜视视角下的折射视差，书写与操控更精准。',
    },
    {
      id: 'durability',
      icon: 'shield',
      title: '更高结构耐用性',
      metric: '防尘 · 防潮 · 抗振',
      description:
        '高强度全表面粘接提供整体力学支撑，降低跌落碎屏风险，并有效阻隔粉尘与湿气侵入。',
    },
    {
      id: 'thinner-profile',
      icon: 'layers',
      title: '更轻薄模组轮廓',
      metric: '-50% 模组减薄',
      description:
        '取消空气间隙与传统双面框贴泡棉占位，大幅缩减显示模组总厚度，契合超薄工业设计。',
    },
    {
      id: 'sunlight-readability',
      icon: 'sun',
      title: '优异强光可读性',
      metric: '<0.5% 界面内反射',
      description:
        '显著降低内部反射杂散光干扰，确保强日光及户外高亮环境下的屏幕内容依然清晰锐利。',
    },
    {
      id: 'condensation-prevention',
      icon: 'droplets',
      title: '长效防起雾防凝露',
      metric: '零空气腔体',
      description:
        '无空气腔体结构使水汽无法在夹层中积聚，严寒或高湿温变工况下不结雾、不模糊。',
    },
  ],
  comparison: {
    conventional: {
      title: '传统框贴 (Conventional Bonding)',
      badge: '空气间隙结构',
      points: [
        '空气间隙导致三层界面光反射，屏幕泛白起灰',
        '有效对比度与表观亮度降低，强光下可读性差',
        '存在明显光学视差，影响精细触控定位',
        '模组总厚度更大，且存在进灰与水汽凝露隐患',
      ],
    },
    fullLamination: {
      title: '全贴合工艺 (Full Lamination)',
      badge: '零间隙光学耦合',
      points: [
        '无空气间隙，内部菲涅尔反射损耗趋近于零',
        '更高对比度、透光率 (>92%) 与色彩还原表现',
        '零视差精准触控，响应更跟手、结构更紧实',
        '超薄轻量化模组设计，兼具防尘防潮防起雾能力',
      ],
    },
  },
  applications: [
    {
      id: 'smartphones',
      title: '智能手机与平板电脑',
      category: '消费电子',
      description:
        '助力打造极致轻薄的移动终端，在紧凑机身内实现通透高对比度的旗舰视觉效果与敏锐触控体验。',
      highlights: ['超薄模组集成', '高透过率 >92%', '零视差触控'],
      imageUrl: IMAGE_CATALOG.applications.smartphones.url,
      imageAlt: IMAGE_CATALOG.applications.smartphones.alt,
    },
    {
      id: 'automotive',
      title: '车载智慧座舱显示',
      category: '汽车电子',
      description:
        '仪表盘、曲面中控与副驾娱乐屏全面受益于全贴合的阳光可读性、抗冲击性及高低温防起雾特性。',
      highlights: ['车规耐候抗震', '曲面 OCR 贴合', '强光低反射'],
      imageUrl: IMAGE_CATALOG.applications.automotive.url,
      imageAlt: IMAGE_CATALOG.applications.automotive.alt,
    },
    {
      id: 'medical',
      title: '医疗影像与诊断设备',
      category: '医疗健康',
      description:
        '内窥镜监视器、超声与临床诊断屏需要极高的视觉准确度与无失真灰阶表现，并满足无缝清洁需求。',
      highlights: ['精准灰阶还原', '零折射畸变', '无缝易洁面板'],
      imageUrl: IMAGE_CATALOG.applications.medical.url,
      imageAlt: IMAGE_CATALOG.applications.medical.alt,
    },
    {
      id: 'industrial',
      title: '工业控制与 HMI 面板',
      category: '工业自动化',
      description:
        '加固型人机界面直面粉尘、湿气与机械振动等严苛车间工况，长久维持清晰可读的光学表现。',
      highlights: ['高抗振结构', '全密封防尘潮', '宽温域稳定'],
      imageUrl: IMAGE_CATALOG.applications.industrial.url,
      imageAlt: IMAGE_CATALOG.applications.industrial.alt,
    },
    {
      id: 'aerospace',
      title: '航空航天与航海仪表',
      category: '特种装备',
      description:
        '飞行器玻璃座舱航电系统与舰船导航终端在极端气压、剧烈温变与强日照下仍保持最高级可靠性。',
      highlights: ['高空防凝露', '强日照高可读', '极端环境可靠'],
      imageUrl: IMAGE_CATALOG.applications.aerospace.url,
      imageAlt: IMAGE_CATALOG.applications.aerospace.alt,
    },
    {
      id: 'arvr',
      title: 'AR / VR 近眼显示设备',
      category: '空间计算',
      description:
        '沉浸式近眼光学模组对杂散光抑制、零光学视差与超轻量化光学堆叠结构提出严苛要求。',
      highlights: ['零光学视差', '超轻量化堆叠', '高对比抑制鬼影'],
      imageUrl: IMAGE_CATALOG.applications.arvr.url,
      imageAlt: IMAGE_CATALOG.applications.arvr.alt,
    },
  ],
  bondingConfigs: [
    {
      id: 'cfg-cover-sensor',
      number: '01',
      title: '盖板玻璃 ↔ 触控传感层 (G+F / G+G)',
      subtitle: '超薄高透贴合 · 阻隔 UV 保护偏光片与 OLED 发光层',
      description:
        '针对外挂式或薄膜触控模组，采用 25 μm 超薄 UV-Cut 光学胶膜实现无气泡精密合片，兼顾极端轻薄化与 380–400 nm 紫外阻隔能力。',
      recommendedGrade: 'FL-OCA-25UV',
    },
    {
      id: 'cfg-module-display',
      number: '02',
      title: '触控一体盖板 ↔ 显示面板模组',
      subtitle: '高段差油墨填充 · 抑制黄变与边缘脱泡反弹',
      description:
        '面向带黑色遮光油墨台阶的平面或 2.5D 显示模组，通过高流变贴合胶膜均匀包覆油墨边缘，消除边缘白边与应力双折射斑。',
      recommendedGrade: 'FL-OCA-100G / FL-OCA-175F',
    },
    {
      id: 'cfg-curved-cockpit',
      number: '03',
      title: '大尺寸 / 3D 曲面盖板 ↔ 车载及工控面板',
      subtitle: '液态流平填充 · 车规耐湿热与极端温变可靠',
      description:
        '针对大曲率车载联屏、非规则异形框及深油墨台阶结构，通过精密点胶 + UV 交联固化实现零空洞、高抗震的无缝光学耦合。',
      recommendedGrade: 'FL-OCR-200A',
    },
  ],
  products: [
    {
      id: 'grade-oca-25uv',
      code: 'FL-OCA-25UV',
      name: '超薄 UV-Cut 光学透明胶膜',
      adhesiveType: 'OCA',
      chemistry: 'UV 阻隔改性丙烯酸酯 (Acrylic)',
      thicknessUm: '25 μm',
      transmittance: '99.5% (420–780 nm)',
      uvCut: true,
      uvSpec: '380 nm ≤ 4% · λ50 ≈ 396 nm (UV-400)',
      applications: 'AMOLED 折叠/柔性屏、Polarizer 紫外防护、超薄触控模组',
      notes: '对应下方光谱实验室 data1.xlsx 实测基准曲线，有效保护 OLED 有机材料与偏光片免受紫外老化。',
      linkedToSpectrum: true,
    },
    {
      id: 'grade-oca-100g',
      code: 'FL-OCA-100G',
      name: '通用高透平板贴合胶膜',
      adhesiveType: 'OCA',
      chemistry: '无酸高透聚丙烯酸酯 (Acid-Free Acrylic)',
      thicknessUm: '100 μm',
      transmittance: '99.2% (400–780 nm)',
      uvCut: false,
      uvSpec: '全波段高透 (>90% @ 380 nm)',
      applications: '智能手机、平板电脑、医疗监护触控一体屏',
      notes: '无酸体系避免腐蚀 ITO / Metal Mesh 电极，具备优异耐湿热与低雾度 (<0.3%) 表现。',
    },
    {
      id: 'grade-oca-175f',
      code: 'FL-OCA-175F',
      name: '高段差填充型厚膜 OCA',
      adhesiveType: 'OCA',
      chemistry: '高流变交联丙烯酸酯 (High-Flow Acrylic)',
      thicknessUm: '175 μm',
      transmittance: '99.0% (400–780 nm)',
      uvCut: false,
      uvSpec: '全波段高透 (>88% @ 380 nm)',
      applications: '2.5D 微曲面盖板、厚油墨台阶 (≤60 μm) 工业 HMI',
      notes: '热压脱泡阶段展现优异流变填充性，可在不采用液态胶的前提下稳妥吸收边缘台阶差。',
    },
    {
      id: 'grade-ocr-200a',
      code: 'FL-OCR-200A',
      name: '车规级 UV 固化液态光学树脂',
      adhesiveType: 'OCR',
      chemistry: '低收缩聚氨酯丙烯酸酯 (PUA)',
      thicknessUm: '200 μm (100–350 μm 可调)',
      transmittance: '99.1% (420–780 nm)',
      uvCut: true,
      uvSpec: '抗黄变 UV-385 稳定体系 (Δb* < 0.3)',
      applications: '车载 3D 曲面联屏、航海/航电大尺寸加固显示',
      notes: '极低固化收缩率 (<1.2%) 与低模量缓冲设计，通过 85°C/85%RH 1,000h 与冷热冲击可靠性验证。',
    },
  ],
  technologies: {
    oca: {
      id: 'oca',
      shortName: 'OCA',
      fullName: 'OCA - Optical Clear Adhesive（固态光学透明胶膜）',
      badge: 'Film-Based 胶膜工艺',
      description:
        'OCA 是一种固态无基材光学透明胶膜，在真空与加热加压条件下完成层间贴合。其膜厚控制高度均一（含 25μm UV-Cut 抗紫外功能膜），是消费电子大批量精密量产的主流方案。',
      imageUrl: IMAGE_CATALOG.technologies.oca.url,
      imageAlt: IMAGE_CATALOG.technologies.oca.alt,
      characteristics: [
        '固态膜材形态 — 裁切模切与自动化上下料便捷',
        '厚度高度均一（典型规格 50–250 μm，超薄功能膜可达 25 μm）',
        '真空贴合节拍快，适合高节拍标准化量产线',
        '极佳适配平面及 2.5D 微曲面显示盖板表面',
        '可见光透过率 >92%，具备优异的低雾度光学表现',
      ],
      processSteps: [
        {
          step: 1,
          title: '胶膜精密对位',
          detail: '通过 CCD 视觉校准系统，在无尘环境下将 OCA 膜精准贴附至盖板或触控层。',
        },
        {
          step: 2,
          title: '真空预贴合',
          detail: '在真空腔体内执行盖板与显示模组的合片压合，防止空气滞留形成空洞。',
        },
        {
          step: 3,
          title: '高压脱泡固化',
          detail: '进入 Autoclave 脱泡机高温加压处理，彻底消除微气泡并增强界面润湿粘接。',
        },
        {
          step: 4,
          title: '光学全检',
          detail: '开展 AOI 光学外观检测、气泡排查及分光光度计透过率抽检。',
        },
      ],
    },
    ocr: {
      id: 'ocr',
      shortName: 'OCR',
      fullName: 'OCR - Optical Clear Resin（液态光学透明树脂）',
      badge: 'Liquid-Based 树脂工艺',
      description:
        'OCR（亦称 LOCA，液态光学透明胶）是一种可通过 UV 紫外光或热激发交联固化的液态光学树脂。凭借出色的流动性与油墨台阶填充能力，非常适合曲面、异形及大尺寸显示屏贴合。',
      imageUrl: IMAGE_CATALOG.technologies.ocr.url,
      imageAlt: IMAGE_CATALOG.technologies.ocr.alt,
      characteristics: [
        '液态树脂形态 — 高油墨段差与异形台阶填充能力极佳',
        '从容适配 3D 复杂曲面、多联屏与非规则结构表面',
        '支持 UV 紫外光固化或热固化，兼顾预固化防溢胶工艺',
        '优异的光学折射率匹配，可见光透过率可达 >94%',
        '在中大尺寸车载显示、户外及工业触控屏中极具综合优势',
      ],
      processSteps: [
        {
          step: 1,
          title: '精密流体点胶',
          detail: '采用高精度螺杆阀或狭缝涂布头按规划路径均匀施胶，控制无气泡出胶量。',
        },
        {
          step: 2,
          title: '合片流平展布',
          detail: '控制盖板对位下压速率，使 OCR 树脂均匀铺展并排出边界空气。',
        },
        {
          step: 3,
          title: 'UV / 热交联固化',
          detail: '先进行边缘 UV 预固化定型，再执行主面高均匀度 UV 辐照或低温热固化。',
        },
        {
          step: 4,
          title: '信赖性检验',
          detail: '检测固化边缘溢胶、收缩应力、黄变率及湿热老化后光学稳定性。',
        },
      ],
    },
  },
  comparisonTable: [
    {
      id: 'form-factor',
      feature: '材料形态 (Form Factor)',
      oca: '固态光学透明胶膜',
      ocr: '液态光学透明树脂',
    },
    {
      id: 'surface-compat',
      feature: '表面曲率适配',
      oca: '平面 / 2.5D 微曲面',
      ocr: '平面 / 3D 复杂曲面',
    },
    {
      id: 'transmittance',
      feature: '光透过率 (%T)',
      oca: '>92%',
      ocr: '>94%',
    },
    {
      id: 'gap-filling',
      feature: '台阶间隙填充',
      oca: '有限',
      ocr: '优异',
    },
    {
      id: 'curing-method',
      feature: '固化方式',
      oca: '加热 + 加压脱泡',
      ocr: 'UV 紫外 / 热固化',
    },
    {
      id: 'production-speed',
      feature: '生产节拍速度',
      oca: '快（标准化高节拍）',
      ocr: '中等（需点胶与固化管理）',
    },
    {
      id: 'best-for',
      feature: '最佳应用领域',
      oca: '智能手机、平板电脑',
      ocr: '车载曲面屏、大尺寸显示器',
    },
  ],
  stats: [
    {
      id: 'stat-transmittance',
      value: 92,
      suffix: '%+',
      label: '可见光透过率',
      note: '400–800 nm 波段高透光表现，减少亮度衰减',
    },
    {
      id: 'stat-contrast',
      value: 30,
      suffix: '%',
      label: '对比度提升幅度',
      note: '消除空气间隙内部界面反射带来的灰雾感',
    },
    {
      id: 'stat-thickness',
      value: 50,
      suffix: '%',
      label: '模组厚度减薄',
      note: '去除框贴空气层与双面缓冲泡棉占比',
    },
    {
      id: 'stat-clarity',
      value: 99,
      suffix: '.9%',
      label: '光学级纯净度',
      note: '百级洁净室真空合片与高压脱泡工艺保障',
    },
  ],
  spectrum: {
    sectionTag: 'Optical Performance',
    sectionTitle: '光谱透过率实测工作台',
    sectionSubtitle:
      '内置 data1.xlsx 实测全波段光谱数据（190–800 nm，1,221 个采样点），聚焦 UV-Cut OCA-25μm 的紫外截止与可见光高透特性，支持本地上传 Excel / CSV 文件实时对比更新。',
    chartTitle: 'UV-Cut OCA-25um 透过率',
    materialName: 'UV-Cut OCA-25um',
    thicknessUm: 25,
    minNm: 280,
    maxNm: 800,
    lineColor: PALETTE.cyan,
    showUvCutoffGuide: true,
    sourceFileName: 'data1.xlsx',
    points: DEFAULT_SPECTRUM_POINTS,
  },
  contact: {
    sectionTag: 'Contact Us',
    title: '联系我们与技术支持',
    description:
      '深入了解全贴合光学解决方案如何赋能您的显示终端产品。欢迎咨询 OCA / OCR 工艺选型、UV-Cut 光学膜参数及定制打样服务。',
    email: 'info@fulllam-tech.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Boulevard, Silicon Valley, CA 94025',
    workingHours: '周一至周五 09:00 - 18:00',
  },
};

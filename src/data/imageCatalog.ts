import type { ImageAsset, ImageCatalog } from '../types/siteData';

/**
 * Self-hosted, optimized local WebP optical & display imagery catalog.
 * Relative `./images/*.webp` paths resolve cleanly under both root `/` (VPS/Vercel)
 * and subpaths `/fulllam-web/` (GitHub Pages) with zero blocked external CDNs.
 */
export const IMAGE_CATALOG: ImageCatalog = {
  heroShowcase: {
    id: 'hero-showcase',
    label: '多层光学玻璃镜组激光折射实景',
    category: 'hero',
    url: './images/hero-showcase.webp',
    fallbackUrl: './images/preset-transparent-oled.webp',
    alt: '多层精密光学玻璃镜片在激光束穿透下的低反射光学界面演示',
    credit: 'Wikimedia Commons / yellowcloud (CC BY 2.0), color-graded',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Laser_Fluorescence_Cutaway_of_Pentax_Lens.jpg',
  },
  applications: {
    smartphones: {
      id: 'app-smartphones',
      label: '智能手机 AMOLED 全面屏',
      category: 'application',
      url: './images/app-smartphones.webp',
      fallbackUrl: './images/hero-showcase.webp',
      alt: '置于笔记本上的智能手机 OLED 屏幕，显示高对比度数据看板界面',
      credit: 'StockSnap.io / Shotstash.com (CC0 1.0)',
      sourceUrl: 'https://stocksnap.io/photo/mobile-smartphone-ASEQPBZMMX',
    },
    automotive: {
      id: 'app-automotive',
      label: '车载智慧座舱联屏系统',
      category: 'application',
      url: './images/app-automotive.webp',
      fallbackUrl: './images/hero-showcase.webp',
      alt: '新能源汽车贯穿式车载智慧座舱多联液晶显示屏',
      credit: 'Wikimedia Commons / Spielvogel (CC BY-SA 3.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Dashboard_Honda_e.jpg',
    },
    medical: {
      id: 'app-medical',
      label: '医疗监护诊断高清屏幕',
      category: 'application',
      url: './images/app-medical.webp',
      fallbackUrl: './images/hero-showcase.webp',
      alt: '医院临床生命体征监护仪高对比度防眩光诊断显示屏',
      credit: 'Wikimedia Commons / Petty Officer 1st Class James Stenberg (Public Domain)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vital_signs_monitor_display.jpg',
    },
    industrial: {
      id: 'app-industrial',
      label: '工业自动化人机交互触控终端',
      category: 'application',
      url: './images/app-industrial.webp',
      fallbackUrl: './images/hero-showcase.webp',
      alt: '智能制造工厂工程师操作耐冲击工业级 HMI 触控控制面板',
      credit: 'Wikimedia Commons / Shixart1985 (CC BY 2.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Worker_interacts_with_machine_control_panel_in_a_manufacturing_facility.jpg',
    },
    aerospace: {
      id: 'app-aerospace',
      label: '航空电子玻璃化驾驶舱显示系统',
      category: 'application',
      url: './images/app-aerospace.webp',
      fallbackUrl: './images/hero-showcase.webp',
      alt: '大型民航客机高可靠性防反光航空电子玻璃化驾驶舱航电显示屏',
      credit: 'Wikimedia Commons / Naddsy (CC BY 2.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Airbus_A380_cockpit.jpg',
    },
    arvr: {
      id: 'app-arvr',
      label: 'AR/VR 头显近眼光学显示模组',
      category: 'application',
      url: './images/app-arvr.webp',
      fallbackUrl: './images/hero-showcase.webp',
      alt: '混合现实头戴式显示设备精密 Pancake 光学模组与前端玻璃罩',
      credit: 'Wikimedia Commons / IHazACatNamedMax (CC BY-SA 4.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Meta_Quest_3_display_unit.jpg',
    },
  },
  technologies: {
    oca: {
      id: 'tech-oca',
      label: '无尘室精密光学膜材贴合制程',
      category: 'technology',
      url: './images/tech-oca.webp',
      fallbackUrl: './images/preset-silicon-wafer.webp',
      alt: '万级/百级半导体光学无尘室洁净生产环境与精密基板加工工位',
      credit: 'Wikimedia Commons / Aileen Devlin, Jefferson Lab (Public Domain)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Semiconductor_clean_room.jpg',
    },
    ocr: {
      id: 'tech-ocr',
      label: '蓝紫光固化精密光学棱镜实验室',
      category: 'technology',
      url: './images/tech-ocr.webp',
      fallbackUrl: './images/preset-uv-optics-lab.webp',
      alt: '蓝紫光束穿透高精度光学分光棱镜的折射匹配与 UV 光学实验场景',
      credit: 'Wikimedia Commons / Nikk (CC BY 2.0)',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Beam_splitting_prisms_with_blue_laser.jpg',
    },
  },
};

export const EXTRA_CURATED_PRESETS: ImageAsset[] = [
  {
    id: 'preset-uv-optics-lab',
    label: '激光光学平台精密测量实验室',
    category: 'lab',
    url: './images/preset-uv-optics-lab.webp',
    alt: '精密激光光学测试平台与光学反射镜阵列实验室环境',
    credit: 'Wikimedia Commons / Idaho National Laboratory (CC BY 2.0)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Laser_Optics_-_Idaho_National_Laboratory.jpg',
  },
  {
    id: 'preset-silicon-wafer',
    label: '12 英寸高平整度光学晶圆基板',
    category: 'technology',
    url: './images/preset-silicon-wafer.webp',
    alt: '表面镜面抛光的 12 英寸高平整度半导体光学晶圆基板',
    credit: 'Wikimedia Commons / Peellden (CC BY-SA 3.0)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:12-inch_silicon_wafer.jpg',
  },
  {
    id: 'preset-transparent-oled',
    label: '高透过率透明 OLED 显示面板',
    category: 'hero',
    url: './images/preset-transparent-oled.webp',
    alt: '兼具高透过率与高清晰度显示效果的透明 OLED 玻璃面板',
    credit: 'Wikimedia Commons / Thibault GUILLAUMONT (CC BY-SA 4.0)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:OLED_transparent.jpg',
  },
  {
    id: 'preset-lsst-precision-lens',
    label: '大口径精密光学玻璃透镜组件',
    category: 'lab',
    url: './images/preset-lsst-precision-lens.webp',
    alt: '经纳米级增透镀膜处理的大口径高精度光学玻璃透镜组件',
    credit: 'Wikimedia Commons / Farrin Abbott, SLAC (CC BY 4.0)',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_LSST_Camera_Lens_is_here!_(slac-48722687086_5049d07324_o).jpg',
  },
];

export const IMAGE_PRESETS: ImageAsset[] = [
  IMAGE_CATALOG.heroShowcase,
  IMAGE_CATALOG.applications.smartphones,
  IMAGE_CATALOG.applications.automotive,
  IMAGE_CATALOG.applications.medical,
  IMAGE_CATALOG.applications.industrial,
  IMAGE_CATALOG.applications.aerospace,
  IMAGE_CATALOG.applications.arvr,
  IMAGE_CATALOG.technologies.oca,
  IMAGE_CATALOG.technologies.ocr,
  ...EXTRA_CURATED_PRESETS,
];

const LEGACY_FILENAME_MAP: Array<[string, string]> = [
  ['Laser_Fluorescence_Cutaway_of_Pentax_Lens.jpg', './images/hero-showcase.webp'],
  ['OLED_Displays.jpg', './images/app-smartphones.webp'],
  ['Samsung_AMOLED.jpg', './images/app-smartphones.webp'],
  ['Dashboard_Honda_e.jpg', './images/app-automotive.webp'],
  ['Buick_Wildcat_EV_dashboard_and_interior.jpg', './images/app-automotive.webp'],
  ['Vital_signs_monitor_display.jpg', './images/app-medical.webp'],
  ['Worker_interacts_with_machine_control_panel_in_a_manufacturing_facility.jpg', './images/app-industrial.webp'],
  ['HMI-Panel_in_der_Industrie.jpg', './images/app-industrial.webp'],
  ['Airbus_A380_cockpit.jpg', './images/app-aerospace.webp'],
  ['Antonov_An-132D_glass_cockpit.jpg', './images/app-aerospace.webp'],
  ['Meta_Quest_3_display_unit.jpg', './images/app-arvr.webp'],
  ['Apple_Vision_Pro_on_display.jpg', './images/app-arvr.webp'],
  ['Semiconductor_clean_room.jpg', './images/tech-oca.webp'],
  ['Beam_splitting_prisms_with_blue_laser.jpg', './images/tech-ocr.webp'],
  ['Laser_Optics_-_Idaho_National_Laboratory.jpg', './images/preset-uv-optics-lab.webp'],
  ['12-inch_silicon_wafer.jpg', './images/preset-silicon-wafer.webp'],
  ['OLED_transparent.jpg', './images/preset-transparent-oled.webp'],
  ['The_LSST_Camera_Lens_is_here', './images/preset-lsst-precision-lens.webp'],
];

/** Migrate legacy Wikimedia URLs stored in visitors' localStorage to self-hosted local WebP paths. */
export function migrateLegacyImageUrl(url: string): string {
  if (!url) return url;
  if (url.startsWith('./images/')) return url;
  const decoded = (() => {
    try {
      return decodeURIComponent(url);
    } catch {
      return url;
    }
  })();
  for (const [needle, localPath] of LEGACY_FILENAME_MAP) {
    if (url.includes(needle) || decoded.includes(needle)) {
      return localPath;
    }
  }
  if (url.includes('wikimedia.org/')) {
    return './images/hero-showcase.webp';
  }
  return url;
}

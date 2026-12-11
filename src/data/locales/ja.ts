import type { SiteData } from '../../types/siteData';
import { IMAGE_CATALOG } from '../imageCatalog';
import { DEFAULT_SPECTRUM_POINTS } from '../defaultSpectrum';
import { PALETTE } from '../../styles/palette';

export const JA_SITE_DATA: SiteData = {
  version: 1,
  updatedAt: '2026-03-04T08:00:00.000Z',
  brand: {
    name: 'FullLam',
    tagline: 'ディスプレイ業界向け先進フルラミネーション光学技術・分光解析プラットフォーム',
    copyright: '© 2026 FullLam Technology. All rights reserved.',
  },
  hero: {
    badge: 'Optical Bonding & UV-Cut Engineering',
    title: 'フルラミネーション光学接合技術',
    subtitle: '次世代ディスプレイ貼合ソリューション · 卓越した視認性とダイレクトなタッチ操作を実現',
    description:
      'OCA（光学透明粘着フィルム）または OCR（液状光学透明樹脂）により、カバーガラス・タッチセンサ・表示パネル間の空気層を完全に排除。屋外コントラスト比、耐衝撃性、薄型化を大幅に向上させます。',
    primaryCta: '接合プロセスを見る',
    secondaryCta: '光学メリットを確認',
    imageUrl: IMAGE_CATALOG.heroShowcase.url,
    imageAlt:
      'レーザー光が多層精密光学レンズを透過する低反射光学界面のデモンストレーション',
    layers: [
      {
        id: 'cover-glass',
        name: 'カバーガラス (Cover Glass)',
        thickness: '0.55 - 1.1 mm',
        material: '化学強化アルミノシリケートガラス / AR+AF コーティング',
        role: '耐擦傷保護、表面反射防止、フロント一体デザイン形成',
        color: '#38bdf8',
      },
      {
        id: 'adhesive-layer',
        name: '光学貼合層 (OCA / OCR)',
        thickness: '25 - 250 μm',
        material: 'UV-Cut OCA フィルム / UV 硬化 OCR 樹脂',
        role: '屈折率整合 (n≈1.48) により空気界面反射を排除し紫外線を遮蔽',
        color: '#2563eb',
      },
      {
        id: 'touch-sensor',
        name: 'タッチセンサ層 (Touch Sensor)',
        thickness: '50 - 150 μm',
        material: 'ITO / メタルメッシュ静電容量センサ',
        role: '屈折視差ゼロの高感度マルチタッチ検出',
        color: '#0ea5e9',
      },
      {
        id: 'display-panel',
        name: '表示パネル (Display Panel)',
        thickness: '0.4 - 1.2 mm',
        material: 'AMOLED / LTPS-LCD / Micro-OLED',
        role: '高コントラスト・広色域の映像発光出力',
        color: '#1e293b',
      },
    ],
  },
  benefits: [
    {
      id: 'optical-clarity',
      icon: 'eye',
      title: '卓越した光学視認性',
      metric: 'コントラスト +30%',
      description:
        '空気層による多重界面反射を徹底的に抑制し、実効コントラスト比を最大 30% 向上。鮮やかな色再現を実現します。',
    },
    {
      id: 'touch-experience',
      icon: 'hand',
      title: '高精度なタッチ操作',
      metric: '光学視差 0 mm',
      description:
        'ダイレクトな光学結合により斜め視線での屈折視差を解消し、指先やスタイラスの追従性を高めます。',
    },
    {
      id: 'durability',
      icon: 'shield',
      title: '高い構造信頼性',
      metric: '防塵 · 防湿 · 耐振動',
      description:
        '全面接着による力学補強で耐衝撃性を向上させるとともに、粉塵や湿気の侵入を確実にブロックします。',
    },
    {
      id: 'thinner-profile',
      icon: 'layers',
      title: 'モジュールの極薄化',
      metric: '総厚 -50% 低減',
      description:
        'エアギャップや周囲両面テープの厚みを削減し、携帯機器や車載パネルのさらなる薄型・軽量設計に貢献します。',
    },
    {
      id: 'sunlight-readability',
      icon: 'sun',
      title: '優れた屋外直射日光視認性',
      metric: '内部反射 <0.5%',
      description:
        '内部迷光を大幅に低減することで、強い太陽光が差し込む屋外や車載環境でも鮮明な表示を維持します。',
    },
    {
      id: 'condensation-prevention',
      icon: 'droplets',
      title: '結露・曇りの恒久的防止',
      metric: '内部空気層ゼロ',
      description:
        '水蒸気が滞留する空気キャビティがないため、急激な温度変化や高湿・高地環境でも内部結露が発生しません。',
    },
  ],
  comparison: {
    conventional: {
      title: '従来フレーム貼合 (エアギャップ構造)',
      badge: '空気層あり',
      points: [
        '空気層により 3 つの光学界面で反射が生じ、黒浮き・白ボケが発生',
        '外光下での実効コントラストおよび視認輝度が低下',
        '斜めから見た際に光学視差が生じ、繊細なタッチ位置ずれの原因に',
        'モジュールが厚くなり、粉塵侵入や内部結露のリスクが残存',
      ],
    },
    fullLamination: {
      title: 'フルラミネーション (OCA / OCR)',
      badge: 'ゼロギャップ光学結合',
      points: [
        '空気層をなくし、内部フレネル反射ロスをほぼゼロに低減',
        '高いコントラスト比、可視光透過率 (>92%)、忠実な色表現',
        '視差ゼロのダイレクトなタッチ感と高い剛性構造',
        '薄型・軽量化と同時に防塵・防湿・防結露性能を両立',
      ],
    },
  },
  applications: [
    {
      id: 'smartphones',
      title: 'スマートフォン・タブレット',
      category: 'コンシューマ機器',
      description:
        '極薄筐体の中で、高コントラストで鮮やかな OLED 表示と違和感のないダイレクトなマルチタッチ体験を実現します。',
      highlights: ['極薄モジュール統合', '高透過率 >92%', '視差ゼロタッチ'],
      imageUrl: IMAGE_CATALOG.applications.smartphones.url,
      imageAlt: 'ノートの上に置かれたスマートフォン OLED ディスプレイが高コントラストのダッシュボードを表示',
    },
    {
      id: 'automotive',
      title: '車載スマートコックピット',
      category: 'オートモーティブ',
      description:
        'メータークラスタや曲面センターディスプレイにおいて、直射日光下の視認性、耐衝撃性、結露防止性能を発揮します。',
      highlights: ['車載耐候・耐振動', '曲面 OCR 貼合', '低反射・高視認'],
      imageUrl: IMAGE_CATALOG.applications.automotive.url,
      imageAlt: '次世代 EV のパノラマ車載スマートコックピット液晶ディスプレイ',
    },
    {
      id: 'medical',
      title: '医療用画像・生体モニタ',
      category: 'メディカル',
      description:
        '内視鏡モニタや臨床診断ディスプレイに求められる正確な階調再現性、歪みのない視認性、段差のない清掃性を満たします。',
      highlights: ['精密階調再現', '屈折歪みゼロ', 'シームレス防汚面'],
      imageUrl: IMAGE_CATALOG.applications.medical.url,
      imageAlt: '医療現場向け高コントラスト・低反射生体情報モニタディスプレイ',
    },
    {
      id: 'industrial',
      title: '産業用 HMI・制御パネル',
      category: '産業オートメーション',
      description:
        '粉塵・水滴・連続振動が発生する過酷な工場ラインにおいても、長期にわたり明瞭な視認性と堅牢性を保ちます。',
      highlights: ['高耐振動構造', '全面防塵・防滴', '広温度域安定性'],
      imageUrl: IMAGE_CATALOG.applications.industrial.url,
      imageAlt: '製造現場で堅牢な産業用 HMI タッチ制御パネルを操作するエンジニア',
    },
    {
      id: 'aerospace',
      title: '航空宇宙・船舶用アビオニクス',
      category: '航空・特装',
      description:
        'グラスコックピット計器や航海用端末に対し、急激な気圧・温度変化や強烈な太陽光下でも最高水準の信頼性を提供します。',
      highlights: ['高空結露防止', '直射日光下視認', '極限環境対応'],
      imageUrl: IMAGE_CATALOG.applications.aerospace.url,
      imageAlt: '大型民間航空機グラスコックピットの高信頼性アビオニクス計器表示',
    },
    {
      id: 'arvr',
      title: 'AR / VR 近眼光学モジュール',
      category: '空間コンピューティング',
      description:
        '没入型近眼ディスプレイ光学系で不可欠なゴースト抑制、光学視差ゼロ、超軽量な積層構造をサポートします。',
      highlights: ['光学視差ゼロ', '超軽量光学積層', 'ゴースト迷光抑制'],
      imageUrl: IMAGE_CATALOG.applications.arvr.url,
      imageAlt: '複合現実ヘッドセットのパンケーキ光学ユニットとフロントガラスカバー',
    },
  ],
  bondingConfigs: [
    {
      id: 'cfg-cover-sensor',
      number: '01',
      title: 'カバーガラス ↔ タッチセンサ (G+F / G+G)',
      subtitle: '極薄高透過貼合 · UV-Cut 機能で偏光板と OLED 発光層を保護',
      description:
        'フィルムまたはガラスセンサ構成に対し、25 μm の極薄 UV-Cut 光学粘着フィルムで気泡ゼロの精密貼合を実現し、380–400 nm の紫外線を効果的に遮断します。',
      recommendedGrade: 'FL-OCA-25UV',
    },
    {
      id: 'cfg-module-display',
      number: '02',
      title: 'タッチ一体カバー ↔ 表示パネルモジュール',
      subtitle: '高い印刷段差追従性 · 端面剥離や複屈折ムラを抑制',
      description:
        '加飾印刷段差を持つ平面および 2.5D モジュール向けに、柔軟な粘弾性を持つアクリル系 OCA フィルムが段差へ均一に追従し、気泡残りを防ぎます。',
      recommendedGrade: 'FL-OCA-100G / FL-OCA-175F',
    },
    {
      id: 'cfg-curved-cockpit',
      number: '03',
      title: '大型 / 3D 曲面カバー ↔ 車載・産業用パネル',
      subtitle: '液状レベリング充填 · 車載耐湿熱・冷熱衝撃試験に対応',
      description:
        '3D 曲面マルチ車載ディスプレイや深い額縁段差に対し、精密ディスペンス塗布と UV 架橋硬化によりボイドのない高耐久な光学結合を実現します。',
      recommendedGrade: 'FL-OCR-200A',
    },
  ],
  products: [
    {
      id: 'grade-oca-25uv',
      code: 'FL-OCA-25UV',
      name: '極薄 UV-Cut 光学透明粘着フィルム',
      adhesiveType: 'OCA',
      chemistry: 'UV 遮蔽変性アクリル系 (Acrylic)',
      thicknessUm: '25 μm',
      transmittance: '99.5% (420–780 nm)',
      uvCut: true,
      uvSpec: '380 nm ≤ 4% · λ50 ≈ 396 nm (UV-400)',
      applications: '折りたたみ/フレキシブル AMOLED、偏光板 UV 保護、極薄タッチ構造',
      notes:
        '下段の分光ラボ data1.xlsx 実測データに対応する基準グレード。OLED 有機発光材料および偏光板の紫外線劣化を抑制します。',
      linkedToSpectrum: true,
    },
    {
      id: 'grade-oca-100g',
      code: 'FL-OCA-100G',
      name: '汎用高透過フラットパネル用 OCA',
      adhesiveType: 'OCA',
      chemistry: '無酸高透明アクリル系 (Acid-Free Acrylic)',
      thicknessUm: '100 μm',
      transmittance: '99.2% (400–780 nm)',
      uvCut: false,
      uvSpec: '全帯域高透過 (>90% @ 380 nm)',
      applications: 'スマートフォン、タブレット、医療用診断タッチモニタ',
      notes: '無酸設計により ITO やメタルメッシュ配線の腐食を防止し、低ヘイズ (<0.3%) を維持します。',
    },
    {
      id: 'grade-oca-175f',
      code: 'FL-OCA-175F',
      name: '高段差充填厚膜タイプ OCA',
      adhesiveType: 'OCA',
      chemistry: '高流動架橋アクリル系 (High-Flow Acrylic)',
      thicknessUm: '175 μm',
      transmittance: '99.0% (400–780 nm)',
      uvCut: false,
      uvSpec: '全帯域高透過 (>88% @ 380 nm)',
      applications: '2.5D 微曲面カバーガラス、高段差印刷 (≤60 μm) 産業用 HMI',
      notes: 'オートクレーブ脱泡工程での優れた粘弾性流動により、液状樹脂を使わずに印刷段差を確実に吸収します。',
    },
    {
      id: 'grade-ocr-200a',
      code: 'FL-OCR-200A',
      name: '車載用 UV 硬化液状光学樹脂',
      adhesiveType: 'OCR',
      chemistry: '低収縮ウレタンアクリレート系 (PUA)',
      thicknessUm: '200 μm (100–350 μm 調整可)',
      transmittance: '99.1% (420–780 nm)',
      uvCut: true,
      uvSpec: '耐黄変 UV-385 安定処方 (Δb* < 0.3)',
      applications: '車載 3D 曲面ピラーディスプレイ、大型船舶・航空計器',
      notes: '低硬化収縮率 (<1.2%) と柔軟な弾性設計により、85°C/85%RH 1,000時間および冷熱衝撃試験をクリア。',
    },
  ],
  technologies: {
    oca: {
      id: 'oca',
      shortName: 'OCA',
      fullName: 'OCA - Optical Clear Adhesive（シート状光学粘着フィルム）',
      badge: 'フィルム貼合プロセス',
      description:
        'OCA は基材を持たない固体シート状の光学透明粘着剤で、真空加熱・加圧により積層貼合します。25 μm の UV-Cut 機能グレードを含め厚み均一性が極めて高く、コンシューマ機器の高速量産ラインの標準技術です。',
      imageUrl: IMAGE_CATALOG.technologies.oca.url,
      imageAlt: '半導体・光学フィルム貼合向けクリーンルーム精密製造環境',
      characteristics: [
        '固体フィルム形態 — 打ち抜き加工および自動供給が容易',
        '高い膜厚均一性（代表厚み 50–250 μm、極薄 UV-Cut は 25 μm）',
        '真空貼合タクトが速く、標準化された大量生産に最適',
        '平面および 2.5D 微曲面カバーガラスへ高精度にフィット',
        '可視光透過率 >92% と極めて低いヘイズ値を実現',
      ],
      processSteps: [
        {
          step: 1,
          title: 'フィルム精密アライメント',
          detail: 'クリーンルーム内で CCD 画像認識により OCA フィルムをカバーまたはセンサへ高精度に仮貼付。',
        },
        {
          step: 2,
          title: '真空ラミネーション',
          detail: '真空チャンバ内でカバーガラスと表示パネルを圧着し、空気の噛み込みを防止。',
        },
        {
          step: 3,
          title: 'オートクレーブ脱泡',
          detail: '高温・高圧の脱泡炉で微細気泡を完全に消失させ、界面密着力を最大化。',
        },
        {
          step: 4,
          title: '光学検査 (AOI)',
          detail: '自動外観検査による異物・気泡チェックおよび分光光度計による透過率抜き取り検査。',
        },
      ],
    },
    ocr: {
      id: 'ocr',
      shortName: 'OCR',
      fullName: 'OCR - Optical Clear Resin（液状光学透明樹脂）',
      badge: '液状樹脂プロセス',
      description:
        'OCR（LOCA とも呼ばれる）は紫外線や熱で架橋硬化する液状光学樹脂です。優れた流動レベリング性と段差充填能力により、3D 曲面車載ディスプレイや異形・大型パネルの貼合に最適です。',
      imageUrl: IMAGE_CATALOG.technologies.ocr.url,
      imageAlt: '高精度光学ビームスプリッタプリズムを透過する青紫色レーザー光',
      characteristics: [
        '液状樹脂形態 — 高い印刷段差や複雑な凹凸形状を隙き間なく充填',
        '3D 曲面、マルチ連装ディスプレイ、異形フレームへ自在に追従',
        'UV ダム仮硬化と全面 UV / 低温熱本硬化のプロセス組み合わせに対応',
        '優れた屈折率整合により可視光透過率 >94% を達成',
        '大型車載 CID、屋外デジタルサイネージ、堅牢 HMI で圧倒的優位性',
      ],
      processSteps: [
        {
          step: 1,
          title: '精密ディスペンス塗布',
          detail: '高精度スクリューバルブやスリットノズルで気泡を含まない定量パターン塗布を実施。',
        },
        {
          step: 2,
          title: '貼り合わせ・液広がり制御',
          detail: '降下速度を制御しながらガラスを圧着し、境界空気を排出しつつ均一に濡れ広げます。',
        },
        {
          step: 3,
          title: 'UV / 熱架橋硬化',
          detail: '外周部の UV 仮硬化で位置固定したのち、全面へ均一に UV 照射または低温加熱硬化を実施。',
        },
        {
          step: 4,
          title: '信頼性・外観評価',
          detail: 'はみ出しフィレット形状、硬化収縮応力、黄変度、耐湿熱安定性を検証。',
        },
      ],
    },
  },
  comparisonTable: [
    {
      id: 'form-factor',
      feature: '材料形態 (Form Factor)',
      oca: '固体光学粘着フィルム',
      ocr: '液状光学透明樹脂',
    },
    {
      id: 'surface-compat',
      feature: '対応表面形状',
      oca: '平面 / 2.5D 微曲面',
      ocr: '平面 / 3D 複雑曲面',
    },
    {
      id: 'transmittance',
      feature: '光透過率 (%T)',
      oca: '>92%',
      ocr: '>94%',
    },
    {
      id: 'gap-filling',
      feature: '段差・ギャップ充填性',
      oca: '標準（印刷段差に制限）',
      ocr: '極めて優秀',
    },
    {
      id: 'curing-method',
      feature: '接合・硬化方式',
      oca: '真空貼合 + 加熱加圧脱泡',
      ocr: 'UV 照射 / 熱硬化',
    },
    {
      id: 'production-speed',
      feature: '生産タクト',
      oca: '高速（自動化量産向き）',
      ocr: '中速（塗布・硬化管理が必要）',
    },
    {
      id: 'best-for',
      feature: '主な最適用途',
      oca: 'スマートフォン、タブレット',
      ocr: '車載曲面パネル、大型ディスプレイ',
    },
  ],
  stats: [
    {
      id: 'stat-transmittance',
      value: 92,
      suffix: '%+',
      label: '可視光透過率',
      note: '400–800 nm 帯域での高い光透過性により輝度低下を抑制',
    },
    {
      id: 'stat-contrast',
      value: 30,
      suffix: '%',
      label: 'コントラスト向上率',
      note: '内部空気層の多重反射による白ボケ・コントラスト低下を解消',
    },
    {
      id: 'stat-thickness',
      value: 50,
      suffix: '%',
      label: 'モジュール薄型化',
      note: 'エアギャップおよび周囲緩衝テープの厚みを削減',
    },
    {
      id: 'stat-clarity',
      value: 99,
      suffix: '.9%',
      label: '光学グレード清浄度',
      note: 'クラス 100 クリーンルーム真空貼合と高圧脱泡プロセスで実現',
    },
  ],
  spectrum: {
    sectionTag: 'Optical Performance',
    sectionTitle: '分光透過率 実測データラボ',
    sectionSubtitle:
      'data1.xlsx の実測全波長スペクトル（190–800 nm、1,221 ポイント）を標準搭載。UV-Cut OCA-25μm の紫外線遮蔽特性と可視光高透過性を解析でき、Excel / CSV アップロードによる即時比較にも対応します。',
    chartTitle: 'UV-Cut OCA-25μm 分光透過率',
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
    title: 'お問い合わせ・技術サポート',
    description:
      '貴社のディスプレイ製品に最適なフルラミネーション工法をご提案します。OCA / OCR の選定、UV-Cut 光学フィルムの分光特性、試作評価についてお気軽にご相談ください。',
    email: 'info@fulllam-tech.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Boulevard, Silicon Valley, CA 94025',
    workingHours: '月〜金 09:00 - 18:00',
  },
};

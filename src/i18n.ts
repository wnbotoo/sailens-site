export type Locale = 'en' | 'zh' | 'ja';
export type PageKind = 'home' | 'privacy';

export const locales: Locale[] = ['en', 'zh', 'ja'];

export const localeMeta: Record<
  Locale,
  { htmlLang: string; hreflang: string; shortLabel: string; nativeLabel: string }
> = {
  en: { htmlLang: 'en', hreflang: 'en', shortLabel: 'EN', nativeLabel: 'English' },
  zh: { htmlLang: 'zh-CN', hreflang: 'zh-Hans', shortLabel: '中文', nativeLabel: '简体中文' },
  ja: { htmlLang: 'ja', hreflang: 'ja', shortLabel: '日本語', nativeLabel: '日本語' },
};

export function getPath(locale: Locale, page: PageKind): string {
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return page === 'home' ? `${prefix}/` : `${prefix}/privacy/`;
}

export const perceptionSafety: Record<Locale, { lead: string; body: string }> = {
  en: {
    lead: 'No alert is not evidence that the path is clear.',
    body: 'Sailens does not detect stairs, curbs, or drop-offs; does not assess traffic or guide road crossings; and sees only part of the scene within the camera’s field of view. It may also miss or misidentify other objects and hazards. Never rely on it to rule out danger.',
  },
  zh: {
    lead: '没有提示不能证明前方安全。',
    body: 'Sailens 不检测楼梯、路缘或落差，不评估道路交通，也不提供过马路指引；它只能处理摄像头视野内的部分画面。模型还可能漏掉或误认其他物体和危险。绝不要依靠它排除危险。',
  },
  ja: {
    lead: '案内がないことは、前方が安全である証拠にはなりません。',
    body: '階段・縁石・段差は検出せず、交通状況の評価や道路横断の誘導も行いません。また、カメラの視野内の一部しか解析しません。その他の物体や危険を見落としたり、誤認識したりする可能性があります。危険がないことの確認には決して使わないでください。',
  },
};

export const publicReportNote: Record<Locale, string> = {
  en: 'Share only information suitable for public viewing—keep videos, raw logs, and exact locations on your local device.',
  zh: '只填写可公开的信息，录像、原始日志和具体地点请留在本地。',
  ja: '公開しても問題のない情報のみを記載し、動画・生ログ・正確な位置情報は端末内に留めてください。',
};

export interface SiteCopy {
  skipToContent: string;
  navLabel: string;
  langLabel: string;
  nav: {
    safety: string;
    download: string;
    privacy: string;
    githubAria: string;
  };
  darkModeLabel: string;
  footer: {
    licenseTitle: string;
    licenseNote: string;
    repoLink: string;
    feedbackTitle: string;
    issueLink: string;
    privateReportLink: string;
    securityPolicyLink: string;
    statement: string;
    privacy: string;
  };
  home: {
    title: string;
    description: string;
    heroTitleHtml: string;
    heroLead: string;
    projectNote: string;
    safetySummary: string;
    ctaSafety: string;
    samplesHeading: string;
    samplesNote: string;
    samplesSafetyLink: string;
    samplesTablistLabel: string;
    sampleOriginal: string;
    sampleOverlay: string;
    sampleLegend: string;
    sampleAlt: (title: string) => string;
    samplePosition: (index: number, total: number) => string;
    sampleLoading: string;
    sampleError: string;
    prevAria: string;
    nextAria: string;
    safetyTitle: string;
    safetyItems: { lead: string; body?: string }[];
    operatingEnvelopeLink: string;
    devicesTitle: string;
    devicesLink: string;
    specs: { term: string; value: string }[];
    devicesNote: string;
    downloadTitle: string;
    downloadCopy: string;
    downloadCta: string;
  };
  privacy: {
    title: string;
    description: string;
    heading: string;
    lead: string;
    sections: {
      id: string;
      heading: string;
      paragraphs: string[];
      showContactLinks?: boolean;
    }[];
    contactLinks: {
      issues: string;
      advisory: string;
    };
  };
}

export const copy: Record<Locale, SiteCopy> = {
  en: {
    skipToContent: 'Skip to main content',
    navLabel: 'Main navigation',
    langLabel: 'Select language',
    nav: {
      safety: 'Safety',
      download: 'Download',
      privacy: 'Privacy',
      githubAria: 'Sailens on GitHub',
    },
    darkModeLabel: 'Dark mode',
    footer: {
      licenseTitle: 'License',
      licenseNote:
        'Distributed under AGPL-3.0. The app bundles Ultralytics YOLO models for on-device inference. The repository lists the model sources and attribution.',
      repoLink: 'View source & attribution on GitHub',
      feedbackTitle: 'Feedback & Security',
      issueLink: 'Report an issue on GitHub',
      privateReportLink: 'Privately report a vulnerability',
      securityPolicyLink: 'Security reporting policy',
      statement: 'Sailens — Experimental environmental cues for blind and low-vision people',
      privacy: 'Privacy Policy',
    },
    home: {
      title: 'Sailens — Experimental app for limited environmental cues',
      description:
        'Sailens is an experimental Android app that attempts to provide limited audio and haptic cues about selected objects and visual features in part of the rear-camera view. It may miss hazards, misidentify objects, or provide delayed, incomplete, incorrect, or no cues. It does not determine route safety.',
      heroTitleHtml: 'An experiment in limited environmental cues.',
      heroLead:
        'The app attempts to analyze selected visual features in part of the rear-camera view and may produce limited audio or vibration cues. It does not understand the whole scene or determine whether a route is safe.',
      projectNote:
        'Sailens is a personal open-source public-interest project, currently offered free of charge and maintained on a voluntary, non-commercial, best-effort basis. Updates, support, device compatibility, and continued availability are not guaranteed; the project may be paused or discontinued.',
      safetySummary:
        'Sailens is experimental software. It may miss hazards, misidentify objects, or provide delayed, incomplete, incorrect, or no cues. Do not use it to decide whether it is safe to walk or cross a road. Continue using established mobility aids and safety practices.',
      ctaSafety: 'Read safety notice',
      samplesHeading: 'On-device analysis samples',
      samplesNote:
        'These examples show selected model outputs only. They do not demonstrate complete detection, reliability, or safety. Objects may be missed; stairs, curbs, and drop-offs are not detected.',
      samplesSafetyLink: 'See full safety notice',
      samplesTablistLabel: 'Choose sample output',
      sampleOriginal: 'Original camera view',
      sampleOverlay: 'Segmentation overlay',
      sampleLegend: 'Overlay legend',
      sampleAlt: (title) =>
        `${title}: original rear-camera view on the left, semantic segmentation overlay on the right.`,
      samplePosition: (index, total) => `${index} of ${total}`,
      sampleLoading: 'Loading sample image…',
      sampleError: 'Couldn’t load this image. You can read its description below or choose another sample.',
      prevAria: 'Previous sample',
      nextAria: 'Next sample',
      safetyTitle: 'Safety Notice',
      safetyItems: [
        {
          lead: 'Sailens is experimental software, not a navigation system or safety device.',
          body: 'Do not use it as your primary or sole mobility aid, or to decide whether it is safe to walk, avoid an obstacle, or cross a road. Continue using established mobility aids and practices, including a white cane, guide dog, or orientation and mobility training. Do not reduce or change their use because of Sailens.',
        },
        perceptionSafety.en,
        {
          lead: 'Guidance is intended for walking only, but has not been validated as safe for walking.',
          body: 'It is not designed for running or other movement. Limited field recordings used a phone held upright at chest height with the rear camera facing forward; other positions have not been evaluated.',
        },
        {
          lead: 'Detection stops when the screen turns off or the app moves to the background.',
          body: 'Nothing is being analyzed while the camera is inactive.',
        },
        {
          lead: 'In the current official build, Guidance camera frames are processed on this device and are not sent to a Sailens-operated server.',
        },
      ],
      operatingEnvelopeLink: 'View operating envelope & limitations',
      devicesTitle: 'Device Requirements',
      devicesLink: 'Check device requirements',
      specs: [
        { term: 'System', value: 'Android 13 or later' },
        { term: 'Processor', value: '64-bit ARM (arm64-v8a)' },
        { term: 'Camera', value: 'Rear-facing camera' },
      ],
      devicesNote:
        'The app uses model-based semantic segmentation and object detection for selected visual features. Its output is not a verified map of safe or walkable ground.',
      downloadTitle: 'Download',
      downloadCopy: 'The APK and release notes are on GitHub Releases.',
      downloadCta: 'Download from GitHub',
    },
    privacy: {
      title: 'Privacy Policy — Sailens',
      description:
        'Camera usage, on-device frame processing, local storage, speech services, and maintainer contact for the official Sailens Android app.',
      heading: 'Privacy Policy',
      lead: 'This policy applies to the official Sailens Android app.',
      sections: [
        {
          id: 'camera',
          heading: 'Camera & Video Frames',
          paragraphs: [
            'The Guidance feature requires camera permission. The official app uses the rear-facing camera for on-device model-based analysis of selected visual features. This is experimental analysis, not a complete scene-understanding or safety check. You can manage or revoke camera permission at any time in Android app settings.',
            'Frames used by Guidance are processed on this device and are not sent to a Sailens-operated server. Release builds do not save frames as photos or videos. This statement concerns camera frames; Android’s selected speech engine or screen reader may handle prompt text according to its own provider and settings.',
          ],
        },
        {
          id: 'storage',
          heading: 'Settings, Logs & Backups',
          paragraphs: [
            'Sailens stores your preferences—such as speech, speaking rate, vibration feedback, and safety notice acknowledgment—in private app storage. It also writes local runtime logs to help diagnose startup, analysis, or output issues.',
            'The app allows Android backup and device migration. Depending on your system settings, Android may back up or transfer your settings and runtime logs.',
          ],
        },
        {
          id: 'speech',
          heading: 'Speech & Screen Readers',
          paragraphs: [
            'When both speech feedback and a screen reader such as TalkBack are active, Sailens hands prompt text to the screen reader. When only speech is enabled, prompt text is passed to Android’s text-to-speech engine. Subsequent handling depends on your chosen engine or screen reader.',
          ],
        },
        {
          id: 'contact',
          heading: 'Contact',
          paragraphs: [
            `For privacy questions or usage issues, reach out via GitHub Issues on the app repository. The maintainers are volunteers and may not be able to respond to every message. ${publicReportNote.en}`,
          ],
          showContactLinks: true,
        },
      ],
      contactLinks: {
        issues: 'GitHub Issues',
        advisory: 'Privately report a security vulnerability',
      },
    },
  },

  zh: {
    skipToContent: '跳到主要内容',
    navLabel: '主导航',
    langLabel: '选择语言',
    nav: {
      safety: '安全须知',
      download: '下载',
      privacy: '隐私',
      githubAria: '访问 Sailens GitHub 仓库',
    },
    darkModeLabel: '深色模式',
    footer: {
      licenseTitle: '开源许可',
      licenseNote:
        '本项目以 AGPL-3.0 协议分发。应用内置 Ultralytics YOLO 模型用于本机推理，模型来源与归属声明见开源仓库。',
      repoLink: '在 GitHub 查看源码与归属声明',
      feedbackTitle: '反馈与安全',
      issueLink: '通过 GitHub Issues 反馈使用或兼容问题',
      privateReportLink: '私密报告安全漏洞',
      securityPolicyLink: '安全报告说明（英中双语）',
      statement: 'Sailens — 为视障人士提供实验性环境提示',
      privacy: '隐私说明',
    },
    home: {
      title: 'Sailens｜为视障人士提供额外环境提示的实验性开源项目',
      description:
        'Sailens 是一款实验性的 Android 应用，尝试根据后置摄像头画面中的部分物体和视觉特征提供有限的语音与触觉提示。它可能漏掉危险、误认物体，或给出延迟、不完整、错误的提示，也可能完全没有提示。它不能判断路线是否安全。',
      heroTitleHtml: '尝试提供有限环境提示的一项实验。',
      heroLead:
        '应用尝试在本机分析后置摄像头画面中的部分视觉特征，并可能针对部分物体或场景信息提供有限的语音和震动提示。它无法理解完整场景，也不能判断路线是否安全。',
      projectNote:
        'Sailens 是个人发起的开源公益项目，目前免费提供，并以志愿、非商业、尽力而为的方式维护。不承诺持续更新、技术支持、设备兼容性或长期可用；项目可能暂停或停止维护。',
      safetySummary:
        'Sailens 是实验性软件，可能漏掉危险、误认物体，或给出延迟、不完整、错误或缺失的提示。不要依靠它判断是否可以行走或过马路。请继续使用既有出行辅助工具和安全方法。',
      ctaSafety: '阅读安全须知',
      samplesHeading: '本机分析的实景样例',
      samplesNote:
        '这些图片仅展示部分模型输出，不代表应用能够完整识别障碍物，也不构成可靠性或安全性证明。物体可能漏检；楼梯、路缘和落差无法检测。',
      samplesSafetyLink: '查看完整安全须知',
      samplesTablistLabel: '切换实景样本',
      sampleOriginal: '相机原图',
      sampleOverlay: '语义分割叠加图',
      sampleLegend: '颜色图例',
      sampleAlt: (title) => `${title}：左侧为后置相机原图，右侧为语义分割叠加图。`,
      samplePosition: (index, total) => `第 ${index} 张，共 ${total} 张`,
      sampleLoading: '正在加载样例图片…',
      sampleError: '样例图片加载失败。你可以阅读下方说明，或切换到其他样例。',
      prevAria: '上一张样本',
      nextAria: '下一张样本',
      safetyTitle: '安全须知',
      safetyItems: [
        {
          lead: 'Sailens 是实验性软件，不是导航系统或安全设备。',
          body: '不要将它作为主要或唯一的出行辅助工具，也不要依靠它判断是否可以行走、避开障碍或过马路。请继续使用既有辅助工具和安全方法，包括盲杖、导盲犬及定向与行走训练。不要因为 Sailens 而减少或改变它们的使用。',
        },
        perceptionSafety.zh,
        {
          lead: 'Guidance 仅面向步行场景，但尚未经过安全步行验证。',
          body: '它不适用于跑步或其他移动方式。有限的实地录制使用的是竖直拿在胸前、后置摄像头朝向前方的手机；其他持握方式尚未评估。',
        },
        {
          lead: '熄屏或切到后台时，摄像头会停止，什么都没有在检测。',
        },
        {
          lead: '官方发行版中的 Guidance 相机画面只在本机处理，不会发送到 Sailens 运营的服务器。',
        },
      ],
      operatingEnvelopeLink: '查看适用范围与局限（英文）',
      devicesTitle: '设备要求',
      devicesLink: '查看设备要求',
      specs: [
        { term: '系统', value: 'Android 13 及以上' },
        { term: '处理器', value: '64 位 ARM（arm64-v8a）' },
        { term: '相机', value: '后置摄像头' },
      ],
      devicesNote: '应用使用模型对部分视觉特征进行语义分割和物体检测；其输出不是经过验证的安全或可通行区域地图。',
      downloadTitle: '下载',
      downloadCopy: 'APK 和版本说明见 GitHub Releases。',
      downloadCta: '在 GitHub 下载',
    },
    privacy: {
      title: '隐私说明｜Sailens',
      description:
        'Sailens 官方 Android 版的相机用途、画面处理和保存方式、系统语音服务及维护者联系渠道。',
      heading: '隐私说明',
      lead: '本说明适用于 Sailens 官方 Android 应用。',
      sections: [
        {
          id: 'camera',
          heading: '相机与画面',
          paragraphs: [
            'Guidance 功能需要相机权限。官方应用使用后置摄像头在本机对画面中的部分视觉特征进行模型分析。这是实验性分析，不是完整的场景理解或安全检查。你可以在 Android 的应用权限设置中管理或撤销相机权限。',
            'Guidance 使用的相机画面只在本机处理，不会发送到 Sailens 运营的服务器。正式版不会将画面保存为照片或录像。本说明仅针对相机画面；Android 所选的语音引擎或读屏服务可能按照其自身提供方和设置处理提示文字。',
          ],
        },
        {
          id: 'storage',
          heading: '设置、日志与备份',
          paragraphs: [
            '应用在自己的存储空间保存设置，例如语音、语速、震动偏好及安全须知确认记录。应用也会写入运行日志，用于排查启动、分析和输出等问题。',
            '应用允许 Android 备份与设备迁移。根据你的系统设置，Android 可能备份或迁移应用的设置和运行日志。',
          ],
        },
        {
          id: 'speech',
          heading: '语音与读屏',
          paragraphs: [
            '语音和 TalkBack 等读屏服务同时开启时，应用将提示文字交给读屏服务。只开启语音时，提示文字交给 Android 的文字转语音引擎。文字的后续处理取决于你使用的引擎或读屏服务。',
          ],
        },
        {
          id: 'contact',
          heading: '联系维护者',
          paragraphs: [
            `隐私疑问和使用问题可通过发行仓的 GitHub Issues 联系维护者。维护者为志愿者，可能无法回复每一条消息。${publicReportNote.zh}`,
          ],
          showContactLinks: true,
        },
      ],
      contactLinks: {
        issues: '通过 GitHub Issues 联系维护者',
        advisory: '私密报告安全漏洞',
      },
    },
  },

  ja: {
    skipToContent: '本文へ移動',
    navLabel: 'メインナビゲーション',
    langLabel: '言語を選択',
    nav: {
      safety: '安全上の注意',
      download: 'ダウンロード',
      privacy: 'プライバシー',
      githubAria: 'Sailens の GitHub リポジトリ',
    },
    darkModeLabel: 'ダークモード',
    footer: {
      licenseTitle: 'ライセンス',
      licenseNote:
        'AGPL-3.0 ライセンスのもとで配布しています。端末内推論用の Ultralytics YOLO モデルを同梱しています。モデルの出典と帰属表示はリポジトリに記載しています。',
      repoLink: 'GitHub でソースコードと帰属表示を見る',
      feedbackTitle: 'フィードバック・セキュリティ',
      issueLink: 'GitHub Issues で不具合や互換性を報告',
      privateReportLink: 'セキュリティ脆弱性を非公開で報告',
      securityPolicyLink: 'セキュリティポリシー（英語・中国語）',
      statement: 'Sailens — 視覚障害のある方への実験的な環境情報提示',
      privacy: 'プライバシーポリシー',
    },
    home: {
      title: 'Sailens — 視覚障害のある方への実験的な環境情報提示アプリ',
      description:
        'Sailens は実験的な Android アプリです。背面カメラの映像に含まれる一部の物体や視覚的特徴について、限られた音声・振動による情報提示を試みます。危険を見落としたり、物体を誤認識したり、遅延・不完全・誤った案内、または案内がまったく出ない場合があります。経路の安全性を判断するものではありません。',
      heroTitleHtml: '限られた環境情報の提示を試みる実験。',
      heroLead:
        '背面カメラの映像に含まれる一部の視覚的特徴を端末内で解析し、限られた音声・振動による情報を提示することを試みます。シーン全体を理解したり、経路の安全性を判断したりするものではありません。',
      projectNote:
        'Sailens は個人によるオープンソースの公益プロジェクトです。現在は無料で提供し、ボランティアによる非営利・可能な範囲での保守を行っています。継続的な更新、サポート、端末互換性、提供継続は保証されず、プロジェクトを一時停止または終了する場合があります。',
      safetySummary:
        'Sailens は実験的なソフトウェアです。危険を見落としたり、物体を誤認識したり、遅延・不完全・誤った案内、または案内が出ない場合があります。歩行や道路横断の安全判断には使用しないでください。これまでの移動支援手段と安全確認方法を引き続きご利用ください。',
      ctaSafety: '安全上の注意を読む',
      samplesHeading: '端末内解析のサンプル',
      samplesNote:
        'これらは一部のモデル出力例にすぎず、すべての障害物を検出できることや、信頼性・安全性を示すものではありません。物体を見落とすことがあり、階段・縁石・段差は検出できません。',
      samplesSafetyLink: '安全上の注意をすべて読む',
      samplesTablistLabel: 'サンプル出力を切り替え',
      sampleOriginal: 'カメラの元画像',
      sampleOverlay: 'セグメンテーション表示',
      sampleLegend: '色の凡例',
      sampleAlt: (title) => `${title}：左は背面カメラの元画像、右はセマンティックセグメンテーション表示。`,
      samplePosition: (index, total) => `全 ${total} 枚中 ${index} 枚目`,
      sampleLoading: 'サンプル画像を読み込み中…',
      sampleError: '画像を読み込めませんでした。下の説明を読むか、別のサンプルを選んでください。',
      prevAria: '前のサンプル',
      nextAria: '次のサンプル',
      safetyTitle: '安全上の注意',
      safetyItems: [
        {
          lead: 'Sailens は実験的なソフトウェアであり、ナビゲーションシステムや安全装置ではありません。',
          body: '主たる、または唯一の移動支援手段として使用しないでください。歩行、障害物の回避、道路横断が安全かどうかの判断にも使用しないでください。白杖・盲導犬・歩行訓練など、これまでの移動支援手段や安全確認方法を引き続きご利用ください。Sailens を理由にそれらの使用を減らしたり変更したりしないでください。',
        },
        perceptionSafety.ja,
        {
          lead: 'Guidance は歩行時のみを想定していますが、安全な歩行に使用できることは検証されていません。',
          body: '走行やその他の移動方法向けには設計されていません。限られた実地録画では、背面カメラを前方に向けてスマートフォンを胸の高さで縦に保持しました。それ以外の持ち方は評価されていません。',
        },
        {
          lead: '画面がオフになったりバックグラウンドへ移行するとカメラは停止し、検出は行われません。',
        },
        {
          lead: '公式版の Guidance で使用するカメラ映像は端末内で処理され、Sailens が運営するサーバーには送信されません。',
        },
      ],
      operatingEnvelopeLink: '適用範囲と制限事項を見る（英語）',
      devicesTitle: '動作要件',
      devicesLink: '動作要件を確認する',
      specs: [
        { term: 'OS', value: 'Android 13 以降' },
        { term: 'プロセッサ', value: '64 ビット ARM（arm64-v8a）' },
        { term: 'カメラ', value: '背面カメラ' },
      ],
      devicesNote:
        '一部の視覚的特徴を対象に、モデルによるセマンティックセグメンテーションと物体検出を行います。その出力は安全な経路や歩行可能な地面を示す検証済みの地図ではありません。',
      downloadTitle: 'ダウンロード',
      downloadCopy: 'APK とリリースノートは GitHub Releases で確認できます。',
      downloadCta: 'GitHub からダウンロード',
    },
    privacy: {
      title: 'プライバシーポリシー — Sailens',
      description:
        '公式 Sailens Android アプリにおけるカメラ利用、端末内映像処理、ローカル保存、音声読み上げサービスおよび連絡先について。',
      heading: 'プライバシーポリシー',
      lead: 'このポリシーは Sailens の公式 Android アプリに適用されます。',
      sections: [
        {
          id: 'camera',
          heading: 'カメラと映像フレーム',
          paragraphs: [
            'Guidance 機能にはカメラ権限が必要です。公式アプリは背面カメラの映像を端末内でモデル解析し、選択された視覚的特徴を処理します。これは実験的な解析であり、シーン全体の理解や安全確認を行うものではありません。カメラ権限は Android のアプリ設定からいつでも管理・取り消しできます。',
            'Guidance に使用するカメラ映像は端末内で処理され、Sailens が運営するサーバーには送信されません。正式版では写真や動画として保存されません。この説明はカメラ映像に関するものです。Android で選択した音声エンジンやスクリーンリーダーは、それぞれの提供元や設定に従って案内テキストを処理する場合があります。',
          ],
        },
        {
          id: 'storage',
          heading: '設定・ログ・バックアップ',
          paragraphs: [
            '音声・読み上げ速度・振動設定・安全確認の同意記録などの設定はアプリ専用領域に保存されます。起動や解析・出力の不具合調査のため、ローカル動作ログも記録されます。',
            '本アプリは Android のバックアップおよび端末移行を許可しています。お使いの端末設定によっては、設定と動作ログがバックアップまたは移行される場合があります。',
          ],
        },
        {
          id: 'speech',
          heading: '音声とスクリーンリーダー',
          paragraphs: [
            '音声案内と TalkBack などのスクリーンリーダーを併用している場合、案内テキストはスクリーンリーダーへ渡されます。音声案内のみ有効な場合は Android のテキスト読み上げエンジンへ渡されます。その後の扱いはご利用のエンジンまたはスクリーンリーダーに依存します。',
          ],
        },
        {
          id: 'contact',
          heading: 'お問い合わせ',
          paragraphs: [
            `プライバシーや利用に関するご質問は、アプリリポジトリの GitHub Issues よりご連絡ください。メンテナーはボランティアであり、すべてのお問い合わせに返信できるとは限りません。${publicReportNote.ja}`,
          ],
          showContactLinks: true,
        },
      ],
      contactLinks: {
        issues: 'GitHub Issues で連絡する',
        advisory: 'セキュリティ脆弱性を非公開で報告',
      },
    },
  },
};

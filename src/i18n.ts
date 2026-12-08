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
    lead: 'No alert does not mean the path is clear.',
    body: 'Sailens cannot detect stairs, curbs, or drop-offs, cannot guide street crossings, and cannot see outside the camera’s field of view. Glass doors, water, and sculptures may be missed—do not rely on it to rule out danger.',
  },
  zh: {
    lead: '没有提示不等于前方能走。',
    body: 'Sailens 看不到楼梯、路缘和落差，不能指引过马路，也看不到摄像头视野以外的东西。玻璃门、水面和雕塑这类不常见的物体可能漏检，请不要依赖它排除这些危险。',
  },
  ja: {
    lead: '案内がないことは、前方が安全であることを意味しません。',
    body: '階段・縁石・段差は検出できず、横断歩道の誘導もできません。またカメラの視野外は認識できません。ガラス扉・水面・彫刻など特殊な対象は見落とす可能性があるため、危険の除外には頼らないでください。',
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
    downloadCopy: (version: string) => string;
    downloadCta: string;
  };
  privacy: {
    title: string;
    description: string;
    heading: string;
    lead: (version: string) => string;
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
        'Distributed under AGPL-3.0. v1 bundles Ultralytics YOLO models for on-device inference; full model provenance and attribution notices are maintained in the repository.',
      repoLink: 'View source & attribution on GitHub',
      feedbackTitle: 'Feedback & Security',
      issueLink: 'Report an issue on GitHub',
      privateReportLink: 'Privately report a vulnerability',
      securityPolicyLink: 'Security reporting policy',
      statement: 'Sailens — Walking assistance for blind and low-vision people',
      privacy: 'Privacy Policy',
    },
    home: {
      title: 'Sailens — Walking assistance for blind and low-vision people',
      description:
        'Sailens is a free, open-source Android walking-assistance app for blind and low-vision people, providing on-device speech and vibration cues.',
      heroTitleHtml: 'Walking assistance for blind and low&#8209;vision&#160;people.',
      heroLead:
        'Sailens uses an Android phone’s rear camera to analyze the path ahead locally on your device, providing real-time guidance through speech and vibration.',
      ctaSafety: 'Read safety notice',
      samplesHeading: 'On-device analysis samples',
      samplesNote: 'Visual examples only—Sailens cannot detect stairs, curbs, or drop-offs.',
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
          lead: 'Sailens is an assistive tool and cannot replace a white cane, guide dog, or orientation and mobility training.',
          body: 'Continue using your familiar methods to confirm the path ahead is safe.',
        },
        perceptionSafety.en,
        {
          lead: 'For walking only.',
          body: 'Not intended for running or other modes of travel. Hold your phone upright at chest height with the rear camera facing forward.',
        },
        {
          lead: 'Detection stops when the screen turns off or the app moves to the background.',
          body: 'Nothing is being analyzed while the camera is inactive.',
        },
        {
          lead: 'All frames are processed on this device and never uploaded.',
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
        'v1 uses semantic segmentation and object detection. Depth estimation is planned for a future release.',
      downloadTitle: 'Download',
      downloadCopy: (v) => `Find the signed Sailens v${v} APK and release notes on GitHub Releases.`,
      downloadCta: 'Download from GitHub',
    },
    privacy: {
      title: 'Privacy Policy — Sailens',
      description:
        'Camera usage, on-device frame processing, local storage, speech services, and maintainer contact for the official Sailens Android app.',
      heading: 'Privacy Policy',
      lead: (v) => `Applies to the official Sailens Android app v${v}.`,
      sections: [
        {
          id: 'camera',
          heading: 'Camera & Video Frames',
          paragraphs: [
            'Walking assistance requires camera permission. Sailens uses your phone’s rear-facing camera to observe the path ahead. You can manage or revoke camera permission at any time in Android app settings.',
            'Live frames are held briefly in memory to identify the ground plane and obstacles. Release builds do not save frames as photos or videos. All processing stays on your device and is never uploaded.',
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
            `For privacy questions or usage issues, reach out via GitHub Issues on the app repository. ${publicReportNote.en}`,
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
        '本项目以 AGPL-3.0 协议分发。v1 内置 Ultralytics YOLO 模型用于本机推理，完整的模型来源与归属声明见开源仓库。',
      repoLink: '在 GitHub 查看源码与归属声明',
      feedbackTitle: '反馈与安全',
      issueLink: '通过 GitHub Issues 反馈使用或兼容问题',
      privateReportLink: '私密报告安全漏洞',
      securityPolicyLink: '安全报告说明（英中双语）',
      statement: 'Sailens — 为盲人和低视力用户提供步行辅助',
      privacy: '隐私说明',
    },
    home: {
      title: 'Sailens｜盲人和低视力用户的步行辅助',
      description:
        'Sailens 是面向盲人和低视力用户的免费开源 Android 步行辅助应用，在本机分析前方画面，通过语音和震动提供提示。',
      heroTitleHtml: '<span class="inline-block break-keep">盲人和低视力用户</span>的步行辅助。',
      heroLead:
        'Sailens 使用 Android 手机的后置摄像头在本机分析前方画面，通过语音和震动提供实时提示。',
      ctaSafety: '阅读安全须知',
      samplesHeading: '本机分析的实景样例',
      samplesNote: '仅作画面演示——Sailens 无法检测楼梯、路缘和落差。',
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
          lead: 'Sailens 是辅助工具，不能替代盲杖、导盲犬或定向行走训练。',
          body: '请继续用你熟悉的方式确认前方安全。',
        },
        perceptionSafety.zh,
        {
          lead: '只在步行时使用，不支持跑步或其他移动方式。',
          body: '请把手机竖着拿在胸前，后置摄像头朝向前进方向。',
        },
        {
          lead: '熄屏或切到后台时，摄像头会停止，什么都没有在检测。',
        },
        {
          lead: '画面只在这台手机上处理，不会上传。',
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
      devicesNote: 'v1 使用语义分割和物体检测。深度功能留到后续版本。',
      downloadTitle: '下载',
      downloadCopy: (v) => `在 GitHub Releases 获取 Sailens v${v} 的签名 APK 和版本说明。`,
      downloadCta: '在 GitHub 下载',
    },
    privacy: {
      title: '隐私说明｜Sailens',
      description:
        'Sailens 官方 Android 版的相机用途、画面处理和保存方式、系统语音服务及维护者联系渠道。',
      heading: '隐私说明',
      lead: (v) => `适用于 Sailens 官方 Android 版 v${v}。`,
      sections: [
        {
          id: 'camera',
          heading: '相机与画面',
          paragraphs: [
            '步行辅助需要相机权限。Sailens 通过手机的后置摄像头获取前方画面。你可以在 Android 的应用权限设置中管理相机权限。',
            '应用将实时画面暂存在内存中，用于识别地面和障碍物。正式版的步行辅助不会将画面保存为照片或录像。画面只在这台手机上处理，不会上传。',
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
            `隐私疑问和使用问题可通过发行仓的 GitHub Issues 联系维护者。${publicReportNote.zh}`,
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
        'AGPL-3.0 ライセンスのもとで配布しています。v1 は端末内推論に Ultralytics YOLO モデルを同梱しており、モデル由来と帰属表示の詳細はリポジトリに記載しています。',
      repoLink: 'GitHub でソースコードと帰属表示を見る',
      feedbackTitle: 'フィードバック・セキュリティ',
      issueLink: 'GitHub Issues で不具合や互換性を報告',
      privateReportLink: 'セキュリティ脆弱性を非公開で報告',
      securityPolicyLink: 'セキュリティポリシー（英語・中国語）',
      statement: 'Sailens — 視覚障害のある方のための歩行支援',
      privacy: 'プライバシーポリシー',
    },
    home: {
      title: 'Sailens — 視覚障害のある方のための歩行支援アプリ',
      description:
        'Sailens は全盲・ロービジョンの方に向けた無料オープンソースの Android 歩行支援アプリです。端末内のみで前方を解析し、音声と振動で案内します。',
      heroTitleHtml: '視覚障害のある方のための歩行支援。',
      heroLead:
        'Android スマートフォンの背面カメラで前方を端末内のみで解析し、音声と振動によってリアルタイムに案内します。',
      ctaSafety: '安全上の注意を読む',
      samplesHeading: '端末内解析のサンプル',
      samplesNote: '表示例です。階段・縁石・段差は検出できません。',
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
          lead: 'Sailens は補助ツールであり、白杖・盲導犬・歩行訓練の代わりにはなりません。',
          body: 'これまで通り、ご自身の慣れた方法で前方の安全を確認してください。',
        },
        perceptionSafety.ja,
        {
          lead: '歩行時のみご使用ください。',
          body: '走行やその他の移動手段には対応していません。背面カメラを進行方向に向け、スマートフォンを胸の前で縦に持ってください。',
        },
        {
          lead: '画面がオフになったりバックグラウンドへ移行するとカメラは停止し、検出は行われません。',
        },
        {
          lead: '映像はこの端末内でのみ処理され、外部にアップロードされることはありません。',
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
        'v1 ではセマンティックセグメンテーションと物体検出を使用します。深度推定は今後のバージョンで対応予定です。',
      downloadTitle: 'ダウンロード',
      downloadCopy: (v) => `Sailens v${v} の署名済み APK とリリースノートは GitHub Releases で確認できます。`,
      downloadCta: 'GitHub からダウンロード',
    },
    privacy: {
      title: 'プライバシーポリシー — Sailens',
      description:
        '公式 Sailens Android アプリにおけるカメラ利用、端末内映像処理、ローカル保存、音声読み上げサービスおよび連絡先について。',
      heading: 'プライバシーポリシー',
      lead: (v) => `公式 Sailens Android アプリ v${v} に適用されます。`,
      sections: [
        {
          id: 'camera',
          heading: 'カメラと映像フレーム',
          paragraphs: [
            '歩行支援機能にはカメラ権限が必要です。Sailens はスマートフォンの背面カメラから前方の映像を取得します。カメラ権限は Android のアプリ設定からいつでも管理・取り消しできます。',
            'ライブ映像は地面や障害物の認識のためにメモリ上でのみ一時処理されます。正式版の歩行支援では写真や動画として保存せず、すべての処理は端末内で完結しアップロードされません。',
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
            `プライバシーや利用に関するご質問は、アプリリポジトリの GitHub Issues よりご連絡ください。${publicReportNote.ja}`,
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

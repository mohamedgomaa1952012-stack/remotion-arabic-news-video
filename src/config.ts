import {z} from 'zod';

/**
 * الرابط المباشر لملف الصوت MP3 على Google Drive.
 */
export const DEFAULT_AUDIO_URL =
  'https://drive.google.com/uc?export=download&id=1_0vp7LZkFthvUbq7-etJt4fCyx4Eo5ll';

export const DEFAULT_AUDIO_FILE = 'voiceover.mp3';
export const DEFAULT_DURATION_SECONDS = 111.673469;
export const FPS = 30;
export const TRANSITION_FRAMES = 15;

export const sceneIconSchema = z.enum(['spark', 'bolt', 'shield', 'target']);
export type SceneIcon = z.infer<typeof sceneIconSchema>;

export const highlightSceneSchema = z.object({
  badge: z.string(),
  title: z.string(),
  body: z.string(),
  points: z.array(z.string()).default([]),
  icon: sceneIconSchema.default('spark'),
  /** الوزن النسبي لمدة المشهد (مضبوط بالثواني لتوقيت التعليق الصوتي الفعلي) */
  weight: z.number().positive().default(1),
});

export type HighlightSceneData = z.infer<typeof highlightSceneSchema>;

export const videoPropsSchema = z.object({
  brandTag: z.string(),
  introBadge: z.string(),
  introTitle: z.string(),
  introSubtitle: z.string(),
  introWeight: z.number().positive().default(9),
  scenes: z.array(highlightSceneSchema).min(1).max(8),
  outroBadge: z.string(),
  outroTitle: z.string(),
  outroSubtitle: z.string(),
  outroCta: z.string(),
  outroWeight: z.number().positive().default(9.673469),
  theme: z.object({
    bgPrimary: z.string(),
    bgSecondary: z.string(),
    accent: z.string(),
    accentSecondary: z.string(),
    textPrimary: z.string(),
    textMuted: z.string(),
    surface: z.string(),
  }),
  audioFile: z.string().default(DEFAULT_AUDIO_FILE),
  audioUrl: z.string().default(DEFAULT_AUDIO_URL),
  hasAudio: z.boolean().default(true),
  audioDurationSeconds: z.number().positive().optional(),
  voiceVolume: z.number().min(0).max(1.5).default(1),
  enableSfx: z.boolean().default(true),
  sfxVolume: z.number().min(0).max(1).default(0.22),
});

export type VideoProps = z.infer<typeof videoPropsSchema>;

/**
 * المحتوى العربي مضبوط ومُزامن بدقة مع ملف الصوت الفعلي (1:51.67):
 * - 00:00 -> 00:09  المقدمة
 * - 00:09 -> 00:28  الخبر الأول (الرياضة)
 * - 00:28 -> 00:51  الخبر الثاني (المطارات وأزمة أصالة)
 * - 00:51 -> 01:07  الخبر الثالث (قانون التصالح ورسائل دمشق)
 * - 01:07 -> 01:27  الخبر الرابع (أخبار العالم - كوبا)
 * - 01:27 -> 01:42  الاقتصاد والطقس
 * - 01:42 -> 01:51.67  الخاتمة والتفاعل
 */
export const defaultVideoProps: VideoProps = {
  brandTag: 'حصاد الأخبار • 28 ديسمبر 2026',
  introBadge: 'نشرة الإثنين',
  introTitle: 'حصاد أخبار مصر والعالم في دقيقة',
  introSubtitle: 'أهم أحداث النهاردة — الإثنين 28 ديسمبر 2026',
  introWeight: 9,
  scenes: [
    {
      badge: 'الرياضة',
      title: 'قمة الأهلي وأخبار الكرة',
      body: 'مواجهة مرتقبة بين الأهلي والاتحاد السكندري الليلة وسط غيابات مؤثرة، والزمالك يؤكد استمرار أحمد فتوح، وترابزون سبور يتصدر مشاهدات الدوري التركي بفضل محمد صلاح.',
      points: [
        'الأهلي × الاتحاد السكندري',
        'استمرار أحمد فتوح بالزمالك',
        'تصدّر صلاح باليوتيوب',
      ],
      icon: 'bolt',
      weight: 19,
    },
    {
      badge: 'المطارات والفن',
      title: 'قرار المطارات وأزمة أصالة',
      body: 'المطارات المصرية تعمم إلغاء كارت الجوازات الورقي للمسافر المصري في 13 مطاراً دولياً. وعلى جانب الفن، أصالة تحذف فيديو توضيح أزمة محمد منير بعد منعها من الغناء بمصر.',
      points: [
        'إلغاء الكارت في 13 مطاراً',
        'حذف فيديو توضيح أصالة',
      ],
      icon: 'spark',
      weight: 23,
    },
    {
      badge: 'الداخل والسياسة',
      title: 'التصالح ورسائل دمشق',
      body: 'مشروع قانون جديد أمام مجلس النواب لفتح باب التصالح في مخالفات البناء لحالات جديدة، ورسائل مصرية حاسمة من دمشق: لا لتقسيم سوريا ونرفض التوغلات الإسرائيلية.',
      points: [
        'فتح باب التصالح بالبرلمان',
        'رسائل حاسمة من دمشق',
      ],
      icon: 'shield',
      weight: 16,
    },
    {
      badge: 'أخبار العالم',
      title: 'ضربة أمريكية لكوبا',
      body: 'الجيش الأمريكي ينفذ هجوماً بـ 32 قنبلة وطائرات F-35 على 4 مستودعات في كوبا، وترامب يرفض استمرار النظام الحالي مع إلغاء رحلات ميامي إلى هافانا.',
      points: [
        '32 قنبلة وطائرات F-35',
        'إلغاء رحلات ميامي – هافانا',
      ],
      icon: 'target',
      weight: 20,
    },
    {
      badge: 'الاقتصاد والطقس',
      title: 'الدولار والذهب وحالة الجو',
      body: 'استقرار الدولار في البنك الأهلي والذهب عيار 24 يسجل 6411 جنيهاً مع تراجع طفيف لليورو، والأرصاد تحذر من تكاثر السحب وفرص أمطار بالسواحل الشمالية الغربية.',
      points: [
        'عيار 24: 6411 جنيهاً',
        'أمطار بالسواحل الشمالية',
      ],
      icon: 'spark',
      weight: 15,
    },
  ],
  outroBadge: 'تفاعل معنا',
  outroTitle: 'توقعاتك لماتش الأهلي والاتحاد؟',
  outroSubtitle: 'اكتب توقعك في الكومنتات وما تنساش الفولو عشان حصاد بكرة',
  outroCta: 'تابعنا لحصاد بكرة',
  outroWeight: 9.673469,
  theme: {
    bgPrimary: '#06111F',
    bgSecondary: '#0E243B',
    accent: '#2EE6A6',
    accentSecondary: '#F5C451',
    textPrimary: '#F8FAFC',
    textMuted: '#B6C6D8',
    surface: 'rgba(255, 255, 255, 0.06)',
  },
  audioFile: DEFAULT_AUDIO_FILE,
  audioUrl: DEFAULT_AUDIO_URL,
  hasAudio: true,
  audioDurationSeconds: DEFAULT_DURATION_SECONDS,
  voiceVolume: 1,
  enableSfx: true,
  sfxVolume: 0.22,
};

export interface TimelineSegment {
  id: string;
  startFrame: number;
  durationInFrames: number;
}

/**
 * يحسب مدد المشاهد بحيث يغطي مجموعها (مع احتساب تداخل الانتقالات)
 * كامل مدة الفيديو المطابقة للملف الصوتي.
 */
export const computeSceneDurations = (
  totalFrames: number,
  weights: number[],
  transitionFrames: number = TRANSITION_FRAMES,
): number[] => {
  const count = weights.length;
  if (count === 0) return [];
  if (count === 1) return [totalFrames];

  const effectiveTransition = Math.min(
    transitionFrames,
    Math.floor(totalFrames / (count * 3)),
  );
  const totalOverlap = effectiveTransition * (count - 1);
  const grossFrames = totalFrames + totalOverlap;
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  const raw = weights.map((w) => Math.max(45, Math.round((w / totalWeight) * grossFrames)));
  const currentSum = raw.reduce((acc, d) => acc + d, 0);
  const diff = grossFrames - currentSum;
  raw[raw.length - 1] = Math.max(45, raw[raw.length - 1] + diff);

  return raw;
};

export const computeSceneStarts = (
  durations: number[],
  transitionFrames: number = TRANSITION_FRAMES,
): number[] => {
  const starts: number[] = [];
  let cursor = 0;
  for (let i = 0; i < durations.length; i++) {
    starts.push(cursor);
    cursor += durations[i] - transitionFrames;
  }
  return starts;
};

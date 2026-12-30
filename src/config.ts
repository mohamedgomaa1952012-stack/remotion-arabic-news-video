import {z} from 'zod';

/**
 * الرابط المباشر لملف الصوت MP3 على Google Drive.
 */
export const DEFAULT_AUDIO_URL =
  'https://drive.google.com/uc?export=download&id=1_0vp7LZkFthvUbq7-etJt4fCyx4Eo5ll';

export const DEFAULT_AUDIO_FILE = 'voiceover.mp3';
export const DEFAULT_DURATION_SECONDS = 111.673469;
export const FPS = 24;
export const TRANSITION_FRAMES = 12;

export const sceneIconSchema = z.enum(['spark', 'bolt', 'shield', 'target']);
export type SceneIcon = z.infer<typeof sceneIconSchema>;

export const illustrationKeySchema = z.enum([
  'sports',
  'airport_music',
  'politics',
  'world_strike',
  'economy_weather',
]);
export type IllustrationKey = z.infer<typeof illustrationKeySchema>;

export const timeRangeSchema = z.object({
  startSeconds: z.number().nonnegative(),
  endSeconds: z.number().positive(),
});

export type TimeRange = z.infer<typeof timeRangeSchema>;

export const timedTextSegmentSchema = z.object({
  text: z.string(),
  startSeconds: z.number().nonnegative(),
  endSeconds: z.number().positive(),
});

export type TimedTextSegment = z.infer<typeof timedTextSegmentSchema>;

export const highlightSceneSchema = z.object({
  badge: z.string(),
  title: z.string(),
  body: z.string(),
  points: z.array(z.string()).default([]),
  icon: sceneIconSchema.default('spark'),
  illustration: illustrationKeySchema.optional(),
  /** الوزن النسبي لمدة المشهد (مضبوط بالثواني لتوقيت التعليق الصوتي الفعلي) */
  weight: z.number().positive().default(1),
  /** توقيت كتابة العنوان بنظام الآلة الكاتبة (بالثواني داخل المشهد) */
  titleCue: timeRangeSchema.optional(),
  /** تقسيم نص الخبر إلى مقاطع متزامنة مع جُمل التعليق الصوتي */
  bodySegments: z.array(timedTextSegmentSchema).optional(),
  /** لحظة ظهور كل نقطة توضيحية بالثواني داخل المشهد */
  pointStartSeconds: z.array(z.number().nonnegative()).optional(),
});

export type HighlightSceneData = z.infer<typeof highlightSceneSchema>;

export const videoPropsSchema = z.object({
  brandTag: z.string(),
  introBadge: z.string(),
  introTitle: z.string(),
  introSubtitle: z.string(),
  introWeight: z.number().positive().default(9),
  introTitleCue: timeRangeSchema.optional(),
  introSubtitleCue: timeRangeSchema.optional(),
  scenes: z.array(highlightSceneSchema).min(1).max(8),
  outroBadge: z.string(),
  outroTitle: z.string(),
  outroSubtitle: z.string(),
  outroCta: z.string(),
  outroWeight: z.number().positive().default(9.673469),
  outroTitleCue: timeRangeSchema.optional(),
  outroSubtitleCue: timeRangeSchema.optional(),
  outroCtaStartSeconds: z.number().nonnegative().optional(),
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
  introTitleCue: {startSeconds: 0.2, endSeconds: 3.6},
  introSubtitleCue: {startSeconds: 2.8, endSeconds: 6.8},
  scenes: [
    {
      badge: 'الرياضة',
      title: 'قمة الأهلي وأخبار الكرة',
      body: 'مواجهة مرتقبة بين الأهلي والاتحاد السكندري الليلة وسط غيابات مؤثرة، والزمالك يؤكد استمرار أحمد فتوح، وترابزون سبور يتصدر مشاهدات الدوري التركي بفضل محمد صلاح.',
      titleCue: {startSeconds: 0.25, endSeconds: 1.9},
      bodySegments: [
        {
          text: 'مواجهة مرتقبة بين الأهلي والاتحاد السكندري الليلة وسط غيابات مؤثرة،',
          startSeconds: 0.4,
          endSeconds: 5.9,
        },
        {
          text: ' والزمالك يؤكد استمرار أحمد فتوح،',
          startSeconds: 6.25,
          endSeconds: 11.4,
        },
        {
          text: ' وترابزون سبور يتصدر مشاهدات الدوري التركي بفضل محمد صلاح.',
          startSeconds: 12.3,
          endSeconds: 18.2,
        },
      ],
      points: [
        'الأهلي × الاتحاد السكندري',
        'استمرار أحمد فتوح بالزمالك',
        'تصدّر صلاح باليوتيوب',
      ],
      pointStartSeconds: [1.2, 7.0, 13.2],
      icon: 'bolt',
      illustration: 'sports',
      weight: 19,
    },
    {
      badge: 'المطارات والفن',
      title: 'قرار المطارات وأزمة أصالة',
      body: 'المطارات المصرية تعمم إلغاء كارت الجوازات الورقي للمسافر المصري في 13 مطاراً دولياً. وعلى جانب الفن، أصالة تحذف فيديو توضيح أزمة محمد منير بعد منعها من الغناء بمصر.',
      titleCue: {startSeconds: 0.4, endSeconds: 4.1},
      bodySegments: [
        {
          text: 'المطارات المصرية تعمم إلغاء كارت الجوازات الورقي للمسافر المصري في 13 مطاراً دولياً.',
          startSeconds: 5.3,
          endSeconds: 13.8,
        },
        {
          text: ' وعلى جانب الفن، أصالة تحذف فيديو توضيح أزمة محمد منير بعد منعها من الغناء بمصر.',
          startSeconds: 14.3,
          endSeconds: 22.6,
        },
      ],
      points: [
        'إلغاء الكارت في 13 مطاراً',
        'حذف فيديو توضيح أصالة',
      ],
      pointStartSeconds: [8.0, 15.5],
      icon: 'spark',
      illustration: 'airport_music',
      weight: 23,
    },
    {
      badge: 'الداخل والسياسة',
      title: 'التصالح ورسائل دمشق',
      body: 'مشروع قانون جديد أمام مجلس النواب لفتح باب التصالح في مخالفات البناء لحالات جديدة، ورسائل مصرية حاسمة من دمشق: لا لتقسيم سوريا ونرفض التوغلات الإسرائيلية.',
      titleCue: {startSeconds: 0.3, endSeconds: 2.5},
      bodySegments: [
        {
          text: 'مشروع قانون جديد أمام مجلس النواب لفتح باب التصالح في مخالفات البناء لحالات جديدة،',
          startSeconds: 1.8,
          endSeconds: 8.8,
        },
        {
          text: ' ورسائل مصرية حاسمة من دمشق: لا لتقسيم سوريا ونرفض التوغلات الإسرائيلية.',
          startSeconds: 9.15,
          endSeconds: 15.5,
        },
      ],
      points: [
        'فتح باب التصالح بالبرلمان',
        'رسائل حاسمة من دمشق',
      ],
      pointStartSeconds: [4.2, 9.8],
      icon: 'shield',
      illustration: 'politics',
      weight: 16,
    },
    {
      badge: 'أخبار العالم',
      title: 'ضربة أمريكية لكوبا',
      body: 'الجيش الأمريكي ينفذ هجوماً بـ 32 قنبلة وطائرات F-35 على 4 مستودعات في كوبا، وترامب يرفض استمرار النظام الحالي مع إلغاء رحلات ميامي إلى هافانا.',
      titleCue: {startSeconds: 0.4, endSeconds: 3.6},
      bodySegments: [
        {
          text: 'الجيش الأمريكي ينفذ هجوماً بـ 32 قنبلة وطائرات F-35 على 4 مستودعات في كوبا،',
          startSeconds: 4.25,
          endSeconds: 11.7,
        },
        {
          text: ' وترامب يرفض استمرار النظام الحالي مع إلغاء رحلات ميامي إلى هافانا.',
          startSeconds: 12.2,
          endSeconds: 19.5,
        },
      ],
      points: [
        '32 قنبلة وطائرات F-35',
        'إلغاء رحلات ميامي – هافانا',
      ],
      pointStartSeconds: [5.8, 15.0],
      icon: 'target',
      illustration: 'world_strike',
      weight: 20,
    },
    {
      badge: 'الاقتصاد والطقس',
      title: 'الدولار والذهب وحالة الجو',
      body: 'استقرار الدولار في البنك الأهلي والذهب عيار 24 يسجل 6411 جنيهاً مع تراجع طفيف لليورو، والأرصاد تحذر من تكاثر السحب وفرص أمطار بالسواحل الشمالية الغربية.',
      titleCue: {startSeconds: 0.25, endSeconds: 2.2},
      bodySegments: [
        {
          text: 'استقرار الدولار في البنك الأهلي والذهب عيار 24 يسجل 6411 جنيهاً مع تراجع طفيف لليورو،',
          startSeconds: 1.2,
          endSeconds: 8.8,
        },
        {
          text: ' والأرصاد تحذر من تكاثر السحب وفرص أمطار بالسواحل الشمالية الغربية.',
          startSeconds: 9.2,
          endSeconds: 14.7,
        },
      ],
      points: [
        'عيار 24: 6411 جنيهاً',
        'أمطار بالسواحل الشمالية',
      ],
      pointStartSeconds: [4.0, 10.5],
      icon: 'spark',
      illustration: 'economy_weather',
      weight: 15,
    },
  ],
  outroBadge: 'تفاعل معنا',
  outroTitle: 'توقعاتك لماتش الأهلي والاتحاد؟',
  outroSubtitle: 'اكتب توقعك في الكومنتات وما تنساش الفولو عشان حصاد بكرة',
  outroCta: 'تابعنا لحصاد بكرة',
  outroWeight: 9.673469,
  outroTitleCue: {startSeconds: 1.2, endSeconds: 4.9},
  outroSubtitleCue: {startSeconds: 5.2, endSeconds: 9.2},
  outroCtaStartSeconds: 7.0,
  theme: {
    bgPrimary: '#FAF8F2',
    bgSecondary: '#F1ECE1',
    accent: '#0F9F75',
    accentSecondary: '#D97706',
    textPrimary: '#1A2230',
    textMuted: '#475569',
    surface: '#FFFFFF',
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

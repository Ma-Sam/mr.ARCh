import type { Lang } from '../content';
import { sitePath } from '../paths';

export const instructorCopy = {
  shortBio: [
    'Firas Alsaghir combines architectural design and BIM practice with hands-on training in design and visualization software.',
    'يجمع فراس الصغير بين التصميم المعماري وممارسة نمذجة معلومات البناء، ويقدّم تدريبًا تطبيقيًا في التصميم وبرامج الإظهار المعماري.',
  ],
  review: [
    'Profile under review. The Arabic spelling of the name, professional title, institution, current roles and CV figures are pending confirmation.',
    'الملف قيد المراجعة. تهجئة الاسم بالعربية والمسمّى المهني والمؤسسة التعليمية والأدوار الحالية والأرقام الواردة في السيرة الذاتية بانتظار التأكيد.',
  ],
  cvReview: [
    'Prepared from the supplied CV transcription. The Arabic spelling of the name, professional title, institution name and current roles are pending confirmation.',
    'أُعدّت هذه النسخة من النص المنقول عن السيرة الذاتية. تهجئة الاسم بالعربية والمسمّى المهني واسم المؤسسة التعليمية والأدوار الحالية بانتظار التأكيد.',
  ],
  biography: ['Biography', 'السيرة المهنية'],
  experience: ['Career timeline', 'المسار المهني'],
  education: ['Academic qualifications', 'المؤهلات الأكاديمية'],
  certification: ['Certifications', 'الشهادات'],
  teaching: ['Teaching experience', 'الخبرة التدريبية'],
  software: ['Software expertise', 'البرمجيات المستخدمة'],
  languages: ['Languages', 'اللغات'],
  startYear: ['Start year reported in CV', 'سنة البدء حسب السيرة الذاتية'],
  cv: ['Professional CV', 'السيرة الذاتية المهنية'],
  download: ['Download CV (PDF)', 'تنزيل السيرة الذاتية (PDF)'],
} as const;

export const cvPdf = (lang: Lang) => sitePath(`cv/firas-alsaghir-${lang}.pdf`);

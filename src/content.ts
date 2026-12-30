import studentManifest from './data/student-work.json';
import { sitePath } from './paths';

export const languages = ['en', 'ar'] as const;
export type Lang = typeof languages[number];
export type Copy = readonly [string, string];
export const local = (lang: Lang, pair: Copy) => pair[lang === 'ar' ? 1 : 0];
export const url = (lang: Lang, path = '') => sitePath(`${lang}/${path ? path + '/' : ''}`);

export const pages = {
  '': ['Home', 'الرئيسية'],
  professor: ['Instructor', 'عن المدرّب'],
  'student-works': ['Student Works', 'أعمال الطلاب'],
  portfolio: ['Portfolio', 'معرض المشاريع'],
  courses: ['Courses', 'الدورات'],
  contact: ['Contact', 'تواصل معنا'],
  register: ['Register interest', 'سجّل اهتمامك'],
  privacy: ['Privacy notice', 'الخصوصية'],
  '404': ['Page not found', 'الصفحة غير موجودة'],
} as const;
export type Page = keyof typeof pages;
export const nav = ['', 'professor', 'portfolio', 'student-works', 'courses', 'contact'] as const;

export interface Entry {
  slug: string;
  image: string;
  title: Copy;
  category: Copy;
  description: Copy;
  alt: Copy;
  level?: Copy;
  outcomes?: Copy[];
  gallery?: { image: string; alt: Copy }[];
  credit?: Copy;
  featured?: boolean;
  videos?: {
    src: string;
    poster: string;
    title: Copy;
    description: Copy;
  }[];
}

// The supplied illustrations are fictional concepts. All catalog details are proposed examples.
export const projects: Entry[] = [
  {slug:'cultural-pavilion', image:'cultural', title:['Cultural Pavilion','الجناح الثقافي'], category:['Culture','ثقافي'], description:['A study of rhythm, daylight and the relationship between public space and structure.','تخيّل جناحًا ثقافيًا يرسم فيه تكرار الواجهات والضوء الطبيعي طريقة الحركة بين المبنى والمساحة العامة.'], alt:['Angular stone façade with tall glazed bays','واجهة حجرية ذات زوايا حادة وفتحات زجاجية مرتفعة']},
  {slug:'courtyard-residence', image:'villa', title:['Courtyard Residence','منزل الفناء'], category:['Residential','سكني'], description:['A residential concept organized around a sheltered courtyard, with layered views between interior and exterior.','تصميم لمنزل يلتف حول فناء هادئ، وتفتح غرفه مشاهد متدرّجة بين الداخل والخارج.'], alt:['Contemporary residence framed by trees','منزل معاصر تحيط به الأشجار']},
  {slug:'learning-commons', image:'atrium', title:['Learning Commons','فضاء التعلّم المشترك'], category:['Education','تعليمي'], description:['A shared learning environment shaped by daylight, circulation and informal meeting spaces.','كيف تساعد الإضاءة الطبيعية والمسارات وأماكن اللقاء على خلق مساحة مريحة للتعلّم مع الآخرين؟'], alt:['Sunlit atrium crossed by open stairs','بهو يغمره ضوء الشمس وتتقاطع فيه سلالم مفتوحة']},
];
export const courses: Entry[] = [
  {slug:'architectural-design-studio', image:'studio', title:['Architectural Design Studio','استوديو التصميم المعماري'], category:['Design','التصميم'], level:['Foundation','تأسيسي'], description:['Develop a concept from initial site observations to a coherent architectural presentation.','ابدأ بقراءة الموقع، وطوّر فكرتك خطوة بخطوة حتى تعرض مشروعك برسومات ومجسّم يوضحانها.'], alt:['Architectural scale model in a studio','مجسّم معماري مصغّر داخل استوديو'], outcomes:[['Site analysis and concept development','اقرأ الموقع واستخدم ملاحظاتك لتطوير الفكرة'],['Spatial organization and architectural drawings','رتّب المساحات وعبّر عنها برسومات معمارية'],['Model-making and final project presentation','اصنع مجسّمًا وقدّم مشروعك']]},
  {slug:'bim-revit-essentials', image:'bim', title:['BIM & Revit Essentials','أساسيات BIM وRevit'], category:['BIM & software','نمذجة معلومات البناء'], level:['Beginner','مبتدئ'], description:['Build and document an architectural model using a coordinated BIM workflow.','ابدأ مع Revit وتعلّم كيف تبني نموذجًا للمبنى وتستخرج منه المساقط ولوحات المشروع.'], alt:['Digital building model exposing its structural layers','نموذج رقمي لمبنى يُظهر طبقاته الإنشائية'], outcomes:[['Set up levels and grids','اضبط مستويات الطوابق ومحاور المبنى'],['Model building elements','ابنِ عناصر المبنى داخل النموذج'],['Create views and drawing sheets','جهّز المشاهد ولوحات الرسومات من النموذج']]},
  {slug:'architectural-visualization', image:'villa', title:['Architectural Visualization','الإظهار المعماري'], category:['Visualization','الإظهار'], level:['Intermediate','متوسط'], description:['Communicate spatial intent through composition, materials and light.','اجعل فكرتك واضحة في صور المشروع باختيار زوايا العرض والخامات والإضاءة المناسبة.'], alt:['Architectural rendering of a courtyard residence','إظهار معماري لمنزل ذي فناء'], outcomes:[['Compose views and establish scale','اختر زوايا توضّح شكل المشروع وحجمه'],['Develop materials and lighting','جرّب الخامات والإضاءة حتى تخدم الفكرة'],['Present a coherent image series','رتّب صورًا متناسقة تحكي فكرة المشروع']]},
];
export const concept = ['Illustrative concept imagery.','تصوّر معماري للمشروع.'] as const;
const pair = ({en, ar}: Record<Lang, string>): Copy => [en, ar];
export const studentWorks: Entry[] = studentManifest.map(project => ({
  slug: project.slug,
  image: project.cover,
  title: pair(project.title),
  category: pair(project.category),
  description: pair(project.summary),
  alt: pair((project.gallery.find(frame => frame.image === project.cover) ?? project.gallery[0]).alt),
  gallery: project.gallery.map(frame => ({image: frame.image, alt: pair(frame.alt)})),
  credit: project.credit ? pair(project.credit) : undefined,
  featured: project.featured,
  videos: project.videos.map(clip => ({...clip, title: pair(clip.title), description: pair(clip.description)})),
}));
export const sampleCourses = ['These examples show what each training topic can cover.','تعرّف على أمثلة لما يمكن أن تتعلّمه في كل مجال.'] as const;

export const routes = languages.flatMap(lang => [
  ...(Object.keys(pages) as Page[]).map(page => ({lang, path: page, page, entry: undefined as Entry | undefined})),
  ...([
    ['portfolio', projects],
    ['courses', courses],
    ['student-works', studentWorks],
  ] as const).flatMap(([page, entries]) => entries.map(entry => ({lang, path: page + '/' + entry.slug, page, entry}))),
]);

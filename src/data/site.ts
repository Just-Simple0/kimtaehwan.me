import type { Text } from './i18n';

export const contact = {
  email: 'ktw021030@gmail.com',
  github: 'https://github.com/Just-Simple0',
  site: 'https://kimtaehwan.me',
};

export const profile = {
  handle: 'Just Simple',
  name: { en: 'Kim Taehwan', ko: '김태환' } satisfies Text,
  role: { en: 'AI application & software developer', ko: 'AI 애플리케이션·소프트웨어 개발' } satisfies Text,
  description: {
    en: 'Kim Taehwan builds AI applications and software: Replica, FoodBank POS and nunchi. Projects, education, experience and a UCWIT2026 first-author poster.',
    ko: 'AI 애플리케이션과 소프트웨어를 만드는 김태환의 포트폴리오입니다. Replica, FoodBank POS, nunchi와 학력, 경력, UCWIT2026 제1저자 포스터를 소개합니다.',
  } satisfies Text,
  portrait: '/images/profile.jpg',
};

export const labels = {
  resume: { en: 'Resume', ko: '이력서' },
  github: { en: 'GitHub', ko: '깃허브' },
  email: { en: 'Email', ko: '이메일' },
  selected: { en: 'Selected projects', ko: '주요 프로젝트' },
  other: { en: 'Other work', ko: '그 밖의 작업' },
  education: { en: 'Education', ko: '학력' },
  experience: { en: 'Experience', ko: '경력' },
  certification: { en: 'Certification', ko: '자격증' },
  training: { en: 'Training', ko: '교육·수료' },
  publication: { en: 'Publication', ko: '연구 발표' },
  contact: { en: 'Contact', ko: '연락처' },
  repository: { en: 'Repository', ko: '저장소' },
  backHome: { en: 'All projects', ko: '전체 프로젝트' },
  details: { en: 'Project details', ko: '자세히 보기' },
  themeToDark: { en: 'Switch to dark mode', ko: '어두운 화면으로 전환' },
  themeToLight: { en: 'Switch to light mode', ko: '밝은 화면으로 전환' },
  languageName: { en: 'English', ko: '한국어' },
  notFoundTitle: { en: 'Page not found', ko: '페이지를 찾을 수 없습니다' },
  notFoundBody: {
    en: 'This address does not match any page on the site.',
    ko: '이 주소에 해당하는 페이지가 없습니다.',
  },
  notFoundHome: { en: 'Go to the home page', ko: '홈으로 가기' },
} satisfies Record<string, Text>;

export type Entry = { date: Text; title: Text; detail: Text; url?: string };

export type OtherWork = {
  name: Text;
  detail: Text;
  repo: string;
  picture?: { file: string; width: number; height: number; alt: Text };
};

export const otherWork: OtherWork[] = [
  {
    name: { en: 'AI_TOP_100 2026', ko: 'AI_TOP_100 2026' },
    detail: {
      en: 'Online preliminary · built a customer-support AI agent solo, from interviewing village personas on KakaoTalk to submission',
      ko: '온라인 예선 · 카카오톡으로 마을 인물들을 인터뷰해 고객 문의 AI 에이전트를 혼자 만들어 제출',
    },
    repo: 'ai-top-100-2026-cs-agent',
    picture: { file: 'aitop', width: 1280, height: 320, alt: { en: 'AI_TOP_100 customer-support agent banner', ko: 'AI_TOP_100 상담 에이전트 배너' } },
  },
  {
    name: { en: 'Syllva', ko: 'Syllva' },
    detail: { en: 'Local-first desktop study library · Python', ko: '학습 자료를 로컬에 우선 저장하는 데스크톱 서재 · Python' },
    repo: 'Syllva',
  },
  {
    name: { en: 'LG Aimers 9', ko: 'LG Aimers 9기' },
    detail: {
      en: 'Pitch-control probability model · LightGBM + CatBoost stacking · leaderboard score 848.64 → 1029.23',
      ko: '투구 제구 확률 예측 모델 · LightGBM + CatBoost 스태킹 · 리더보드 점수 848.64 → 1029.23',
    },
    repo: 'LG-Aimers-Pitch-Control',
    picture: { file: 'lg-scores', width: 1280, height: 360, alt: { en: 'LG Aimers leaderboard score history', ko: 'LG Aimers 리더보드 점수 변화' } },
  },
  {
    name: { en: 'EV charger assistant', ko: '전기차 충전기 도우미' },
    detail: { en: 'Two-person RAG project · NAVER Cloud Academy', ko: '네이버클라우드 아카데미에서 두 명이 만든 RAG 도우미' },
    repo: 'naver-clova-project',
  },
];

export const education: Entry[] = [
  {
    date: { en: '2021.03 – 2028.02', ko: '2021.03 – 2028.02' },
    title: { en: 'Kyungpook National University', ko: '경북대학교' },
    detail: {
      en: 'School of Computer Science and Engineering · expected graduation February 2028',
      ko: '컴퓨터학부 · 2028년 2월 졸업 예정',
    },
  },
];

export const experience: Entry[] = [
  {
    date: { en: '2024.01.18 – 2025.10.17', ko: '2024.01.18 – 2025.10.17' },
    title: { en: 'Alternative military service · Social service agent', ko: '사회복무요원' },
    detail: { en: 'Built and introduced a POS system for a food market.', ko: '푸드마켓에서 쓰는 POS를 개발해 현장에 도입했습니다.' },
  },
  {
    date: { en: '2023.03 – 2023.12', ko: '2023.03 – 2023.12' },
    title: { en: 'SK bioscience · Intern', ko: 'SK바이오사이언스 · 인턴' },
    detail: { en: 'Cell culture for vaccine production', ko: '백신 생산 세포배양 파트' },
  },
];

export const certification: Entry[] = [
  {
    date: { en: '2026.08', ko: '2026.08' },
    title: { en: 'NAVER Cloud Platform Certified Professional AI', ko: 'NAVER Cloud Platform Certified Professional AI' },
    detail: { en: 'NCP-AI', ko: 'NCP-AI' },
  },
];

export const training: Entry[] = [
  {
    date: { en: '2026.06 – 2026.07', ko: '2026.06 – 2026.07' },
    title: { en: 'NAVER Cloud Academy · Sovereign AI Advanced', ko: '네이버클라우드 아카데미 · 소버린 AI Advanced' },
    detail: { en: 'Kyungpook National University · completed with honors', ko: '경북대학교 · 우수 수료' },
  },
  {
    date: { en: '2026.06 – 2026.09', ko: '2026.06 – 2026.09' },
    title: { en: 'LG Aimers, 9th cohort', ko: 'LG Aimers 9기' },
    detail: {
      en: 'AI program and hackathon · Ministry of Employment and Labor youth work experience',
      ko: 'AI 교육·해커톤 · 고용노동부 청년 일경험',
    },
  },
];

export const publication = {
  date: { en: 'Nov 2026 · First author', ko: '2026년 11월 · 제1저자' },
  venue: { en: 'UCWIT2026 poster · P-09', ko: 'UCWIT2026 포스터 · P-09' },
  url: 'https://ucwit2026.knu.ac.kr/',
  title: {
    en: 'Design and Evaluation of Grounding Improvements for a Personalized Dialogue System based on User-Confirmed Records',
    ko: '사용자 확정 기록 기반 개인화 대화 시스템의 근거성 향상 설계와 평가',
  },
  about: { en: 'Paper on the Replica project.', ko: 'Replica 프로젝트의 성과를 정리한 논문입니다.' },
  result: {
    en: 'On synthetic Korean data, core-answer accuracy rose from 60.8% to 90.8% and the fabrication rate fell from 36.7% to 7.9%. The trade-off: speech-level consistency fell to 43.3%.',
    ko: '한국어 합성 데이터에서 핵심 답변 정확도는 60.8%에서 90.8%로 올랐고, 허위 생성률은 36.7%에서 7.9%로 낮아졌습니다. 다만 높임말과 반말을 일관되게 유지한 비율은 43.3%로 떨어졌습니다.',
  },
} satisfies Record<string, Text | string>;

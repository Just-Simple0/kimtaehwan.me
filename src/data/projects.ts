import type { Text } from './i18n';

export type Shot = { file: string; width: number; height: number; alt: Text; caption?: Text; phone?: boolean };

export type Project = {
  slug: string;
  title: string;
  repo: string;
  need: Text;
  result: Text;
  stack: string;
  homeShots: Shot[];
};

export const projects: Project[] = [
  {
    slug: 'replica',
    title: 'Replica',
    repo: 'https://github.com/Aurelia-aurity/Replica',
    need: {
      en: 'For people who want to hear a loved one’s voice after a loss, our four-person capstone team built an AI twin chat app from the person’s conversations and voice recordings.',
      ko: '먼저 떠난 가족이나 친구의 목소리를 다시 듣고 싶은 사람을 위해, 4인 캡스톤 팀에서 고인의 대화와 음성 기록을 바탕으로 AI 트윈과 대화하는 앱을 만들었습니다.',
    },
    result: {
      en: 'I managed the project, worked on the AI and set up the team’s collaboration tools. We presented its evaluation as a paper at UCWIT2026, with me as first author.',
      ko: '저는 PM을 맡고 AI 개발과 팀 협업 도구 구축을 담당했습니다. 이 프로젝트의 평가 결과는 제가 제1저자로 UCWIT2026 논문으로 발표했습니다.',
    },
    stack: 'Flutter · FastAPI · Supabase PostgreSQL + pgvector · Qwen3-8B',
    homeShots: [
      { file: 'replica-evidence.png', width: 522, height: 1080, alt: { en: 'Replica: the record behind an answer', ko: 'Replica: 답변에 쓴 근거 기록' }, phone: true },
      { file: 'replica-voice.png', width: 522, height: 1080, alt: { en: 'Replica: chat with voice playback', ko: 'Replica: 음성 재생이 있는 대화' }, phone: true },
    ],
  },
  {
    slug: 'foodbank-pos',
    title: 'FoodBank POS',
    repo: 'https://github.com/Just-Simple0/FoodBank-POS',
    need: {
      en: 'Food market staff need to track customers, item handouts and statistics locally. I started building the first version in August 2025 during my service and introduced it on site.',
      ko: '푸드마켓에서 이용자와 물품 배부 내역을 관리하고 통계를 내도록, 사회복무 중이던 2025년 8월에 로컬 POS 개발을 시작해 현장에 도입했습니다.',
    },
    result: {
      en: 'Staff still use it. As of December 2026, I’m migrating it to the new FoodBank POS.',
      ko: '지금도 현장에서 사용 중이며, 2026년 12월 현재 새 FoodBank POS로 옮기고 있습니다.',
    },
    stack: 'TypeScript',
    homeShots: [
      { file: 'pos-counter.png', width: 1647, height: 880, alt: { en: 'FoodBank POS counter screen (sample data)', ko: 'FoodBank POS 창구 화면(샘플 데이터)' } },
    ],
  },
  {
    slug: 'nunchi',
    title: 'nunchi',
    repo: 'https://github.com/Just-Simple0/nunchi',
    need: {
      en: 'I built a macOS hub for people who delegate work to several AI assistants.',
      ko: '여러 AI 비서에 일을 나눠 맡기는 사람을 위해 macOS용 허브를 만들었습니다.',
    },
    result: {
      en: 'A CLI, web dashboard and MCP let users send tasks to Pickle, Muse, Dots and Duet.',
      ko: 'CLI와 웹 대시보드, MCP에서 Pickle, Muse, Dots, Duet에 작업을 보낼 수 있습니다.',
    },
    stack: 'Rust',
    homeShots: [{ file: 'nunchi.png', width: 1344, height: 672, alt: { en: 'nunchi project banner', ko: 'nunchi 프로젝트 배너' } }],
  },
];

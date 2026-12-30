import type { Text } from './i18n';

export type Shot = { file: string; width: number; height: number; alt: Text; caption?: Text; phone?: boolean };

export type Decision = { title: Text; body: Text[] };

export type Project = {
  slug: string;
  title: string;
  repo: string;
  need: Text;
  result: Text;
  stack: string;
  homeShots: Shot[];
  detail: {
    description: Text;
    question: Text;
    role: Text;
    team: Text;
    problem: Text[];
    scope: Text[];
    decisions: Decision[];
    results: Text[];
    limits: Text[];
    shots: Shot[];
  };
};

const replicaEvidence: Shot = {
  file: 'replica-evidence.png',
  width: 522,
  height: 1080,
  alt: { en: 'Replica: the record behind an answer', ko: 'Replica: 답변에 쓴 근거 기록' },
  caption: { en: 'The excerpt a reply cited, with file name and date', ko: '답변이 인용한 기록 발췌와 파일 이름, 날짜' },
  phone: true,
};
const replicaVoice: Shot = {
  file: 'replica-voice.png',
  width: 522,
  height: 1080,
  alt: { en: 'Replica: chat with voice playback', ko: 'Replica: 음성 재생이 있는 대화' },
  caption: { en: 'Playing a reply in a synthesized voice', ko: '합성 음성으로 답변 재생' },
  phone: true,
};
const posCounter: Shot = {
  file: 'pos-counter.png',
  width: 1647,
  height: 880,
  alt: { en: 'FoodBank POS counter screen (sample data)', ko: 'FoodBank POS 창구 화면(샘플 데이터)' },
  caption: { en: 'Counter screen: queue, cart and points (sample data)', ko: '창구 화면: 대기열, 장바구니, 점수(샘플 데이터)' },
};
const nunchiBanner: Shot = {
  file: 'nunchi.png',
  width: 1344,
  height: 672,
  alt: { en: 'nunchi project banner', ko: 'nunchi 프로젝트 배너' },
  caption: {
    en: 'Project banner. The repository has no screenshots of the CLI or dashboard yet.',
    ko: '프로젝트 배너. 저장소에는 아직 CLI나 대시보드 화면이 없습니다.',
  },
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
    homeShots: [replicaEvidence, replicaVoice],
    detail: {
      description: {
        en: 'Replica, a four-person capstone project: an AI twin chat app that answers from the records people upload. Kim Taehwan was PM, worked on the AI and is first author of the UCWIT2026 paper.',
        ko: '4인 캡스톤 프로젝트 Replica: 사용자가 올린 기록을 바탕으로 답하는 AI 트윈 대화 앱. 김태환은 PM과 AI 개발을 맡았고 UCWIT2026 논문의 제1저자입니다.',
      },
      question: { en: 'Can a voice live on in conversation?', ko: '목소리와 대화 기록으로 다시 이야기를 나눌 수 있을까?' },
      role: {
        en: 'Project manager · AI development and its connection to the backend · collaboration tools and shared CI · first author of the paper',
        ko: 'PM · AI 개발과 백엔드 연동 · 협업 도구와 공통 CI · 논문 제1저자',
      },
      team: { en: 'Four-person capstone team, September – December 2026', ko: '4인 종합설계(캡스톤) 팀, 2026년 9월 – 12월' },
      problem: [
        {
          en: 'Replica is for people who keep the conversations and recordings of someone who has died. From those records, they can talk with an AI twin by text or voice.',
          ko: 'Replica는 세상을 떠난 사람의 대화와 녹음을 간직한 사람을 위한 앱입니다. 그 기록을 바탕으로 AI 트윈과 글이나 음성으로 대화할 수 있습니다.',
        },
        {
          en: 'The risk is a reply that sounds right but is not: one person’s experience, or a made-up detail, told as the deceased person’s own memory. So personal facts should come only from confirmed records, and the search for evidence only covers records that are confirmed and consented to.',
          ko: '위험한 것은 그럴듯하지만 틀린 답입니다. 다른 사람의 경험이나 지어낸 이야기를 고인의 기억처럼 말할 수 있습니다. 그래서 개인적인 사실은 확정된 기록에서만 가져오도록 했고, 근거 검색도 확정되고 사용 동의를 받은 기록만 대상으로 합니다.',
        },
        {
          en: 'Constraints: the answer model had to be 8B parameters or smaller to run on a single 48 GB GPU, and for privacy the evaluation used synthetic Korean records instead of anyone’s real records.',
          ko: '제약도 있었습니다. 답변 모델은 48GB GPU 한 장에서 돌아가도록 8B 이하로 골라야 했고, 개인정보 때문에 평가에는 실제 기록 대신 한국어 합성 기록을 썼습니다.',
        },
      ],
      scope: [
        {
          en: 'The app, server, database and evaluation results are the team’s work. Teammates built the Flutter app, the API connection between app and server, and the database.',
          ko: '앱, 서버, 데이터베이스와 평가 결과는 팀 전체의 성과입니다. 팀원들이 Flutter 앱, 앱과 서버를 잇는 API 연동, 데이터베이스를 맡았습니다.',
        },
        {
          en: 'My part, as the repository lists it: project management, the team’s collaboration tools and shared CI, and AI development and its connection to the backend.',
          ko: '저장소에 적힌 제 담당은 프로젝트 관리(PM), 팀 협업 도구와 공통 CI, 그리고 AI 개발과 백엔드 연동입니다.',
        },
        {
          en: 'I am first author of the UCWIT2026 paper (poster P-09) that reports the team’s evaluation.',
          ko: '팀의 평가 결과를 정리한 UCWIT2026 논문(포스터 P-09)의 제1저자입니다.',
        },
      ],
      decisions: [
        {
          title: { en: 'Records decide the facts; the profile only shapes the voice', ko: '사실은 기록으로, 말투는 프로필로' },
          body: [
            {
              en: 'A reply can sound exactly like the person and still turn someone else’s story into their memory. We kept the two apart: the speech profile shapes tone and wording, and only confirmed records count as evidence. The prompt tells the model that earlier conversation is context, not evidence of personal facts, and marks who said what.',
              ko: '말투가 똑같아도 다른 사람의 이야기를 고인의 기억처럼 말할 수 있습니다. 그래서 둘을 나눴습니다. 말투 프로필은 표현에만 쓰고, 확정된 기록만 사실의 근거로 삼습니다. 프롬프트는 이전 대화를 맥락으로만 쓰고 개인적인 사실의 근거로 삼지 말라고 지시하며, 누가 한 말인지 구분해 줍니다.',
            },
            {
              en: 'This is an instruction to the model, not a fact checker that blocks wrong answers.',
              ko: '이것은 모델에 대한 지시이며, 틀린 답을 막아 주는 사실 판정기는 아닙니다.',
            },
          ],
        },
        {
          title: { en: 'Show the excerpts a reply cites', ko: '답변이 인용한 대목을 보여 주기' },
          body: [
            {
              en: 'The model returns the numbers of the excerpts it used. The server checks that they are in range and not repeated, and the app shows only those excerpts with the file name, date and quoted text, so the user can compare the reply with the original.',
              ko: '모델은 사용한 발췌의 번호를 함께 돌려줍니다. 서버가 번호의 범위와 중복을 검사하고, 앱은 해당 발췌만 파일 이름, 날짜, 인용문과 함께 보여 줍니다. 사용자는 답변과 원문을 직접 비교할 수 있습니다.',
            },
            {
              en: 'The date is when the record was added, not when the event happened, and a valid citation does not prove that the sentence is true.',
              ko: '표시되는 날짜는 사건이 일어난 날이 아니라 기록을 올린 날이며, 인용 번호가 맞아도 문장이 사실이라는 보장은 없습니다.',
            },
          ],
        },
      ],
      results: [
        {
          en: 'Team result: in an offline evaluation with six fictional people, 240 synthetic Korean records and 240 questions on Qwen3-8B, the combined prompt (evidence limits plus speech style) with retrieval that restores the surrounding context raised core-answer accuracy from 60.8% to 90.8% and lowered the fabrication rate from 36.7% to 7.9%, compared with the basic prompt and plain chunk retrieval.',
          ko: '팀 결과: 가상 인물 6명, 한국어 합성 기록 240건, 질문 240개로 Qwen3-8B를 오프라인 평가했습니다. 근거 제한과 말투 지시를 합친 프롬프트에 앞뒤 문맥을 복원하는 검색을 더하자, 기본 프롬프트와 단순 청크 검색보다 핵심 답변 정확도는 60.8%에서 90.8%로 오르고 허위 생성률은 36.7%에서 7.9%로 낮아졌습니다.',
        },
        {
          en: 'The trade-off: speech-level consistency fell from 50.8% to 43.3%.',
          ko: '대신 높임말과 반말을 일관되게 유지한 비율은 50.8%에서 43.3%로 떨어졌습니다.',
        },
      ],
      limits: [
        {
          en: 'This was an offline comparison on synthetic data, not a user study. Prompt and retrieval changed together, so their separate effects cannot be told apart.',
          ko: '합성 데이터로 한 오프라인 비교이며 사용자 연구가 아닙니다. 프롬프트와 검색을 함께 바꿨기 때문에 각각의 효과는 나눠 볼 수 없습니다.',
        },
        {
          en: 'All 19 remaining fabrications came from casual small talk, where only 2 of 24 answers were correct.',
          ko: '남은 허위 생성 19건은 모두 일상 대화에서 나왔고, 일상 대화 24문항 중 정답은 2건이었습니다.',
        },
        {
          en: 'The app’s retrieval settings differ from the paper’s, so the paper’s numbers are not a measurement of the app as deployed.',
          ko: '앱의 검색 설정은 논문의 설정과 달라서, 논문의 수치를 실제 앱의 성능으로 볼 수는 없습니다.',
        },
        {
          en: 'Voice replies use a synthesized voice from a configurable provider; transcribing uploaded recordings is still a mock implementation.',
          ko: '음성 답변은 설정한 공급자의 합성 음성을 쓰며, 올린 녹음 파일을 글로 옮기는 기능은 아직 모의 구현입니다.',
        },
        {
          en: 'Text records are confirmed automatically when first processed; only edited transcripts go through a review step.',
          ko: '글 기록은 처음 처리할 때 자동으로 확정되며, 검토 단계를 거치는 것은 수정한 전사문뿐입니다.',
        },
        {
          en: 'Consent for each record is the uploader’s own confirmation; the app cannot prove that other people in the record agreed.',
          ko: '기록별 동의는 올린 사람의 자기 확인이어서, 기록에 등장하는 다른 사람의 동의까지 증명하지는 못합니다.',
        },
      ],
      shots: [
        {
          file: 'replica-answer.png',
          width: 522,
          height: 1080,
          alt: { en: 'Replica: a text reply marked as AI-generated', ko: 'Replica: AI 생성 표시가 붙은 글 답변' },
          caption: { en: 'Text reply with the AI label (demo records)', ko: 'AI 표시가 붙은 글 답변(데모 기록)' },
          phone: true,
        },
        replicaEvidence,
        {
          file: 'replica-input.png',
          width: 522,
          height: 1080,
          alt: { en: 'Replica: recording a voice question', ko: 'Replica: 음성 질문 녹음' },
          caption: { en: 'Asking a question by voice', ko: '음성으로 질문하기' },
          phone: true,
        },
        replicaVoice,
      ],
    },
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
    homeShots: [posCounter],
    detail: {
      description: {
        en: 'FoodBank POS: a local point-of-sale app for a food market’s handout counter, built and maintained by Kim Taehwan. Monthly checks, points limits, encrypted backups and Excel reports.',
        ko: 'FoodBank POS: 김태환이 개발하고 관리하는 푸드마켓 창구용 로컬 POS. 월 수령 확인, 점수 한도, 암호화 백업, 엑셀 보고서를 다룹니다.',
      },
      question: { en: 'What happens at the handout counter?', ko: '푸드마켓에서 물품을 나눌 때 어떤 기록이 필요할까?' },
      role: {
        en: 'Developer: counter web app, handout API and Windows installer',
        ko: '개발: 창구 웹 화면, 제공 기록 API, Windows 설치 프로그램',
      },
      team: {
        en: 'Personal project; all 65 commits in the repository are under my author name',
        ko: '개인 프로젝트, 저장소 커밋 65개가 모두 제 작성자명',
      },
      problem: [
        {
          en: 'At the counter, staff find the customer, check whether they have already received supplies this month, check points and per-category quantities, then record what they hand out. Later they pull handouts and visits for a chosen period.',
          ko: '창구에서는 고객을 찾고, 이번 달에 이미 물품을 받았는지, 점수와 분류별 수량이 한도 안인지 확인한 뒤 건넨 물품을 기록합니다. 나중에는 기간을 골라 제공 내역과 방문 기록을 뽑습니다.',
        },
        {
          en: 'I started the first version in August 2025 during my alternative military service, and staff still use it. This repository is the new version I am moving them to; its design notes describe the earlier POS as Firebase-based.',
          ko: '첫 버전은 사회복무 중이던 2025년 8월에 시작했고 지금도 현장에서 씁니다. 이 저장소는 그 POS를 옮겨 갈 새 버전이며, 설계 문서는 이전 POS를 Firebase 기반으로 설명합니다.',
        },
        {
          en: 'Constraints: one shared Windows office PC also acts as the server, staff should be able to keep working on it when the internet is down, and customer records hold personal data such as names, contact details and addresses. A printed install guide is written for readers who are not used to computers.',
          ko: '제약: 여러 직원이 함께 쓰는 Windows 사무용 PC 한 대가 서버를 겸하고, 인터넷이 끊겨도 그 PC에서 업무를 이어 갈 수 있어야 합니다. 고객 기록에는 이름, 연락처, 주소 같은 개인정보가 들어갑니다. 컴퓨터에 익숙하지 않은 사람을 위한 인쇄용 설치 안내서도 따로 둡니다.',
        },
      ],
      scope: [
        {
          en: 'I built the React counter screens, the Express API that records handouts, and the Windows installer that bundles the app, Node.js, PostgreSQL and the service wrapper.',
          ko: 'React 창구 화면, 제공 내역을 기록하는 Express API, 그리고 앱과 Node.js, PostgreSQL, 서비스 실행기를 묶은 Windows 설치 프로그램을 만들었습니다.',
        },
      ],
      decisions: [
        {
          title: { en: 'One monthly check, even from two seats', ko: '두 자리에서 처리해도 월 1회 확인은 한 번만' },
          body: [
            {
              en: 'Two staff members can serve the same customer, and a request may be retried after a lost response. A new handout locks the customer’s row and checks this month’s visits inside the same transaction that writes the handout, its items and the visit. Retrying with the same request ID returns the record that was already saved instead of creating a second one.',
              ko: '두 직원이 같은 고객을 처리할 수도 있고, 응답을 받지 못해 같은 요청을 다시 보낼 수도 있습니다. 새 제공 기록은 고객 행을 잠그고 이번 달 방문 여부를 확인한 뒤, 제공 내역과 품목, 방문 기록을 한 트랜잭션에서 저장합니다. 같은 요청 ID로 다시 보내면 새 기록을 만들지 않고 이미 저장한 기록을 돌려줍니다.',
            },
            {
              en: 'Points are stored as integers in tenths, so the 30-point limit is never decided by a rounding error.',
              ko: '점수는 0.1점을 정수 1로 계산해서, 30점 한도가 소수점 오차로 달라지지 않게 했습니다.',
            },
          ],
        },
        {
          title: { en: 'A backup counts only after it reads back', ko: '다시 읽어 확인한 백업만 완료로' },
          body: [
            {
              en: 'An interrupted dump or an empty file must not look like a finished backup. The backup is encrypted with AES-256-GCM using a key derived from a password, written to a temporary file, then read back and decrypted; only a non-empty result gets its final name. Nightly backups run when a backup folder is set, and failures raise an alert.',
              ko: '중간에 끊긴 덤프나 빈 파일이 완료된 백업처럼 보이면 안 됩니다. 백업은 암호에서 만든 키로 AES-256-GCM 암호화해 임시 파일에 쓰고, 다시 읽어 복호화한 결과에 내용이 있을 때만 최종 이름을 붙입니다. 백업 위치를 정하면 매일 밤 자동으로 백업하고, 실패하면 알림을 띄웁니다.',
            },
          ],
        },
      ],
      results: [
        {
          en: 'The counter screen records handouts and warns when a cart goes over a category limit; going over 30 points is refused. Staff can export handouts and visits for any period to Excel. The whole system installs from a single Windows setup file.',
          ko: '창구 화면에서 제공 내역을 기록하고, 분류별 한도를 넘으면 확인을 받으며 30점을 넘는 제공은 막습니다. 직원은 원하는 기간의 제공 내역과 방문 기록을 엑셀로 받을 수 있습니다. 전체 시스템은 Windows 설치 파일 하나로 설치됩니다.',
        },
        {
          en: 'Staff still use the first version; the move to this new version was in progress as of December 2026.',
          ko: '첫 버전은 지금도 현장에서 쓰고 있고, 새 버전으로의 이전은 2026년 12월 기준 진행 중입니다.',
        },
      ],
      limits: [
        { en: 'The installer is not code-signed.', ko: '설치 프로그램에는 코드 서명이 없습니다.' },
        {
          en: 'Not every feature is offline: the public-holiday lookup calls an external API and falls back to a default rule when it fails.',
          ko: '모든 기능이 오프라인은 아닙니다. 공휴일 조회는 외부 API를 쓰고, 실패하면 기본 규칙으로 대신합니다.',
        },
        {
          en: 'Encryption is verified for backup files only, not for the live database or exported Excel files.',
          ko: '암호화가 확인된 것은 백업 파일뿐이며, 운영 중인 데이터베이스나 내보낸 엑셀 파일의 암호화는 확인되지 않았습니다.',
        },
        {
          en: 'The backup check decrypts the file and checks its size; it does not restore it into a database and compare.',
          ko: '백업 확인은 복호화와 크기 검사까지이며, 실제 데이터베이스로 복원해 원본과 대조하지는 않습니다.',
        },
        {
          en: 'Screenshots use sample data, and the numbers in them are not results.',
          ko: '화면의 데이터는 예시이며, 그 안의 수치는 성과가 아닙니다.',
        },
      ],
      shots: [
        posCounter,
        {
          file: 'pos-limit.png',
          width: 816,
          height: 432,
          alt: { en: 'FoodBank POS: confirmation when a cart is over a category limit', ko: 'FoodBank POS: 분류별 한도를 넘었을 때 확인 창' },
          caption: { en: 'Over a category limit: staff confirm or go back', ko: '분류별 한도 초과 시 확인 또는 수정' },
        },
        {
          file: 'pos-excel.png',
          width: 880,
          height: 720,
          alt: { en: 'FoodBank POS: Excel export by period and encrypted full backup', ko: 'FoodBank POS: 기간별 엑셀 내보내기와 암호화 전체 백업' },
          caption: { en: 'Excel export by period, and the encrypted full backup', ko: '기간별 엑셀 내보내기와 암호화한 전체 백업' },
        },
      ],
    },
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
    homeShots: [nunchiBanner],
    detail: {
      description: {
        en: 'nunchi: a Rust hub for macOS that sends tasks to several AI assistants from a CLI, a local web dashboard and an MCP server, and keeps every task and reply in one local ledger.',
        ko: 'nunchi(눈치): CLI, 로컬 웹 대시보드, MCP 서버에서 여러 AI 비서에게 일을 맡기고 모든 작업과 답을 로컬 원장 하나에 기록하는 Rust 기반 macOS 허브.',
      },
      question: { en: 'How do you put four assistants to work?', ko: 'AI 비서 넷에게 한곳에서 일을 맡기려면?' },
      role: { en: 'Design and implementation', ko: '설계와 구현' },
      team: { en: 'Personal project; all 63 commits in the repository are under my author name', ko: '개인 프로젝트, 저장소 커밋 63개가 모두 제 작성자명' },
      problem: [
        {
          en: 'When work is spread over several AI assistants, it is hard to see what was sent, what is still waiting and what has come back.',
          ko: '여러 AI 비서에 일을 나눠 맡기면 무엇을 보냈고, 무엇이 아직 기다리는 중이고, 무엇이 돌아왔는지 한눈에 보기 어렵습니다.',
        },
        {
          en: 'The assistants do not pick up work the same way. Pickle reads its inbox through a scheduled task, at most every five minutes; Claude Duet checks on its own schedule or when asked; Muse and Dots are reached through their own connections. So “sent”, “picked up” and “answered” are separate events.',
          ko: '비서마다 일을 가져가는 방식도 다릅니다. Pickle은 예약 작업으로 수신함을 읽어 빨라도 5분 간격이고, Claude Duet은 정해진 주기나 요청이 있을 때 확인합니다. Muse와 Dots는 각자의 연결 방식으로 받습니다. 그래서 보냄, 가져감, 답함을 서로 다른 사건으로 다뤄야 합니다.',
        },
        {
          en: 'Constraints: it runs on one person’s Mac and keeps tasks and replies in a local SQLite ledger. Local does not mean nothing leaves the Mac: some routes need a public address, and the Slack route leaves messages in the channel.',
          ko: '제약: 한 사람이 쓰는 Mac에서 돌아가며 작업과 답을 로컬 SQLite 원장에 기록합니다. 다만 로컬에 기록한다고 해서 아무것도 밖으로 나가지 않는 것은 아닙니다. 일부 경로는 공개 주소가 필요하고, Slack 경로는 채널에 대화가 남습니다.',
        },
      ],
      scope: [
        {
          en: 'I designed and built the ledger, the background daemon, the CLI, the adapters for each assistant, the MCP server and the web dashboard in Rust.',
          ko: '원장, 백그라운드 데몬, CLI, 비서별 어댑터, MCP 서버, 웹 대시보드를 Rust로 설계하고 구현했습니다.',
        },
        {
          en: 'Part of the Pickle and Muse adapter code was ported from another open-source project, and the dashboard bundles htmx; both are credited in the repository’s third-party notices.',
          ko: 'Pickle과 Muse 어댑터 코드 일부는 다른 오픈소스 프로젝트에서 옮겨 왔고, 대시보드에는 htmx가 포함돼 있습니다. 둘 다 저장소의 제3자 고지에 밝혀 두었습니다.',
        },
      ],
      decisions: [
        {
          title: { en: 'One daemon owns the connections', ko: '연결은 데몬 하나가 맡기' },
          body: [
            {
              en: 'Closing the dashboard should not cut off an assistant halfway through a task. A daemon owns the assistant adapters and the ledger; the CLI, the web dashboard and the MCP server are all clients that talk to it over a Unix socket.',
              ko: '대시보드를 닫았다고 비서와의 연결이 작업 도중에 끊기면 안 됩니다. 그래서 데몬이 비서 어댑터와 원장을 맡고, CLI와 웹 대시보드, MCP 서버는 모두 Unix 소켓으로 데몬에 접속하는 클라이언트가 되게 했습니다.',
            },
          ],
        },
        {
          title: { en: 'A retry with the same key returns the same task', ko: '같은 키로 다시 보내면 같은 작업을 돌려주기' },
          body: [
            {
              en: 'A task can be accepted while the response to the sender is lost. Each task can carry an idempotency key that is unique per assistant: retrying with the same key returns the existing task without sending it again, and reusing the key with different content is rejected as a conflict.',
              ko: '작업은 접수됐는데 보낸 쪽이 응답만 못 받을 수 있습니다. 그래서 작업마다 비서별로 고유한 멱등 키를 붙일 수 있게 했습니다. 같은 키로 다시 보내면 비서에게 다시 전송하지 않고 기존 작업을 돌려주며, 같은 키에 다른 내용을 보내면 충돌로 거절합니다.',
            },
          ],
        },
      ],
      results: [
        {
          en: 'From the CLI, the local web dashboard or an MCP client, I can send work to Pickle, Muse, Dots and Claude Duet and follow the replies in one place. The repository records round trips with real accounts: the Pickle inbox on December 21, 2026, Muse and Dots on December 22 and Claude Duet on December 24.',
          ko: 'CLI, 로컬 웹 대시보드, MCP 클라이언트 어디서든 Pickle, Muse, Dots, Claude Duet에 일을 맡기고 답을 한곳에서 확인할 수 있습니다. 저장소에는 실제 계정으로 주고받은 기록이 남아 있습니다. Pickle 수신함은 2026년 12월 21일, Muse와 Dots는 22일, Claude Duet은 24일입니다.',
        },
        {
          en: 'The dashboard listens only on the local machine and is opened with a one-time login link. The project is released under the MIT license.',
          ko: '대시보드는 이 컴퓨터 안에서만 접속되며 한 번만 쓰는 로그인 링크로 엽니다. 프로젝트는 MIT 라이선스로 공개했습니다.',
        },
      ],
      limits: [
        { en: 'macOS 11 or later only.', ko: 'macOS 11 이상에서만 동작합니다.' },
        {
          en: 'Pickle and Claude Duet start a task only when they check their inbox, so reply times are not guaranteed.',
          ko: 'Pickle과 Claude Duet은 수신함을 확인해야 일을 시작하므로 답이 오는 시점을 보장할 수 없습니다.',
        },
        {
          en: 'Approvals such as payments or sending messages are answered by the user in each assistant’s own app; the MCP server cannot answer them.',
          ko: '결제나 발송 같은 승인은 사용자가 각 비서 앱에서 직접 답합니다. MCP 서버로는 승인에 답할 수 없습니다.',
        },
        {
          en: 'The ledger is unencrypted SQLite with owner-only file permissions, which does not separate it from other apps running as the same user.',
          ko: '원장은 암호화하지 않은 SQLite이며 파일 권한을 소유자로 제한하지만, 같은 사용자로 실행되는 다른 앱과는 분리되지 않습니다.',
        },
        {
          en: 'The Slack route cannot read files or attachments.',
          ko: 'Slack 경로는 파일과 첨부를 읽지 못합니다.',
        },
      ],
      shots: [nunchiBanner],
    },
  },
];
